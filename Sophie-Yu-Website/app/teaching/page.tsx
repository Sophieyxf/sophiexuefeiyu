import type { Metadata } from "next";

export const metadata: Metadata = { title: "Teaching" };

const teaching = [
  { term: "Spring 2026", institution: "Hong Kong Polytechnic University", role: "Instructor", evaluation: "teaching evaluation: 4.7/5", courses: "MM4431 Strategic Management · BBA" },
  { term: "Spring 2026", institution: "University of Southern Denmark", role: "Co-instructor", courses: "International Market Analytics · MSc International Business and Management" },
  { term: "2025–2026", institution: "Technological and Higher Education Institute of Hong Kong", role: "Tutor & Instructor", courses: "Organisational & Human Resources Management · Global Business Environment · ESG & Business Sustainability · MBA" },
  { term: "2022–2025", institution: "University of Hong Kong", role: "TA & Tutor", courses: "Competitive Strategy · Capstone Project · China Business Environment · Entrepreneurial Incubation Lab · MBA and Master of Global Management" },
];

export default function TeachingPage() {
  return (
    <main className="page-shell inner-page teaching-page">
      <section className="page-intro">
        <p className="section-label">In the classroom</p>
        <h1>Teaching</h1>
        <p className="teaching-interests"><strong>Teaching interests:</strong> Strategic Management, International Business/Management, Quantitative Methods, Strategic Leadership etc.</p>
      </section>

      <section className="content-section two-column-section">
        <div><p className="section-label">Approach</p></div>
        <div className="prose">
          <h2>Connecting concepts with practice.</h2>
          <p>My teaching invites students to examine complex business problems from multiple perspectives, build evidence-based arguments, and communicate their decisions clearly.</p>
          <p>I use cases, discussion, and applied projects to create an active learning environment for undergraduate, MBA, and master’s students.</p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-title-row"><p className="section-label">Selected experience</p><h2>Courses & institutions</h2></div>
        <div className="teaching-list">
          {teaching.map((item) => (
            <article key={`${item.term}-${item.institution}`}>
              <time>{item.term}</time>
              <div>
                <h3>{item.institution}</h3>
                <p className="teaching-role"><strong>{item.role}</strong>{item.evaluation ? <span>{`(${item.evaluation})`}</span> : null}</p>
                <p>{item.courses}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
