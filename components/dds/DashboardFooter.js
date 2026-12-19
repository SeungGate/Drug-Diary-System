import styles from "@/app/page.module.css";

export default function DashboardFooter() {
  return (
    <footer className={styles.footer}>
      <span>DDS · 개인 복용 기록</span>
      <span>복용 지침은 처방전 또는 약 봉투를 확인하세요.</span>
    </footer>
  );
}
