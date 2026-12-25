import { useEffect, useState } from "react";

import backgroundEs from "../../../assets/ice_bg.webp";
import backgroundPhone from "../../../assets/ice_phone.webp";
import backgroundTablet from "../../../assets/tablet_bg.webp";
import halal from "../../../assets/halal.svg";
import snowflake from "../../../assets/snow.png";

import { ArrowRightIcon } from "../components/Icons";

const heroImageModules = import.meta.glob<string>(
  "../../../assets/hero/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const heroSlides = Object.entries(heroImageModules)
  .sort(([first], [second]) =>
    first.localeCompare(second, "id", { numeric: true }),
  )
  .slice(0, 10)
  .map(([path, image]) => ({
    id: path,
    image,
  }));

export default function HeroSection() {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (heroSlides.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setHeroIndex((previous) => (previous + 1) % heroSlides.length);
    }, 3000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#F3F7FF] sm:grid sm:min-h-screen sm:grid-rows-[2fr_3fr] lg:block lg:h-screen lg:min-h-0"
    >
      <img
        src={snowflake}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[5.5%] top-[14.5%] z-10 hidden h-12 w-12 rotate-12 select-none object-contain lg:block xl:h-16 xl:w-16"
      />

      <div className="relative z-20 w-full px-5 pb-[max(320px,46svh)] pt-24 sm:px-8 sm:pb-0 sm:pt-36 md:pt-24 lg:absolute lg:inset-x-0 lg:top-[19%] lg:pt-0">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mx-auto w-full lg:w-[95%]">
            <div className="flex w-full flex-col items-center text-center lg:w-[49vw] lg:items-start lg:text-left">
              <h1 className="font-crimson text-[36px] font-semibold leading-[0.98] tracking-tight text-[#142943] sm:text-[50px] lg:text-[clamp(36px,4.8vw,92px)]">
                Sajian{" "}
                <span className="bg-linear-to-r from-[#05409C] via-[#064AB0] to-[#1063D2] bg-clip-text italic text-transparent">
                  Lezat
                </span>{" "}
                untuk
                <br />
                Setiap{" "}
                <span className="bg-linear-to-r from-[#05409C] via-[#064AB0] to-[#1063D2] bg-clip-text italic text-transparent">
                  Momen
                </span>
              </h1>

              <div className="flex w-full justify-center lg:justify-start lg:pl-[25%]">
                <svg
                  viewBox="0 0 340 30"
                  fill="none"
                  className="h-5 w-40 sm:h-6 sm:w-52 lg:h-7 lg:w-[35%]"
                  aria-hidden="true"
                >
                  <path
                    d="M4 23C85 3 162 1 191 7C220 13 166 24 181 25C227 15 290 13 336 23"
                    stroke="#87BBEC"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.8"
                  />
                </svg>
              </div>

              <p className="mt-4 max-w-md font-jost text-sm font-normal leading-[1.4] tracking-normal text-[#53657B] sm:text-base lg:mt-4 lg:max-w-[80%] lg:text-[clamp(14px,1.1vw,21px)]">
                Pilihan frozen food untuk menemani momen
                <br className="hidden lg:block" /> bersama keluarga.
              </p>

              <a
                href="#catalogue"
                className="mt-5 inline-flex items-center justify-center gap-3 rounded-full bg-linear-to-r from-[#05409C] via-[#064AB0] to-[#1063D2] px-5 py-2.5 font-jost text-sm font-semibold text-white shadow-[0_8px_24px_rgba(7,82,189,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#043480] hover:via-[#05409C] hover:to-[#0752BD] sm:mt-8 sm:px-6 sm:text-sm lg:mt-[2vw] lg:px-[1.8vw] lg:py-[0.7vw] lg:text-[clamp(12px,1.1vw,20px)]"
              >
                Jelajahi Produk
                <ArrowRightIcon className="h-4 w-4 lg:h-5 lg:w-5" />
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:gap-6 lg:mt-[2.8vw] lg:justify-start lg:gap-[2vw]">
                <img
                  src={halal}
                  alt="Logo Halal Indonesia"
                  className="h-12 w-12 shrink-0 object-contain sm:h-20 sm:w-20 lg:h-[5.4vw] lg:w-[5.4vw]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 w-full lg:inset-auto lg:left-1/2 lg:top-1/2 lg:aspect-video lg:h-auto lg:w-[max(100%,177.7778vh)] lg:-translate-x-1/2 lg:-translate-y-1/2">
        <picture className="absolute inset-0 block">
          <source media="(max-width: 639px)" srcSet={backgroundPhone} />

          <source media="(max-width: 1023px)" srcSet={backgroundTablet} />

          <img
            src={backgroundEs}
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom lg:object-center"
          />
        </picture>

        <div className="absolute bottom-[max(17%,30vw)] left-1/2 z-10 h-[23%] w-[60%] -translate-x-1/2 sm:bottom-[32%] sm:h-[24%] sm:w-[32%] lg:bottom-[37.5%] lg:left-[73%] lg:h-[37%] lg:w-[24%]">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={`Frozen Food Aisha ${index + 1}`}
              aria-hidden={index !== heroIndex}
              loading="eager"
              draggable={false}
              className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain object-bottom drop-shadow-[0_12px_18px_rgba(14,59,126,0.18)] transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                index === heroIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-linear-to-b from-transparent via-[#F8FBFF]/70 to-[#F8FBFF] sm:h-32 lg:h-40 lg:via-transparent" />
    </section>
  );
}
