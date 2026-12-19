import styles from "@/app/page.module.css";
import RecordCard from "./RecordCard";

function EmptyState({ hasFilter, onAdd }) {
  return (
    <div className={styles.emptyState}>
      <div>
        <h3>{hasFilter ? "검색 조건에 맞는 기록이 없습니다." : "아직 기록이 없어요."}</h3>
        {!hasFilter && <p>약 이름과 복용한 시간부터 차근히 남겨보세요.</p>}
      </div>
      {!hasFilter && onAdd && <button className={styles.textButton} type="button" onClick={onAdd}>첫 기록 남기기 <span aria-hidden="true">→</span></button>}
    </div>
  );
}

export default function RecordList({ records, ready, hasFilter, onEdit, onDelete, onAdd, showDate = true }) {
  if (!ready) return <div className={styles.loadingState}>기록을 불러오는 중입니다.</div>;
  if (records.length === 0) return <EmptyState hasFilter={hasFilter} onAdd={onAdd} />;
  return <div className={styles.recordList}>{records.map((record) => <RecordCard key={record.id} record={record} showDate={showDate} onEdit={() => onEdit(record)} onDelete={() => onDelete(record.id)} />)}</div>;
}
