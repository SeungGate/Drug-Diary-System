import Link from "next/link";
import styles from "@/app/page.module.css";

export default function NotFound() {
  return (
    <main className={styles.mainArea}><section className={styles.notFound}>
      <span className={styles.notFoundMark}>DDS · 약물 정보</span>
      <p className={styles.notFoundCode}>404</p>
      <h1>약물 정보를 찾지 못했어요.</h1>
      <p className={styles.notFoundCopy}>약물 목록에서 다시 검색해 주세요.</p>
      <div className={styles.notFoundActions}><Link className={styles.primaryButton} href="/medications">약물 검색으로 이동</Link></div>
    </section></main>
  );
}
