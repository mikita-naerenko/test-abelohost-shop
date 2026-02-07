"use client";

import { type RefObject } from "react";
import { ProductCard, ProductCardSkeleton, type Product } from "@/entities/product";
import styles from "../home-page.module.scss";

export interface ProductListProps {
  products: Product[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  loadMoreRef: RefObject<HTMLDivElement | null>;
}

export function ProductList({
  products,
  loading,
  loadingMore,
  error,
  loadMoreRef,
}: ProductListProps) {
  if (loading) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Latest Products</h1>
        <div className={styles.grid}>
          {Array.from({ length: 12 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Latest Products</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div ref={loadMoreRef} className={styles.sentinel} />
      {loadingMore && (
        <div className={styles.loadingMoreGrid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={`skeleton-${i}`} />
          ))}
        </div>
      )}
    </div>
  );
}
