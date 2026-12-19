import styles from "@/app/page.module.css";
import Icon from "./Icon";

export default function RecordToolbar({ query, onQueryChange, period, onPeriodChange }) {
  return (
    <div className={styles.toolbar}>
      <label className={styles.searchBox}><Icon name="search" size={17} /><input id="record-search" type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="약 이름 또는 메모" /></label>
      <div className={styles.filters} role="group" aria-label="기록 기간 필터">
        <button type="button" className={period === "all" ? styles.filterActive : ""} onClick={() => onPeriodChange("all")}>전체</button>
        <button type="button" className={period === "today" ? styles.filterActive : ""} onClick={() => onPeriodChange("today")}>오늘</button>
      </div>
    </div>
  );
}
