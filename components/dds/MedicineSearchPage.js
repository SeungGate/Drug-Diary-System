"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import styles from "@/app/page.module.css";
import Icon from "./Icon";

const INITIAL_RESULT_LIMIT = 30;

export default function MedicineSearchPage() {
  const [medicines, setMedicines] = useState([]);
  const [sourceDate, setSourceDate] = useState("");
  const [summary, setSummary] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    fetch("/api/medications")
      .then((response) => {
        if (!response.ok) throw new Error("약물 자료를 불러오지 못했습니다.");
        return response.json();
      })
      .then((data) => {
        if (ignore) return;
        setMedicines(data.medicines);
        setSourceDate(data.sourceDate);
        setSummary(data);
      })
      .catch(() => {
        if (!ignore) setError("자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => { ignore = true; };
  }, []);

  const filteredMedicines = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase();
    if (!keyword) return medicines;
    return medicines.filter((medicine) => [
      medicine.productName,
      medicine.ingredientName,
      medicine.productCode,
      medicine.ingredientCode,
      medicine.note,
    ].join(" ").toLocaleLowerCase().includes(keyword));
  }, [medicines, query]);

  const visibleMedicines = query.trim()
    ? filteredMedicines
    : filteredMedicines.slice(0, INITIAL_RESULT_LIMIT);

  return (
    <>
      <section className={styles.pageHeading}>
        <div><span className={styles.eyebrow}>투여기간 주의 약물</span><h1>약물 검색</h1></div>
      </section>

      <div className={styles.medicinePageGrid}>
      <section className={styles.medicineSearchSection}>
        <label className={styles.medicineSearchBox}>
          <Icon name="search" size={19} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="제품명, 성분명 또는 코드 검색"
            aria-label="제품명, 성분명 또는 코드 검색"
          />
          {query && <button type="button" onClick={() => setQuery("")}>지우기</button>}
        </label>

        <div className={styles.medicineResultsHeading}>
          <h2>{query.trim() ? "검색 결과" : "등록 약물"}</h2>
          {!loading && !error && <span>{filteredMedicines.length.toLocaleString("ko-KR")}개</span>}
        </div>

        {loading ? (
          <div className={styles.medicineMessage}>약물 자료를 불러오는 중입니다.</div>
        ) : error ? (
          <div className={styles.medicineMessage} role="alert">{error}</div>
        ) : filteredMedicines.length === 0 ? (
          <div className={styles.medicineMessage}>검색 결과가 없습니다. 제품명이나 성분명을 확인해 주세요.</div>
        ) : (
          <>
            <div className={styles.medicineResults}>
              {visibleMedicines.map((medicine) => (
                <article className={styles.medicineResult} key={medicine.productCode}>
                  <div className={styles.medicineResultMain}>
                    <h3><Link href={`/medications/${medicine.productCode}`}>{medicine.productName}</Link></h3>
                    <p>{medicine.ingredientName}</p>
                    <span className={styles.medicineCodes}>제품 코드 {medicine.productCode} <i /> 성분 코드 {medicine.ingredientCode}</span>
                    {medicine.note && <p className={styles.medicineNote}>{medicine.note}</p>}
                  </div>
                  <div className={styles.durationInfo}>
                    <span>최대 투여기간</span>
                    <strong>{medicine.maxDurationDays}<small>일</small></strong>
                    <time>공고 {medicine.noticeDate}</time>
                  </div>
                </article>
              ))}
            </div>
            {!query.trim() && filteredMedicines.length > visibleMedicines.length && (
              <p className={styles.resultLimitNote}>검색어를 입력하면 해당 약물만 볼 수 있습니다. 전체 {filteredMedicines.length.toLocaleString("ko-KR")}개</p>
            )}
          </>
        )}

        <p className={styles.medicineSource}>자료: 한국의약품안전관리원 투여기간주의약물 · 파일 기준일 {sourceDate || "2026-07-21"}</p>
        <p className={styles.medicineDisclaimer}>자료 검색용 정보입니다. 개인의 복용 지침은 처방전과 의료진·약사의 안내를 확인하세요.</p>
      </section>
      <aside className={styles.medicineOverview} aria-label="약물 자료 안내">
        <div className={styles.overviewIntro}><span className={styles.overviewIcon}><Icon name="pill" size={18} /></span><div><strong>자료 한눈에 보기</strong><span>공공데이터 기반 검색</span></div></div>
        <div className={styles.overviewMetric}><strong>{summary?.count?.toLocaleString("ko-KR") ?? "—"}</strong><span>등록 제품</span></div>
        <div className={styles.overviewMetric}><strong>{summary?.ingredientCount?.toLocaleString("ko-KR") ?? "—"}</strong><span>성분 코드</span></div>
        <div className={styles.durationBands}>
          <h2>투여기간 분포</h2>
          {Object.entries(summary?.durationBands ?? {}).map(([label, count]) => <div className={styles.bandRow} key={label}><span>{label}</span><strong>{count.toLocaleString("ko-KR")}</strong></div>)}
        </div>
        <p>제품을 선택하면 성분과 공고 정보를 자세히 볼 수 있어요.</p>
      </aside>
      </div>
    </>
  );
}
