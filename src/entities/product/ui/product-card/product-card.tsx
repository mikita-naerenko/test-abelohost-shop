import Image from "next/image";
import type { Product } from "../../model/types";
import { useAuthStore } from "@/features/auth";
import { Card, Button } from "@/shared/ui";
import styles from "./product-card.module.scss";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuthStore();

  return (
    <Card as="article" hoverable className={styles.card}>
      <div className={styles["image-wrapper"]}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={250}
          height={250}
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        <span className={styles.category}>
          {product.category.toUpperCase()}
        </span>
        <span className={styles.price}>${product.price}</span>
        {isAuthenticated() && (
          <Button variant="primary" className={styles["add-to-cart"]}>
            Add to cart
          </Button>
        )}
      </div>
    </Card>
  );
}
