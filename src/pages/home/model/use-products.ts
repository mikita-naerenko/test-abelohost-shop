"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { productsApi, type Product } from "@/entities/product";

const INITIAL_LIMIT = 12;
const LOAD_MORE_LIMIT = 12;
const MAX_PRODUCTS = 24;

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const fetchProducts = useCallback(async (skip: number, append = false) => {
    const limit = append ? Math.min(LOAD_MORE_LIMIT, MAX_PRODUCTS - skip) : INITIAL_LIMIT;
    const data = await productsApi.getProducts(limit, skip);

    if (append) {
      setProducts((prev) => [...prev, ...data.products]);
    } else {
      setProducts(data.products);
    }

    const totalLoaded = skip + data.products.length;
    const apiHasMore = data.products.length === limit && skip + limit < data.total;
    setHasMore(apiHasMore && totalLoaded < MAX_PRODUCTS);
  }, []);

  useEffect(() => {
    const loadInitial = async () => {
      try {
        setLoading(true);
        setError(null);
        await fetchProducts(0, false);
      } catch {
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadInitial();
  }, [fetchProducts]);

  useEffect(() => {
    if (!loadMoreRef.current || !hasMore || loading || loadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry.isIntersecting) return;

        const loadMore = async () => {
          try {
            setLoadingMore(true);
            await fetchProducts(products.length, true);
          } catch {
            setHasMore(false);
          } finally {
            setLoadingMore(false);
          }
        };

        loadMore();
      },
      { rootMargin: "100px", threshold: 0.1 }
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [products.length, hasMore, loading, loadingMore, fetchProducts]);

  return {
    products,
    loading,
    loadingMore,
    error,
    loadMoreRef,
  };
}
