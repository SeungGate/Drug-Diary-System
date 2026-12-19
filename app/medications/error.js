"use client";

import styles from "@/app/page.module.css";

export default function Error({ reset }) {
  return <main className={styles.mainArea}><div className={styles.content}><div className={styles.medicineMessage} role="alert">약물 정보를 불러오지 못했습니다. <button className={styles.textButton} type="button" onClick={() => reset()}>다시 시도</button></div></div></main>;
}
