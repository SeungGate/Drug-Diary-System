"use client";

import { useMemo, useState } from "react";
import styles from "@/app/page.module.css";
import useToday from "@/hooks/useToday";
import DashboardFooter from "./DashboardFooter";
import MedicationRecordsPage from "./MedicationRecordsPage";
import { useMedicationRecords } from "./MedicationRecordProvider";

export default function RecordsRoutePage() {
  const { records, ready, saveRecord, deleteRecord } = useMedicationRecords();
  const { today, dateLabel } = useToday();
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [recordDate, setRecordDate] = useState("");

  const visibleRecords = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase();
    return [...records]
      .sort((first, second) => new Date(second.takenAt) - new Date(first.takenAt))
      .filter((record) => period !== "today" || record.takenAt?.slice(0, 10) === today)
      .filter((record) => !keyword || `${record.medicineName} ${record.memo} ${record.dose}`.toLocaleLowerCase().includes(keyword));
  }, [records, query, period, today]);

  function openNewForm() {
    setRecordDate(today);
    setEditingRecord(null);
    setShowForm(true);
  }

  function openEditForm(record) {
    setRecordDate("");
    setEditingRecord(record);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingRecord(null);
    setRecordDate("");
  }

  function handleSave(record) {
    saveRecord(record);
    closeForm();
  }

  return (
    <main className={styles.appShell}>
      <section className={styles.mainArea}>
        <div className={styles.content}>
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
            onSave={handleSave}
            onCancel={closeForm}
            onEdit={openEditForm}
            onDelete={deleteRecord}
          />
          <DashboardFooter />
        </div>
      </section>
    </main>
  );
}
