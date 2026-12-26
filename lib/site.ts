/** Single source for profile details used across the header, footer and pages. */
export const SITE = {
  url: "https://www.saurabhchauhan.tech",
  name: "Saurabh Chauhan",
  email: "saurabhchauhan1785@gmail.com",
  githubUser: "Saurabh-1785",
  resume: "https://drive.google.com/file/d/1XkNV1jTY5uEuXQIZv5MjRCTidYySIRnP/view?usp=drive_link",
} as const;

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/saurabh-chauhan786/",
  github: `https://github.com/${SITE.githubUser}`,
  leetcode: "https://leetcode.com/Saurabh_chauhan786/",
  x: "https://x.com/master_Saurabh_",
} as const;
