import { Analytics } from "@vercel/analytics/react";

const personalWebsite = "https://yazanalqahtani.vercel.app/";

export default function App() {
  return (
    <>
      <main className="relocation-page" lang="ar" dir="rtl">
        <section className="relocation-card" aria-labelledby="relocation-title">
          <h1 id="relocation-title">
            <span>مرحبًا بك، لقد تم نقل</span>
            <span>صفحة مشروع <bdi dir="ltr">DSS</bdi> إلى</span>
            <span>موقعي الشخصي</span>
          </h1>
          <p className="relocation-description">
            يسعدني استقبال زيارتك في موقعي الشخصي الجديد، حيث تجد نبذة عني وأعمالي وطرق التواصل معي.
          </p>
          <a className="relocation-button" href={personalWebsite}>
            زر موقعي الشخصي
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 17 7 7M7 17V7h10" />
            </svg>
          </a>
        </section>
      </main>
      <Analytics />
    </>
  );
}
