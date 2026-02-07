import styles from "./skeleton.module.scss";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
  variant?: "shimmer" | "pulse";
}

export function Skeleton({
  width,
  height,
  borderRadius = 4,
  className = "",
  variant = "shimmer",
}: SkeletonProps) {
  const style: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    borderRadius: typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius,
  };

  const variantClass = variant === "pulse" ? styles.skeletonPulse : styles.skeleton;
  const classes = [variantClass, className].filter(Boolean).join(" ");

  return <div className={classes} style={style} aria-hidden />;
}
