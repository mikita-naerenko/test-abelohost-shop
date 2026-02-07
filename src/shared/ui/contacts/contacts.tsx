import Link from "next/link";
import PhoneIcon from "@/shared/assets/icons/phone.svg";
import MessageIcon from "@/shared/assets/icons/message.svg";
import PointLocationIcon from "@/shared/assets/icons/point-location.svg";
import styles from "./contacts.module.scss";

interface ContactsProps {
  className?: string;
  layout?: "row" | "column";
}

export function Contacts({ className = "", layout = "row" }: ContactsProps) {
  const layoutClass = layout === "column" ? styles.column : styles.row;

  return (
    <div className={`${styles.contacts} ${layoutClass} ${className}`}>
      <Link href="tel:+021955184" className={styles.link}>
        <PhoneIcon className={styles.icon} aria-hidden />
        +021-95-51-84
      </Link>
      <Link href="mailto:shop@abelohost.com" className={styles.link}>
        <MessageIcon className={styles.icon} aria-hidden />
        shop@abelohost.com
      </Link>
      <Link
        href="https://maps.google.com/?q=1734+Stonecoal+Road"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.link}
      >
        <PointLocationIcon className={styles.icon} aria-hidden />
        1734 Stonecoal Road
      </Link>
    </div>
  );
}
