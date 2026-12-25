import { useEffect, useRef, useState } from "react";
import snowflake from "../../../assets/snow.png";
import logo from "../../../assets/Blue Cabin.png";

export default function AboutSection() {
  const aboutRef = useRef<HTMLElement | null>(null);
  const [aboutVisible, setAboutVisible] = useState(false);

  useEffect(() => {
    const element = aboutRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="relative isolate flex h-auto w-full scroll-mt-0 items-center justify-center overflow-hidden bg-[#F8FBFF] px-5 py-10 sm:px-8 sm:py-14 lg:h-screen lg:py-0"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className={`absolute -left-10 top-1/2 hidden -translate-y-1/2 transition-all duration-1000 ease-out motion-reduce:transform-none motion-reduce:opacity-100 lg:block ${
            aboutVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-16 opacity-0"
          }`}
        >
          <img
            src={snowflake}
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-70 w-70 select-none object-contain xl:h-90 xl:w-90"
          />
        </div>

        <div
          className={`absolute -right-10 top-1/2 hidden -translate-y-1/2 transition-all duration-1000 ease-out motion-reduce:transform-none motion-reduce:opacity-100 lg:block ${
            aboutVisible
              ? "translate-x-0 opacity-100"
              : "translate-x-16 opacity-0"
          }`}
        >
          <img
            src={snowflake}
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-70 w-70 select-none object-contain xl:h-90 xl:w-90"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <div className="mx-auto flex h-28 w-28 items-center justify-center sm:h-80 sm:w-80">
          <img
            src={logo}
            alt="Logo Rumah Jajanan Beku Aisha"
            className="h-full w-full object-contain"
          />
        </div>

        <h2 className="mt-3 font-crimson text-2xl font-bold leading-tight text-[#142943] sm:mt-4 sm:text-3xl lg:text-4xl">
          Rumah Jajanan Beku Aisha
        </h2>

        <p className="mx-auto mt-4 max-w-2xl font-jost text-xs leading-5 text-[#53657B] sm:mt-7 sm:text-sm sm:leading-6">
          Rumah Jajanan Beku Aisha merupakan usaha yang bergerak di bidang
          distribusi dan penyediaan produk pangan olahan beku (frozen food)
          serta kudapan berkualitas. Berkomitmen menyediakan produk yang
          praktis dan higienis, usaha ini dipercaya sebagai distributor
          berbagai merek, seperti Tahu Nyes, Cireng Brexcelle, aneka kue
          kacang, dll. Beroperasi setiap hari pada pukul 08.00-20.00 WIB,
          Rumah Jajanan Beku Aisha siap melayani kebutuhan rumah tangga
          maupun kemitraan reseller dengan menjaga kualitas produk.
        </p>
      </div>
    </section>
  );
}