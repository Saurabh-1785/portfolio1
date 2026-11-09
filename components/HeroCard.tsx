import React from "react";
import TextType from "./TextType";
import PixelTransition from "./PixelTransition";
import RotatingBadge from "./fx/RotatingBadge";

// 1254px original was 162 kB for a ~320px slot. Retina-sized variants instead.
const PORTRAIT_SRCSET = "/Saurabh-320.webp 320w, /Saurabh-640.webp 640w";
const PORTRAIT_SIZES = "(min-width: 768px) 320px, 96px";

export default function HeroCard() {
  return (
    <div data-spotlight-card data-tone="teal" className="bg-[#048379] overflow-hidden transition-colors duration-200 delay-75 relative p-5 flex flex-col items-center md:min-h-[380px] lg:min-h-[420px] lg:row-span-2 w-full h-full">
      {/* Status chip */}
      <div className="hero-chip hidden lg:flex absolute top-5 left-5 z-10 items-center gap-2 rounded-full bg-black/15 border border-white/20 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] uppercase text-white backdrop-blur-[2px]">
        <span className="relative flex w-1.5 h-1.5" aria-hidden="true">
          <span className="fx-ping absolute inset-0 rounded-full bg-white" />
          <span className="relative w-1.5 h-1.5 rounded-full bg-white" />
        </span>
        Open to work
      </div>
      {/* Spinning call-to-action badge */}
      <RotatingBadge className="hero-badge hidden md:grid absolute top-4 right-4 z-10 w-[88px] h-[88px] lg:w-[100px] lg:h-[100px]" />
      <div className="hidden md:flex w-full flex-1 rounded-2xl overflow-hidden relative group/photo">
        <PixelTransition
          firstContent={
            <img
              src="/Saurabh-640.webp"
              srcSet={PORTRAIT_SRCSET}
              sizes={PORTRAIT_SIZES}
              width={640}
              height={640}
              alt="Saurabh Chauhan"
              className="w-full h-full object-contain object-bottom"
              loading="eager"
              fetchPriority="high"
            />
          }
          secondContent={
            <img
              src="/Saurabh-640.webp"
              srcSet={PORTRAIT_SRCSET}
              sizes={PORTRAIT_SIZES}
              width={640}
              height={640}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain object-bottom"
              decoding="async"
            />
          }
          gridSize={12}
          pixelColor="#048379"
          animationStepDuration={0.3}
          once={false}
          className="w-full h-full"
        />
      </div>
      <h1 className="hero-name hidden md:block font-display tracking-tight text-[28px] md:text-[26px] lg:text-[36px] font-extrabold leading-[1.15] text-white text-center pt-4 pb-2 min-h-[88px] lg:min-h-[100px]">
        <TextType
          text="Saurabh Chauhan"
          typingSpeed={100}
          deletingSpeed={50}
          pauseDuration={3000}
          loop={true}
          showCursor={true}
          cursorCharacter="|"
          cursorClassName="text-white"
        />
      </h1>
      <div className="flex md:hidden flex-col items-center py-4 gap-1">
        {/* Mobile Profile Photo (Centered, no transition effect) */}
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20 mb-3 shadow-md bg-white/5">
          <img
            src="/Saurabh-320.webp"
            srcSet={PORTRAIT_SRCSET}
            sizes={PORTRAIT_SIZES}
            width={320}
            height={320}
            alt="Saurabh Chauhan"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <h1 className="font-display tracking-tight text-[28px] font-extrabold leading-tight text-white text-center min-h-[32px]">
          <TextType
            text="Saurabh Chauhan"
            typingSpeed={100}
            deletingSpeed={50}
            pauseDuration={3000}
            loop={true}
            showCursor={true}
            cursorCharacter="|"
            cursorClassName="text-white"
          />
        </h1>
        <p className="text-sm text-white/80 font-medium tracking-wide">
          Full-Stack Developer
        </p>
      </div>
    </div>
  );
}
