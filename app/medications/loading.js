import styles from "@/app/page.module.css";

export default function Loading() {
  return <main className={styles.mainArea}><div className={styles.content}><div className={styles.medicineMessage} role="status">약물 정보를 불러오는 중입니다.</div></div></main>;
}
