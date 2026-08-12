export default function Home() {
  return (
    <main>
      <div className="page-shell">
        <section className="masthead" aria-labelledby="page-title">
          <p className="section-label">Personal research website</p>
          <h1 id="page-title">Xuefei (Sophie) YU</h1>
        </section>

        <section className="profile-grid">
          <aside className="profile-column" aria-label="Profile">
            <img className="profile-photo" src="/profile.jpg" alt="Xuefei Sophie Yu" width="3448" height="5040" />
            <div className="profile-meta">
              <p>Xuefei (Sophie) Yu</p>
              <p>Postdoctoral Fellow</p>
              <p>Hong Kong Polytechnic University</p>
            </div>
            <div className="profile-links">
              <a href="mailto:sophie-xuefei.yu@polyu.edu.hk">Email</a>
              <a href="https://orcid.org/0000-0002-3399-4123" target="_blank" rel="noreferrer">ORCID ↗</a>
              <a href="/cv">Curriculum vitae →</a>
              <a href="https://www.linkedin.com/in/sophiexuefei-yuu" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </aside>

          <article className="bio">
            <p className="hello">Hello! Welcome to my personal website.</p>
            <p>
              I am a Postdoctoral Fellow at Hong Kong Polytechnic University and a part-time lecturer at the University of Southern Denmark. I received my Ph.D. in Management and Strategy from the University of Hong Kong in July 2025.
            </p>
            <p className="research-statement">
              We live in a world that is becoming more connected and more divided at the same time. I study how firms and their leaders navigate this tension, with particular attention to migration, geopolitical conflict, and social change.
            </p>
            <p>
              Situated at the intersection of strategy and international business, my research examines how broader social and political forces enter corporate decision-making and reshape firm strategy. I approach this question from both inside and outside the firm. From within, I study immigrant leaders and examine how their identities, formative experiences, and relationships with different countries influence corporate social responsibility and cross-border strategy. From outside, I investigate how geopolitical tensions, social movements, and institutional change alter the constraints, opportunities, and stakeholder expectations that firms face. By connecting these perspectives, my research shows that corporate strategy is shaped not only by markets and formal institutions, but also by the people who lead firms and the contested social environments in which they operate.
            </p>
            <p>
              This site brings together my research, teaching, and professional journey—as well as a little about life beyond academia.
            </p>
            <a className="text-link" href="/research">Explore my research →</a>
          </article>
        </section>

      </div>
    </main>
  );
}
