import type { Metadata } from "next";

export const metadata: Metadata = { title: "Hobbies" };

export default function HobbiesPage() {
  return (
    <main className="page-shell inner-page hobbies-page">
      <section className="page-intro">
        <p className="section-label">Beyond academia</p>
        <h1>Hobbies</h1>
        <p className="hobbies-lead">Curiosity does not stop at the office. I enjoy making space for new places, fresh perspectives, and time outdoors.</p>
      </section>

      <section className="hobby-feature">
        <div className="hobby-gallery" aria-label="Travel photographs by Sophie Yu">
          <figure className="hobby-gallery-primary">
            <img src="/hobbies.jpg" alt="Sophie Yu spending time by the water" width="1536" height="2304" />
            <figcaption>By the water</figcaption>
          </figure>
          <figure>
            <img src="/hobby-new-york.jpg" alt="New York skyline seen across the water" width="1600" height="1066" />
            <figcaption>New York</figcaption>
          </figure>
          <figure>
            <img src="/hobby-peru-coast.jpg" alt="Peruvian coastline at sunset" width="1600" height="1066" />
            <figcaption>Peru</figcaption>
          </figure>
          <figure className="hobby-gallery-wide">
            <img src="/hobby-peru-highlands.jpg" alt="Mountain and lake landscape beneath a blue sky" width="1600" height="1066" />
            <figcaption>Highlands</figcaption>
          </figure>
        </div>
        <div className="hobby-copy">
          <h2>Travel &amp; Photograph</h2>
          <p className="hobby-tagline">Finding perspective in new places.</p>
          <p>Outside academia, I enjoy traveling, photography, and exploring new cities. Time away from my desk helps me notice details, recharge, and return to my work with a broader view.</p>
          <p>I especially appreciate quiet moments by the water and the chance to document places through photographs.</p>
        </div>
      </section>

      <section className="tennis-feature">
        <div className="tennis-copy">
          <p className="section-label">On the court</p>
          <h2>Tennis</h2>
          <p className="hobby-tagline">Focus, movement, and a change of pace.</p>
          <p>I enjoy tennis with friends every week for the balance of concentration, movement, and strategy it brings. Time on the court offers a refreshing rhythm away from academic work.</p>
        </div>
        <figure className="tennis-photo">
          <img src="/hobby-tennis.jpg" alt="A tennis racket and ball resting on a green court" width="1318" height="1600" />
          <figcaption>Photo by <a href="https://unsplash.com/photos/OH5g9IgcMWs" target="_blank" rel="noreferrer">Guilherme Maggieri</a> on Unsplash</figcaption>
        </figure>
      </section>
    </main>
  );
}
