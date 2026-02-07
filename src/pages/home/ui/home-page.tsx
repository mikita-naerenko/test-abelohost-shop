"use client";

import { useProducts } from "../model/use-products";
import { ProductList } from "./product-list";

export function HomePage() {
  const listProps = useProducts();

  return <ProductList {...listProps} />;
}
