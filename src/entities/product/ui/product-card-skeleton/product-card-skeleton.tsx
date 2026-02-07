import { Card, Skeleton } from "@/shared/ui";
import styles from "./product-card-skeleton.module.scss";

export function ProductCardSkeleton() {
  return (
    <Card className={styles.card}>
      <Skeleton className={styles.image} />
      <div className={styles.content}>
        <Skeleton width="100%" height={18} className={styles.title} />
        <Skeleton width="60%" height={12} className={styles.category} />
        <Skeleton width="25%" height={20} className={styles.price} />
        <Skeleton width="100%" height={36} className={styles.button} />
      </div>
    </Card>
  );
}
