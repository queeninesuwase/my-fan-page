import Link from "next/link";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.navBar}>
      <Link href="/" className={styles.navLink}>
        Home
      </Link>
      <Link href="/about" className={styles.navLink}>
        About
      </Link>
    </nav>
  );
}