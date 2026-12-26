"use client";

import { useEffect, useState } from "react";
import { SITE } from "./site";

/**
 * Live GitHub numbers, read in the visitor's browser from public endpoints
 * that need no token. Results are cached for an hour because GitHub limits
 * anonymous callers; if a request fails, the snapshot below stays on screen.
 */
const CACHE_TTL_MS = 60 * 60 * 1000;
const API = "https://api.github.com";

export interface GitHubStats {
  projects: number;
  commits: number;
  contributions: number;
}

/** Snapshot from 2026-12-26: shown before the live values arrive or if they can't. */
const STATS_FALLBACK: GitHubStats = { projects: 38, commits: 789, contributions: 997 };

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return (await res.json()) as T;
}

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const storageKey = `gh:${key}`;
  try {
    const hit = JSON.parse(localStorage.getItem(storageKey) ?? "null") as { at: number; value: T } | null;
    if (hit && Date.now() - hit.at < CACHE_TTL_MS) return hit.value;
  } catch {
    // Storage blocked or corrupt: fetch instead.
  }
  const value = await load();
  try {
    localStorage.setItem(storageKey, JSON.stringify({ at: Date.now(), value }));
  } catch {
    // Not cached; the next visit fetches again.
  }
  return value;
}

const searchCount = async (path: string) =>
  (await getJson<{ total_count: number }>(`${API}/search/${path}&per_page=1`)).total_count;

const contributionTotal = async () => {
  const { total } = await getJson<{ total: Record<string, number> }>(
    `https://github-contributions-api.jogruber.de/v4/${SITE.githubUser}`
  );
  return Object.values(total).reduce((sum, year) => sum + year, 0);
};

/** Own public repos (forks excluded), public commits and all-time contributions. */
export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState(STATS_FALLBACK);

  useEffect(() => {
    let active = true;
    const user = SITE.githubUser;
    const sources: Record<keyof GitHubStats, () => Promise<number>> = {
      projects: () => searchCount(`repositories?q=user:${user}`),
      commits: () => searchCount(`commits?q=author:${user}`),
      contributions: contributionTotal,
    };
    const keys = Object.keys(sources) as (keyof GitHubStats)[];

    // Settle together so the counters restart once, not three times.
    Promise.allSettled(keys.map((key) => cached(key, sources[key]))).then((results) => {
      if (!active) return;
      setStats((prev) => {
        const next = { ...prev };
        results.forEach((result, i) => {
          if (result.status === "fulfilled" && result.value > 0) next[keys[i]] = result.value;
        });
        return next;
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}

export interface PullRequest {
  repo: string;
  number: number;
  title: string;
  state: "merged" | "open";
}

interface SearchIssue {
  number: number;
  title: string;
  state: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
}

/** Merged and open PRs in `repos`, newest first. PRs closed without a merge are left out. */
export function usePullRequests(repos: readonly string[], fallback: PullRequest[]): PullRequest[] {
  const [pulls, setPulls] = useState(fallback);
  const query = repos.map((repo) => `repo:${repo}`).join("+");

  useEffect(() => {
    let active = true;
    cached(`pulls:${query}`, async () => {
      const { items } = await getJson<{ items: SearchIssue[] }>(
        `${API}/search/issues?q=author:${SITE.githubUser}+type:pr+${query}&sort=created&per_page=100`
      );
      return items.flatMap((item): PullRequest[] => {
        const merged = Boolean(item.pull_request?.merged_at);
        if (!merged && item.state !== "open") return [];
        return [
          {
            repo: item.repository_url.replace(`${API}/repos/`, ""),
            number: item.number,
            title: item.title,
            state: merged ? "merged" : "open",
          },
        ];
      });
    })
      .then((live) => {
        if (active && live.length) setPulls(live);
      })
      .catch(() => {
        // Offline or rate limited: keep the snapshot.
      });
    return () => {
      active = false;
    };
  }, [query]);

  return pulls;
}
