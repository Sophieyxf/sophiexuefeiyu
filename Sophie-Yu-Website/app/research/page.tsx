import type { Metadata } from "next";
import { publications, reviewPapers, workingPapers } from "../site-data";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <main className="page-shell inner-page research-page">
      <section className="page-intro">
        <p className="section-label">Scholarship</p>
        <h1>Research</h1>
        <p className="research-interests"><strong>Research interests:</strong> Strategic management, International business, Strategic leadership, Social activism and AI.</p>
      </section>

      <section className="content-section">
        <div className="research-section-header"><p className="section-label">Current pipeline</p><h2>Papers invited for revision or under review</h2></div>
        <div className="review-grid">
          {reviewPapers.map((paper, index) => (
            <article className="research-card" key={`${paper.status}-${paper.title}`}>
              <figure>
                <img src={paper.image} alt={paper.alt} width="1600" height="1067" />
                <figcaption>Photo by <a href={paper.creditUrl} target="_blank" rel="noreferrer">{paper.credit}</a> on Unsplash</figcaption>
              </figure>
              <div className="research-card-copy">
                <span>0{index + 1}</span>
                <p className="paper-status">{paper.status}</p>
                <h3>{paper.title}</h3>
                <p>{paper.authors}</p>
                {paper.note ? <p className="paper-note">{paper.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="research-section-header"><p className="section-label">Selected scholarship</p><h2>Publications</h2></div>
        <div className="publication-list">
          {publications.map((item) => (
            <article className="publication-item" key={item.title}>
              <span className="publication-year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.authors}</p>
                <p className="venue">{item.venue}</p>
                {item.link ? <a className="publication-pdf-link" href={item.link} target="_blank" rel="noreferrer">Link ↗</a> : null}
                {item.pdf ? <a className="publication-pdf-link" href={item.pdf} target="_blank" rel="noreferrer">PDF ↗</a> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="research-section-header"><p className="section-label">In development</p><h2>Working papers</h2></div>
        <div className="paper-list">
          {workingPapers.map((paper, index) => (
            <article className="research-card" key={paper.title}>
              <figure>
                <img src={paper.image} alt={paper.alt} width="1600" height="1067" />
                <figcaption>Photo by <a href={paper.creditUrl} target="_blank" rel="noreferrer">{paper.credit}</a> on Unsplash</figcaption>
              </figure>
              <div className="research-card-copy"><span>0{index + 1}</span><h3>{paper.title}</h3><p>{paper.coauthors}</p></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
