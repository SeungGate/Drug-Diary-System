import "./globals.css";
import SiteHeader from "@/components/dds/SiteHeader";
import { MedicationRecordProvider } from "@/components/dds/MedicationRecordProvider";

export const metadata = {
  title: { default: "DDS · 복용 다이어리", template: "%s · DDS" },
  description: "나의 복용 기록과 약물 정보를 차분하게 관리하는 개인 다이어리",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <MedicationRecordProvider>
          <SiteHeader />
          {children}
        </MedicationRecordProvider>
      </body>
    </html>
  );
}
