import styles from "@/app/page.module.css";
import Icon from "./Icon";

export function Welcome({ onAdd, activePage = "dashboard", dateLabel }) {
  const isDashboard = activePage === "dashboard";
  return (
    <section className={styles.welcome}>
      <div><span className={styles.eyebrow}>{dateLabel}</span><h1>{isDashboard ? "오늘의 복용 기록" : "전체 기록"}</h1><p>{isDashboard ? "복용한 약과 시간을 남겨두세요." : "날짜순으로 기록을 모았습니다."}</p></div>
      <button className={styles.primaryButton} onClick={onAdd} type="button"><Icon name="plus" size={17} /> 기록 추가</button>
    </section>
  );
}
