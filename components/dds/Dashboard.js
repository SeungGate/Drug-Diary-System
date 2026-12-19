"use client";

import { useMemo, useState } from "react";
import styles from "@/app/page.module.css";
import useToday from "@/hooks/useToday";
import { useMedicationRecords } from "./MedicationRecordProvider";
import DashboardFooter from "./DashboardFooter";
import DashboardOverview from "./DashboardOverview";
import MedicationRecordsPage from "./MedicationRecordsPage";

export default function Dashboard() {
  const { records, ready, saveRecord: persistRecord, deleteRecord } = useMedicationRecords();
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedDate, setSelectedDate] = useState("");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [recordDate, setRecordDate] = useState("");
  const { today, dateLabel } = useToday();

  const sortedRecords = useMemo(() => [...records].sort((first, second) => new Date(second.takenAt) - new Date(first.takenAt)), [records]);
  const displayedDate = selectedDate || today;
  const displayedDayRecords = sortedRecords.filter((record) => record.takenAt?.slice(0, 10) === displayedDate);
  const visibleRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return sortedRecords
      .filter((record) => period !== "today" || record.takenAt?.slice(0, 10) === today)
      .filter((record) => !normalizedQuery || `${record.medicineName} ${record.memo} ${record.dose}`.toLocaleLowerCase().includes(normalizedQuery))
  }, [sortedRecords, query, period, today]);

  function saveRecord(record) {
    persistRecord(record);
    closeForm();
  }

  function openNewForm() {
    setRecordDate(activePage === "dashboard" ? displayedDate : today);
    setActivePage("records");
    setEditingRecord(null);
    setShowForm(true);
  }

  function openEditForm(record) {
    setActivePage("records");
    setEditingRecord(record);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingRecord(null);
    setRecordDate("");
  }

  function navigate(page) {
    if (page === "dashboard") setSelectedDate(today);
    setActivePage(page);
  }

  return (
    <main className={styles.appShell}>
      <section className={styles.mainArea} id="home">
        <div className={styles.content}>
          <nav className={styles.dashboardNavigation} aria-label="다이어리 보기">
            <button className={activePage === "dashboard" ? styles.dashboardTabActive : ""} type="button" onClick={() => navigate("dashboard")}>오늘</button>
            <button className={activePage === "records" ? styles.dashboardTabActive : ""} type="button" onClick={() => navigate("records")}>전체 복용 기록</button>
          </nav>
          <div key={activePage} className={styles.pageView}>
          {activePage === "dashboard" ? (
            <DashboardOverview
              today={today}
              selectedDate={displayedDate}
              allRecords={sortedRecords}
              dateLabel={dateLabel}
              records={displayedDayRecords}
              ready={ready}
              onSelectDate={setSelectedDate}
              onAdd={openNewForm}
              onEdit={openEditForm}
              onDelete={deleteRecord}
              onViewRecords={() => setActivePage("records")}
            />
          ) : activePage === "records" ? (
            <MedicationRecordsPage
              records={visibleRecords}
              dateLabel={dateLabel}
              totalCount={records.length}
              ready={ready}
              query={query}
              onQueryChange={setQuery}
              period={period}
              onPeriodChange={setPeriod}
              showForm={showForm}
              recordDate={recordDate}
              editingRecord={editingRecord}
              onAdd={openNewForm}
              onSave={saveRecord}
              onCancel={closeForm}
              onEdit={openEditForm}
              onDelete={deleteRecord}
            />
          ) : null}
          </div>
          <DashboardFooter />
        </div>
      </section>
    </main>
  );
}
