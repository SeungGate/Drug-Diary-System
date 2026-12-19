import styles from "@/app/page.module.css";
import Icon from "./Icon";
import { formatDateTime } from "@/lib/medication";

export default function RecordCard({ record, showDate = true, onEdit, onDelete }) {
  return (
    <article className={styles.recordCard}>
      <div className={styles.recordIcon}><Icon name="pill" size={19} /></div>
      <div className={styles.recordBody}>
        <div className={styles.recordTopline}><h3>{record.medicineName}</h3><time>{formatDateTime(record.takenAt, showDate)}</time></div>
        <div className={styles.recordMeta}>
          {record.dose && <span className={styles.doseTag}>{record.dose}</span>}
          {record.memo && <p>{record.memo}</p>}
          {!record.dose && !record.memo && <p className={styles.muted}>메모 없음</p>}
        </div>
      </div>
      <div className={styles.recordActions}>
        <button type="button" onClick={onEdit} aria-label={`${record.medicineName} 기록 수정`}>수정</button>
        <button type="button" onClick={onDelete} aria-label={`${record.medicineName} 기록 삭제`}><Icon name="trash" size={16} /></button>
      </div>
    </article>
  );
}
