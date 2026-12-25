import { useEffect, useState } from "react";

const bannerModules = import.meta.glob<string>(
  "../../../assets/banners/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const featuredBanners = Object.entries(bannerModules)
  .sort(([first], [second]) =>
    first.localeCompare(second, "id", { numeric: true }),
  )
  .map(([path, image], index) => ({
    id: path,
    image,
    alt: `Banner promosi Rumah Jajanan Beku Aisha ${index + 1}`,
  }));

function FeaturedCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 640px)");

    function updateVisibleCount() {
      if (desktop.matches) {
        setVisibleCount(3);
      } else if (tablet.matches) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    }

    updateVisibleCount();

    desktop.addEventListener("change", updateVisibleCount);
    tablet.addEventListener("change", updateVisibleCount);

    return () => {
      desktop.removeEventListener("change", updateVisibleCount);
      tablet.removeEventListener("change", updateVisibleCount);
    };
  }, []);

  const maxIndex = Math.max(0, featuredBanners.length - visibleCount);
  const currentIndex = Math.min(activeIndex, maxIndex);
  const cardWidth = 100 / visibleCount;

  function goPrevious() {
    setActiveIndex(currentIndex === 0 ? maxIndex : currentIndex - 1);
  }

  function goNext() {
    setActiveIndex(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }

  if (featuredBanners.length === 0) {
    return (
      <div className="rounded-2xl border border-blue-100 bg-transparent px-6 py-12 text-center text-sm text-slate-500">
        Belum ada gambar banner di src/assets/banners.
      </div>
    );
  }

  return (
    <div className="mx-auto w-[90%] space-y-3 sm:w-full sm:space-y-4 lg:w-[95%]">
      <div className="flex items-center justify-between gap-2 sm:gap-5">
        <h2 className="min-w-0 font-crimson text-2xl font-bold leading-tight tracking-normal text-[#142943] sm:text-4xl">
          Pilihan Produk Unggulan
        </h2>

        {maxIndex > 0 && (
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Banner sebelumnya"
              onClick={goPrevious}
              className="flex h-8 w-7 cursor-pointer items-center justify-center bg-transparent text-[#0752BD] transition duration-300 hover:-translate-x-1 hover:text-[#142943] sm:h-9 sm:w-9"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="h-5 w-5 sm:h-7 sm:w-7"
                aria-hidden="true"
              >
                <path d="M20 12H4M11 5l-7 7 7 7" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Banner berikutnya"
              onClick={goNext}
              className="flex h-8 w-7 cursor-pointer items-center justify-center bg-transparent text-[#0752BD] transition duration-300 hover:translate-x-1 hover:text-[#142943] sm:h-9 sm:w-9"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="h-5 w-5 sm:h-7 sm:w-7"
                aria-hidden="true"
              >
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="w-full overflow-hidden bg-transparent">
        <div
          className="flex w-full gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(calc(-${currentIndex * cardWidth}% - ${(currentIndex * 1.5) / visibleCount}rem))`,
          }}
        >
          {featuredBanners.map((banner) => (
            <div
              key={banner.id}
              className="min-w-0 shrink-0 bg-transparent"
              style={{
                flexBasis: `calc(${cardWidth}% - ${((visibleCount - 1) * 1.5) / visibleCount}rem)`,
              }}
            >
              <div className="aspect-video overflow-hidden rounded-2xl bg-transparent">
                <img
                  src={banner.image}
                  alt={banner.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start sm:gap-2">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Tampilkan banner posisi ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className="flex h-6 shrink-0 cursor-pointer items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                  currentIndex === index
                    ? "w-5 bg-[#0752BD] sm:w-6"
                    : "w-1.5 bg-[#D5E4F7] hover:bg-[#8AB7EE] sm:w-2"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FeaturedSection() {
  return (
    <section
      id="featured"
      className="flex w-full items-center justify-center bg-[#F8FBFF] px-5 py-10 sm:px-8 lg:h-[65vh] lg:py-0"
    >
      <div className="mx-auto w-full max-w-7xl">
        <FeaturedCarousel />
      </div>
    </section>
  );
}