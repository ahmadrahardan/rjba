export type CatalogStockStatus = "tersedia" | "terbatas" | "habis";

export interface PublicProduct {
  id: number;
  code: string;
  name: string;
  category: string;
  brand: string;
  unit: string;
  image_url: string | null;
  selling_price: number;
  normal_price: number;
  promo_price: number | null;
  promo_active: boolean;
  discount_percent: number;
  available_stock: number;
  stock_status: CatalogStockStatus;
}

const productImages = import.meta.glob<string>(
  "../../../assets/products/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

function getProductImage(filename: string): string | null {
  return productImages[`../../../assets/products/${filename}`] ?? null;
}

interface DummyProductInput {
  id: number;
  code: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  stock: number;
  image: string;
  promoPrice?: number;
}

function createProduct(input: DummyProductInput): PublicProduct {
  const promoActive =
    input.promoPrice !== undefined &&
    input.promoPrice > 0 &&
    input.promoPrice < input.price;

  return {
    id: input.id,
    code: input.code,
    name: input.name,
    category: input.category,
    brand: input.brand,
    unit: "Pack",
    image_url: getProductImage(input.image),
    selling_price: input.price,
    normal_price: input.price,
    promo_price: promoActive ? input.promoPrice! : null,
    promo_active: promoActive,
    discount_percent: promoActive
      ? ((input.price - input.promoPrice!) / input.price) * 100
      : 0,
    available_stock: input.stock,
    stock_status:
      input.stock === 0 ? "habis" : input.stock <= 5 ? "terbatas" : "tersedia",
  };
}

export const dummyProducts: PublicProduct[] = [
  createProduct({
    id: 1,
    code: "PRD001",
    name: "Chicken Nugget 500 Gram",
    category: "Nugget",
    brand: "Fiesta",
    price: 45000,
    stock: 25,
    image: "nugget.png",
    promoPrice: 39000,
  }),

  createProduct({
    id: 2,
    code: "PRD002",
    name: "Sosis Sapi 500 Gram",
    category: "Sosis",
    brand: "Kanzler",
    price: 58000,
    stock: 15,
    image: "sosis.png",
  }),

  createProduct({
    id: 3,
    code: "PRD003",
    name: "Cireng Isi Ayam Pedas",
    category: "Camilan",
    brand: "Brexcelle",
    price: 22000,
    stock: 30,
    image: "cireng.png",
    promoPrice: 19000,
  }),

  createProduct({
    id: 4,
    code: "PRD004",
    name: "Tahu Nyes Original",
    category: "Camilan",
    brand: "Tahu Nyes",
    price: 18000,
    stock: 5,
    image: "tahu.png",
  }),

  createProduct({
    id: 5,
    code: "PRD005",
    name: "French Fries 1 Kg",
    category: "Kentang",
    brand: "Frozen Food",
    price: 38000,
    stock: 20,
    image: "kentang.png",
  }),

  createProduct({
    id: 6,
    code: "PRD006",
    name: "Dimsum Ayam",
    category: "Dimsum",
    brand: "Frozen Food",
    price: 28000,
    stock: 18,
    image: "dimsum.png",
    promoPrice: 25000,
  }),

  createProduct({
    id: 7,
    code: "PRD007",
    name: "Bakso Sapi 500 Gram",
    category: "Bakso",
    brand: "Salam",
    price: 32000,
    stock: 0,
    image: "bakso.png",
  }),

  createProduct({
    id: 8,
    code: "PRD008",
    name: "Donat Mini Frozen",
    category: "Camilan",
    brand: "Frozen Food",
    price: 25000,
    stock: 4,
    image: "donat.png",
  }),
];
