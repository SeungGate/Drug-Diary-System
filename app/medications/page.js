import MedicineSearchPage from "@/components/dds/MedicineSearchPage";
import styles from "@/app/page.module.css";

export const metadata = { title: "약물 검색" };

export default function MedicationsPage() {
  return <main className={styles.mainArea}><div className={styles.content}><MedicineSearchPage /></div></main>;
}
