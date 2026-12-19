import Link from "next/link";
import { notFound } from "next/navigation";
import medicines from "@/data/medication-duration-warnings.json";
import styles from "@/app/page.module.css";

export async function generateMetadata({ params }) {
  const { productCode } = await params;
  const medicine = medicines.find((item) => item.productCode === productCode);
  return { title: medicine ? medicine.productName : "약물 정보" };
}

export default async function MedicineDetailPage({ params }) {
  const { productCode } = await params;
  const medicine = medicines.find((item) => item.productCode === productCode);
  if (!medicine) notFound();

  return (
    <main className={styles.mainArea}><div className={styles.content}>
      <Link className={styles.backLink} href="/medications">← 약물 검색으로 돌아가기</Link>
      <section className={styles.medicineDetail}>
        <span className={styles.eyebrow}>투여기간 주의 약물 · {medicine.reimbursementType}</span>
        <h1>{medicine.productName}</h1>
        <p className={styles.detailIngredient}>{medicine.ingredientName}</p>
        <div className={styles.detailDuration}><span>자료에 기재된 최대 투여기간</span><strong>{medicine.maxDurationDays}<small>일</small></strong></div>
        <dl className={styles.detailFacts}>
          <div><dt>제품 코드</dt><dd>{medicine.productCode}</dd></div>
          <div><dt>성분 코드</dt><dd>{medicine.ingredientCode}</dd></div>
          <div><dt>공고일</dt><dd>{medicine.noticeDate}</dd></div>
          <div><dt>공고 번호</dt><dd>{medicine.noticeNumber}</dd></div>
          {medicine.note && <div><dt>참고사항</dt><dd>{medicine.note}</dd></div>}
        </dl>
        <p className={styles.detailDisclaimer}>이 정보는 한국의약품안전관리원 자료를 검색하기 위한 참고 정보입니다. 복용 기간과 방법은 개인 처방과 다를 수 있으니 처방전 및 의료진·약사의 안내를 확인하세요.</p>
      </section>
    </div></main>
  );
}
