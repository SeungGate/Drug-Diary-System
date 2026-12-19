"use client";

import { useState } from "react";
import styles from "@/app/page.module.css";
import Icon from "./Icon";

function toDateTimeLocal(dateKey) {
  const now = new Date();
  const date = dateKey ? new Date(`${dateKey}T00:00:00`) : now;
  date.setHours(now.getHours(), now.getMinutes(), 0, 0);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export default function RecordForm({ initialRecord, defaultDate, onSave, onCancel }) {
  const [form, setForm] = useState(() => ({
    medicineName: initialRecord?.medicineName ?? "",
    takenAt: initialRecord?.takenAt ?? toDateTimeLocal(defaultDate),
    dose: initialRecord?.dose ?? "",
    memo: initialRecord?.memo ?? "",
  }));

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    onSave({
      ...form,
      id: initialRecord?.id ?? crypto.randomUUID(),
      createdAt: initialRecord?.createdAt ?? new Date().toISOString(),
    });
  }

  return (
    <form className={styles.recordForm} onSubmit={submit}>
      <div className={styles.formHeading}>
        <div><h2>{initialRecord ? "기록 수정" : "복용 기록 추가"}</h2></div>
        <button className={styles.iconButton} type="button" onClick={onCancel} aria-label="닫기"><Icon name="close" /></button>
      </div>
      <label className={styles.field}>
        <span>약 이름 <b>*</b></span>
        <input autoFocus required maxLength={80} value={form.medicineName} onChange={(event) => update("medicineName", event.target.value)} placeholder="약 이름 입력" />
      </label>
      <div className={styles.formRow}>
        <label className={styles.field}><span>복용 날짜와 시간 <b>*</b></span><input required type="datetime-local" value={form.takenAt} onChange={(event) => update("takenAt", event.target.value)} /></label>
        <label className={styles.field}><span>용량</span><input maxLength={40} value={form.dose} onChange={(event) => update("dose", event.target.value)} placeholder="예: 1정, 5ml" /></label>
      </div>
      <label className={styles.field}><span>메모 <small>선택</small></span><textarea rows="3" maxLength={300} value={form.memo} onChange={(event) => update("memo", event.target.value)} placeholder="메모 입력" /></label>
      <div className={styles.formActions}><button type="button" className={styles.secondaryButton} onClick={onCancel}>취소</button><button type="submit" className={styles.primaryButton}>{initialRecord ? "수정 저장" : "기록 저장"}</button></div>
    </form>
  );
}
