import Link from "next/link";
import styles from "@/app/page.module.css";

export default function NotFound() {
  return (
    <main className={styles.mainArea}>
      <section className={styles.notFound}>
        <span className={styles.notFoundMark}>DDS · 개인 복용 다이어리</span>
        <p className={styles.notFoundCode}>404</p>
        <h1>이 페이지를 찾지 못했어요.</h1>
        <p className={styles.notFoundCopy}>주소를 다시 확인하거나 다이어리로 돌아가 주세요.</p>
        <div className={styles.notFoundActions}>
          <Link className={styles.primaryButton} href="/">다이어리로 돌아가기</Link>
          <Link className={styles.secondaryButton} href="/medications">약물 검색</Link>
        </div>
      </section>
    </main>
  );
}
