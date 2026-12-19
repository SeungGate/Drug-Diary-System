import styles from "@/app/page.module.css";
import Icon from "./Icon";
import MonthCalendar from "./MonthCalendar";
import RecordList from "./RecordList";

export default function DashboardOverview({ today, selectedDate, allRecords, dateLabel, records, ready, onSelectDate, onAdd, onEdit, onDelete, onViewRecords }) {
  const selectedLabel = selectedDate === today
    ? "오늘"
    : new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "long" }).format(new Date(`${selectedDate}T12:00:00`));

  return (
    <>
      <section className={styles.pageHeading}>
        <div><span className={styles.eyebrow}>{selectedDate === today ? dateLabel : "선택한 날짜"}</span><h1>{selectedLabel}</h1></div>
        <button className={styles.primaryButton} type="button" onClick={onAdd}><Icon name="plus" size={17} /> 기록 추가</button>
      </section>
      <div className={styles.dashboardGrid}>
        <section className={styles.recordsSection}>
          <div className={styles.sectionHeading}>
            <h2>복용 기록</h2>
            <div className={styles.sectionActions}>
              <span className={styles.totalCount}>{records.length}회</span>
              <button className={styles.viewAllButton} type="button" onClick={onViewRecords}>전체 기록</button>
            </div>
          </div>
          <RecordList records={records} ready={ready} hasFilter={false} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete} showDate={false} />
        </section>
        <aside className={styles.dashboardAside}>
          <MonthCalendar today={today} selectedDate={selectedDate} records={allRecords} onSelectDate={onSelectDate} />
        </aside>
      </div>
    </>
  );
}
