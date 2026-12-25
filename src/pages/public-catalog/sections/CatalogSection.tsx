import { useMemo, useState } from "react";

import { dummyProducts, type PublicProduct } from "../data/catalogProducts";

import CatalogProductCard from "../components/CatalogProductCard";

function hasActiveDiscount(product: PublicProduct): boolean {
  return (
    product.promo_active &&
    product.promo_price !== null &&
    product.promo_price > 0 &&
    product.promo_price < product.normal_price
  );
}

export default function CatalogSection() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(() => {
    return Array.from(
      new Set(dummyProducts.map((product) => product.category)),
    ).sort((a, b) => a.localeCompare(b, "id"));
  }, []);

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return dummyProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesSearch =
        !keyword ||
        [product.code, product.name, product.brand, product.category].some(
          (value) => value.toLowerCase().includes(keyword),
        );

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const summary = useMemo(
    () => ({
      total: filteredProducts.length,

      available: filteredProducts.filter(
        (product) => product.available_stock > 0,
      ).length,

      discounted: filteredProducts.filter(hasActiveDiscount).length,
    }),
    [filteredProducts],
  );

  return (
    <section
      id="catalogue"
      className="w-full scroll-mt-0 bg-[#F8FBFF] px-5 py-14 sm:px-8 sm:py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto w-full lg:w-[95%]">
          <div className="mb-7 text-center sm:mb-10">
            <h2 className="font-crimson text-3xl font-bold text-[#142943] sm:text-5xl">
              Katalog Produk
            </h2>

            <p className="mx-auto mt-3 max-w-2xl font-jost text-xs leading-5 text-slate-500 sm:mt-4 sm:text-sm sm:leading-7">
              Temukan berbagai pilihan frozen food dari Rumah Jajanan Beku
              Aisha.
            </p>

            <p className="mt-2 font-jost text-xs text-slate-500">
              Harga dan stok merupakan data contoh.
            </p>
          </div>

          <div className="mb-5 font-jost sm:mb-9">
            <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-end gap-3 sm:gap-4 md:grid-cols-[minmax(0,1fr)_230px] md:gap-6">
              <label className="block min-w-0 space-y-1.5 sm:space-y-2">
                <span className="text-xs font-bold text-[#142943] sm:text-sm">
                  Cari Produk
                </span>

                <div className="relative">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1673e3] sm:left-4 sm:h-5 sm:w-5"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>

                  <input
                    id="catalog-search"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Cari produk..."
                    className="h-10 w-full min-w-0 rounded-lg border border-[#c9dcfa] bg-[#fbfdff] pl-9 pr-2 text-xs text-[#142943] outline-none transition focus:border-[#1673e3] focus:ring-2 focus:ring-blue-100 sm:h-12 sm:rounded-xl sm:pl-12 sm:pr-4 sm:text-sm"
                  />
                </div>
              </label>

              <label className="block min-w-0 space-y-1.5 sm:space-y-2">
                <span className="text-xs font-bold text-[#142943] sm:text-sm">
                  Kategori
                </span>

                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="h-10 w-full min-w-0 rounded-lg border border-[#c9dcfa] bg-[#fbfdff] px-2 text-xs text-[#142943] outline-none transition focus:border-[#1673e3] focus:ring-2 focus:ring-blue-100 sm:h-12 sm:rounded-xl sm:px-4 sm:text-sm"
                >
                  <option value="all">Semua Kategori</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#0752BD] sm:px-3 sm:py-1.5 sm:text-xs">
                {summary.total} Produk
              </span>

              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 sm:px-3 sm:py-1.5 sm:text-xs">
                {summary.available} Tersedia
              </span>

              <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-600 sm:px-3 sm:py-1.5 sm:text-xs">
                {summary.discounted} Promo
              </span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-10 text-center font-jost sm:p-14">
              <h3 className="text-base font-bold text-[#142943] sm:text-lg">
                Produk tidak ditemukan
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <CatalogProductCard
                  key={product.id}
                  product={product}
                  hasPromo={hasActiveDiscount(product)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
