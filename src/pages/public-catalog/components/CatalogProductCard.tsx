import type { PublicProduct } from "../data/catalogProducts";
import frozenFoodImage from "../../../assets/Blue Cabin.png";

function rupiah(value: number | string): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value));
}

function formatPercent(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2,
  }).format(value);
}

function stockLabel(product: PublicProduct): string {
  switch (product.stock_status) {
    case "habis":
      return "Stok Habis";
    case "terbatas":
      return "Stok Terbatas";
    default:
      return "Tersedia";
  }
}

function stockClass(product: PublicProduct): string {
  switch (product.stock_status) {
    case "habis":
      return "border-red-100 bg-red-50 text-red-700";
    case "terbatas":
      return "border-amber-100 bg-amber-50 text-amber-700";
    default:
      return "border-emerald-100 bg-emerald-50 text-emerald-700";
  }
}

function ProductPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 text-blue-300 sm:gap-3 ${className}`}
    >
      <div className="flex h-24 w-24 items-center justify-center sm:h-36 sm:w-36 sm:rounded-3xl">
        <img
          src={frozenFoodImage}
          alt="Frozen Food"
          className="h-20 w-20 object-contain sm:h-32 sm:w-32"
        />
      </div>
    </div>
  );
}

function ProductImage({
  product,
  className = "",
}: {
  product: PublicProduct;
  className?: string;
}) {
  return product.image_url ? (
    <img
      src={product.image_url}
      alt={product.name}
      loading="lazy"
      className={className}
    />
  ) : (
    <ProductPlaceholder />
  );
}

interface CatalogProductCardProps {
  product: PublicProduct;
  hasPromo: boolean;
}

export default function CatalogProductCard({
  product,
  hasPromo,
}: CatalogProductCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dbe8fb] bg-white font-crimson shadow-[0_6px_24px_rgba(14,59,126,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(14,59,126,0.12)]">
      <div className="relative aspect-4/3 w-full overflow-hidden bg-linear-to-br from-[#eff7ff] via-white to-[#dcecff] p-2 sm:p-3">
        <ProductImage
          product={product}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {hasPromo && (
          <span className="absolute left-2 top-2 rounded-full bg-[#dc3545] px-2 py-1 text-[9px] font-extrabold text-white shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[11px]">
            Promo {formatPercent(product.discount_percent)}%
          </span>
        )}

        {product.stock_status === "habis" && (
          <span className="absolute bottom-2 right-2 rounded-full bg-slate-800 px-2 py-1 text-[9px] font-semibold text-white sm:bottom-3 sm:right-3 sm:px-3 sm:py-1.5 sm:text-[11px]">
            Stok Habis
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-3 pt-2 sm:px-4 sm:pb-4 sm:pt-3">
        <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-[#142943] sm:text-2xl">
          {product.name}
        </h3>

        <div className="mt-1.5 sm:mt-2">
          {hasPromo ? (
            <>
              <p className="text-xs text-slate-400 line-through sm:text-sm">
                {rupiah(product.normal_price)}
              </p>

              <p className="text-lg font-black leading-tight text-[#e03145] sm:text-2xl">
                {rupiah(product.promo_price!)}
              </p>
            </>
          ) : (
            <>
              <p className="text-lg font-black leading-tight text-[#0752bd] sm:text-2xl">
                {rupiah(product.selling_price)}
              </p>

              <p className="mt-0.5 text-[11px] text-slate-500 sm:text-sm">
                Harga per {product.unit}
              </p>
            </>
          )}
        </div>

        <div className="mt-auto pt-2 sm:pt-3">
          <div className="flex flex-wrap items-center justify-between gap-1 pt-1 sm:gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2 py-1 text-[10px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${stockClass(product)}`}
            >
              {stockLabel(product)}
            </span>

            <span className="text-[11px] font-semibold text-slate-500 sm:text-sm">
              {product.available_stock} {product.unit}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
