import styles from "./card.module.scss";

interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: "article" | "div" | "section";
  hoverable?: boolean;
}

export function Card({
  as: Component = "div",
  hoverable = false,
  className = "",
  children,
  ...props
}: CardProps) {
  const classes = [
    styles.card,
    hoverable && styles.hoverable,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
