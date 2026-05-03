import { useEffect, useState } from "react";

export default function App() {
  const [active, setActive] = useState("about");
  const [repos, setRepos] = useState([]);
  const [collapsed, setCollapsed] = useState(false);

  const githubUsername = "dareenfawazz";

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    fetch(`https://api.github.com/users/${githubUsername}/repos`)
      .then((r) => r.json())
      .then((d) => setRepos(Array.isArray(d) ? d.slice(0, 6) : []))
      .catch(() => {});
  }, []);

  const scroll = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ ...styles.page, paddingLeft: collapsed ? "90px" : "240px" }}>

      {/* ELITE SIDEBAR (NO NAME) */}
      <nav style={{ ...styles.sidebar, width: collapsed ? "70px" : "220px" }}>

        <button
          onClick={() => setCollapsed(!collapsed)}
          style={styles.collapseBtn}
        >
          ☰
        </button>

        <div style={styles.sideLinks}>
          {["about","education","experience","projects","github","contact"].map((i) => (
            <button
              key={i}
              onClick={() => scroll(i)}
              style={{
                ...styles.sideBtn,
                justifyContent: collapsed ? "center" : "flex-start",
                color: active === i ? "#111" : "#777",
                borderLeft: active === i ? "3px solid #111" : "3px solid transparent",
              }}
            >
              {collapsed ? i.charAt(0).toUpperCase() : i.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <header style={styles.hero}>
        <div style={styles.heroCard}>
          <h1 style={styles.h1}>Dareen Fawwaz</h1>

          <p style={styles.role}>Computer Science Graduate</p>

          <p style={styles.meta}>
            Abu Dhabi, UAE • Available for internships & junior roles
          </p>

          <div style={styles.heroButtons}>
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              style={styles.primaryBtn}
            >
              View GitHub
            </a>
            <button onClick={() => scroll("contact")} style={styles.secondaryBtn}>
              Contact Me
            </button>
          </div>
        </div>
      </header>

      {/* PROFILE */}
      <section id="about" style={styles.section}>
        <h2 style={styles.h2}>Profile</h2>

        <p style={styles.p}>
          Motivated Computer Science graduate with a strong academic foundation and hands-on experience in Python, machine learning, and software development. Experienced in data preprocessing, model building, and developing scalable applications and APIs. Strong problem-solver with solid understanding of algorithms and system design, seeking opportunities in AI-driven and data-intensive systems.
        </p>
      </section>

      {/* EDUCATION */}
      <section id="education" style={styles.section}>
        <h2 style={styles.h2}>Education</h2>

        <div style={styles.card}>
          <h3>BSc Computer Science</h3>
          <p>University of Jordan — Amman</p>
          <p style={styles.muted}>GPA: 3.36 | Graduation: 01/2026</p>
        </div>

        <div style={styles.card}>
          <h3>High School Diploma</h3>
          <p>Al Manhal International Private School — Abu Dhabi</p>
          <p style={styles.muted}>99.37% | 07/2022</p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={styles.section}>
        <h2 style={styles.h2}>Experience</h2>

        <div style={styles.card}>
          <h3>Data & AI Intern — Estarta</h3>
          <p style={styles.muted}>Amman, Jordan • 10/2025 – 02/2026</p>

          <ul style={styles.list}>
            <li>Developed NLP-based system to detect fake job postings using Python & ML pipelines</li>
            <li>Built regression models for employee exit and bonus prediction using structured HR data</li>
            <li>Designed SQL-based analytics systems for reporting and business insights</li>
            <li>Performed data cleaning, preprocessing, and feature engineering for ML workflows</li>
            <li>Assisted in evaluation and deployment of machine learning models in enterprise environment</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <h2 style={styles.h2}>Selected Projects</h2>

        <div style={styles.grid}>

          <div style={styles.cardHover}>
            <h3>EduPortal</h3>
            <p>
              Full-stack school management system for student records, attendance tracking, and academic reporting dashboards.
            </p>
            <p style={styles.muted}>React • Node.js • PostgreSQL</p>
          </div>

          <div style={styles.cardHover}>
            <h3>OptiCampus</h3>
            <p>
              Campus booking and management system designed to automate scheduling and administrative operations.
            </p>
            <p style={styles.muted}>PHP • MySQL • APIs</p>
          </div>

          <div style={styles.cardHover}>
            <h3>Stroke Prediction AI</h3>
            <p>
              Machine learning model for healthcare risk prediction using classification, feature engineering, and evaluation metrics.
            </p>
            <p style={styles.muted}>Python • Scikit-learn • Pandas</p>
          </div>

        </div>
      </section>

      {/* GITHUB */}
      <section id="github" style={styles.section}>
        <h2 style={styles.h2}>GitHub Activity</h2>

        <div style={styles.grid}>
          {repos.map((r) => (
            <a key={r.id} href={r.html_url} target="_blank" style={styles.repo}>
              <h3>{r.name}</h3>
              <p style={styles.muted}>{r.description || "No description"}</p>
            </a>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={styles.section}>
        <h2 style={styles.h2}>Contact</h2>

        <div style={styles.card}>
          <p>Email: dareennfawazz@gmail.com</p>
          <p>Phone: 00962796597356</p>
          <p>Location: Abu Dhabi, UAE</p>
        </div>
      </section>

      <footer style={styles.footer}>
        © 2026 Dareen Fawwaz — Built with React
      </footer>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    fontFamily: "Inter, system-ui, sans-serif",
    background: "#f7f8fc",
    color: "#111",
    transition: "0.3s",
  },

  sidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    height: "100vh",
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(16px)",
    borderRight: "1px solid #eee",
    display: "flex",
    flexDirection: "column",
    padding: "18px 12px",
    transition: "0.3s",
  },

  collapseBtn: {
    background: "transparent",
    border: "1px solid #eee",
    borderRadius: "8px",
    padding: "6px",
    cursor: "pointer",
    marginBottom: "20px",
  },

  sideLinks: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  sideBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "11px",
    letterSpacing: "1px",
    padding: "10px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
  },

  hero: {
    padding: "120px 20px",
    display: "flex",
    justifyContent: "center",
  },

  heroCard: {
    textAlign: "center",
    maxWidth: "720px",
  },

  h1: {
    fontSize: "46px",
    marginBottom: "10px",
  },

  role: {
    fontSize: "16px",
    color: "#444",
  },

  meta: {
    fontSize: "13px",
    color: "#777",
    marginTop: "8px",
  },

  heroButtons: {
    marginTop: "18px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },

  primaryBtn: {
    padding: "10px 16px",
    background: "#111",
    color: "#fff",
    borderRadius: "10px",
    textDecoration: "none",
  },

  secondaryBtn: {
    padding: "10px 16px",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "10px",
    cursor: "pointer",
  },

  section: {
    maxWidth: "900px",
    margin: "auto",
    padding: "70px 20px",
  },

  h2: {
    fontSize: "18px",
    marginBottom: "14px",
  },

  p: {
    lineHeight: 1.7,
    color: "#555",
  },

  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #eee",
    marginBottom: "12px",
  },

  cardHover: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #eee",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "14px",
  },

  repo: {
    background: "#fff",
    padding: "14px",
    borderRadius: "12px",
    textDecoration: "none",
    color: "inherit",
    border: "1px solid #eee",
  },

  muted: {
    fontSize: "13px",
    color: "#777",
  },

  list: {
    marginTop: "10px",
    color: "#555",
    lineHeight: 1.6,
  },

  footer: {
    textAlign: "center",
    padding: "40px",
    color: "#888",
    fontSize: "13px",
  },
};