import type { Metadata } from "next";

export const metadata: Metadata = { title: "CV" };

export default function CvPage() {
  return (
    <main className="page-shell inner-page cv-page-only">
      <section className="pdf-frame-wrap" aria-label="Curriculum vitae preview">
        <iframe src="/Sophie-Xuefei-Yu-CV.pdf#view=FitH" title="Xuefei Sophie Yu curriculum vitae" />
      </section>
    </main>
  );
}
