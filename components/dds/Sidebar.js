import styles from "@/app/page.module.css";
import Icon from "./Icon";

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <header className={styles.siteHeader}>
      <a className={styles.brand} href="#home" aria-label="DDS 홈">
        <span className={styles.brandMark}><Icon name="pill" size={20} /></span>
        <span><strong>DDS</strong><small>Drug Diary System</small></span>
      </a>
      <nav className={styles.navigation} aria-label="기록 보기">
        <button className={`${styles.navItem} ${activePage === "dashboard" ? styles.navActive : ""}`} type="button" aria-current={activePage === "dashboard" ? "page" : undefined} onClick={() => onNavigate("dashboard")}>오늘</button>
        <button className={`${styles.navItem} ${activePage === "records" ? styles.navActive : ""}`} type="button" aria-current={activePage === "records" ? "page" : undefined} onClick={() => onNavigate("records")}>전체 기록</button>
        <button className={`${styles.navItem} ${activePage === "medicine-search" ? styles.navActive : ""}`} type="button" aria-current={activePage === "medicine-search" ? "page" : undefined} onClick={() => onNavigate("medicine-search")}>약물 검색</button>
      </nav>
    </header>
  );
}
