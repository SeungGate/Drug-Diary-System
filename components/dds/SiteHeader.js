import Link from "next/link";
import styles from "@/app/page.module.css";
import Icon from "./Icon";

export default function SiteHeader() {
  return (
    <header className={styles.siteHeader}>
      <Link className={styles.brand} href="/" aria-label="DDS 홈">
        <span className={styles.brandMark}><Icon name="pill" size={20} /></span>
        <span><strong>DDS</strong><small>나의 복용 다이어리</small></span>
      </Link>
      <nav className={styles.navigation} aria-label="주요 메뉴">
        <Link className={styles.navItem} href="/">복용 다이어리</Link>
        <Link className={styles.navItem} href="/records">전체 기록</Link>
        <Link className={styles.navItem} href="/medications">약물 검색</Link>
      </nav>
    </header>
  );
}
