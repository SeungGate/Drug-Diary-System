import styles from "@/app/page.module.css";
import Icon from "./Icon";
import { getLocalDateKey } from "@/lib/medication";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function moveMonth(monthKey, amount) {
  const [year, month] = monthKey.split("-").map(Number);
  const next = new Date(year, month - 1 + amount, 1);
  return getLocalDateKey(next).slice(0, 7);
}

export default function MonthCalendar({ today, selectedDate, records, onSelectDate }) {
  if (!today || !selectedDate) return <div className={styles.calendarLoading}>달력을 불러오는 중입니다.</div>;

  const monthKey = selectedDate.slice(0, 7);
  const [year, month] = monthKey.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const monthLabel = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(new Date(year, month - 1, 1));
  const datesWithRecords = new Set(records.map((record) => record.takenAt?.slice(0, 10)));
  const monthRecords = records.filter((record) => record.takenAt?.startsWith(monthKey));
  const recordedDays = new Set(monthRecords.map((record) => record.takenAt.slice(0, 10))).size;

  return (
    <section className={styles.calendarPanel} aria-label="월간 복용 기록">
      <div className={styles.calendarHeader}>
        <h2>{monthLabel}</h2>
        <div className={styles.monthControls}>
          <button type="button" onClick={() => onSelectDate(`${moveMonth(monthKey, -1)}-01`)} aria-label="이전 달"><Icon name="chevronLeft" size={17} /></button>
          <button type="button" onClick={() => onSelectDate(`${moveMonth(monthKey, 1)}-01`)} aria-label="다음 달"><Icon name="chevronRight" size={17} /></button>
        </div>
      </div>
      <div className={styles.calendarGrid} role="grid" aria-label={monthLabel}>
        {WEEKDAYS.map((day) => <span className={styles.calendarWeekday} role="columnheader" key={day}>{day}</span>)}
        {Array.from({ length: firstDay }, (_, index) => <span className={styles.calendarBlank} role="gridcell" key={`blank-${index}`} />)}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const dateKey = `${monthKey}-${String(day).padStart(2, "0")}`;
          const isSelected = dateKey === selectedDate;
          const isToday = dateKey === today;
          const hasRecords = datesWithRecords.has(dateKey);
          return (
            <button
              className={`${styles.calendarDay} ${isSelected ? styles.calendarSelected : ""} ${isToday ? styles.calendarToday : ""}`}
              type="button"
              aria-pressed={isSelected}
              aria-label={`${month}월 ${day}일${hasRecords ? ", 기록 있음" : ""}`}
              key={dateKey}
              onClick={() => onSelectDate(dateKey)}
            >
              <span>{day}</span>
              {hasRecords && <i className={styles.recordDot} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <div className={styles.calendarSummary}>
        <span>이달에 기록한 날</span><strong>{recordedDays}일</strong>
        <span>복용 기록</span><strong>{monthRecords.length}회</strong>
      </div>
      <p className={styles.calendarHint}>날짜를 선택해 기록을 확인하세요.</p>
    </section>
  );
}
