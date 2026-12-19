import styles from "@/app/page.module.css";
import Icon from "./Icon";
import RecordForm from "./RecordForm";
import RecordList from "./RecordList";
import RecordToolbar from "./RecordToolbar";

export default function MedicationRecordsPage({
  records,
  dateLabel,
  totalCount,
  ready,
  query,
  onQueryChange,
  period,
  onPeriodChange,
  showForm,
  recordDate,
  editingRecord,
  onAdd,
  onSave,
  onCancel,
  onEdit,
  onDelete,
}) {
  return (
    <>
      <section className={styles.pageHeading}>
        <div><span className={styles.eyebrow}>{dateLabel}</span><h1>전체 기록</h1></div>
        <button className={styles.primaryButton} type="button" onClick={onAdd}><Icon name="plus" size={17} /> 기록 추가</button>
      </section>
      <section className={styles.recordsSection}>
        <div className={styles.sectionHeading}>
          <h2>복용 기록</h2>
          <span className={styles.totalCount}>총 <b>{ready ? totalCount : 0}</b>개</span>
        </div>
        <RecordToolbar query={query} onQueryChange={onQueryChange} period={period} onPeriodChange={onPeriodChange} />
        {showForm && <RecordForm key={editingRecord?.id ?? "new"} initialRecord={editingRecord} defaultDate={recordDate} onSave={onSave} onCancel={onCancel} />}
        <RecordList
          records={records}
          ready={ready}
          hasFilter={Boolean(query || period === "today")}
          onEdit={onEdit}
          onDelete={onDelete}
          onAdd={onAdd}
          showDate
        />
      </section>
    </>
  );
}
