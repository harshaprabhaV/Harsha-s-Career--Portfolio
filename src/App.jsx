
import React, { useEffect } from "react";
import "./App.css";
import harshaFull from "../Harsha1.jpeg";
import harshaPortrait from "../Harsha2.jpeg";

const profile = {
  name: "Harsha Prabha V S",
  email: "harshaprabha09092004@gmail.com",
  phone: "09344281602",
  linkedin: "https://www.linkedin.com/in/harsha-prabha-vs-0144622a1/",
  github: "https://github.com/harshaprabhaV",
};

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Research", "research"],
  ["Certificates", "certificates"],
  ["Contact", "contact"],
];

// SKILLS

const skills = [
  {
    title: "Programming Languages",
    icon: "⌘",
    color: "lavender",
    items: ["Python", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    icon: "◈",
    color: "rose",
    items: [
      "Artificial Neural Networks (ANN)",
      "Recurrent Neural Networks (RNN)",
      "Long Short-Term Memory (LSTM)",
      "Transformers",
      "BERT",
      "Classification",
      "Regression",
      "Clustering",
    ],
  },
  {
    title: "NLP & Generative AI",
    icon: "✳",
    color: "blue",
    items: [
      "Natural Language Processing (NLP)",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Text Classification",
      "Semantic Caching",
      "Embeddings",
    ],
  },
  {
    title: "Libraries & Frameworks",
    icon: "⌬",
    color: "gold",
    items: [
      "PyTorch",
      "LangChain",
      "LangGraph",
      "ChromaDB",
      "FAISS",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Flask",
      "FastAPI",
      "Streamlit",
    ],
  },
  {
    title: "Web Development",
    icon: "⟡",
    color: "mint",
    items: ["HTML", "CSS", "React.js"],
  },
];

// PROJECTS WITH 4 FEATURE POINTS EACH

const projects = [
  {
    number: "01",
    title: "AI Healthcare Platform",
    category: "Healthcare AI",
    description:
      "A healthcare platform that applies machine learning and information retrieval to healthcare-related problems.",
    highlights: [
      "Disease prediction using machine learning",
      "Heart disease risk assessment",
      "Medical information retrieval using TF-IDF",
      "Cosine similarity-based result matching",
    ],
    technologies: ["Python", "Machine Learning", "NLP"],
    color: "lavender",
    symbol: "✚",
  },
  {
    number: "02",
    title: "AI Career Assistant",
    category: "Career Intelligence",
    description:
      "An AI-powered career guidance platform designed to support resume evaluation and job preparation.",
    highlights: [
      "Resume parsing and ATS score evaluation",
      "Job matching and recommendations",
      "Skill-gap analysis and career suggestions",
      "Mock interview preparation and feedback",
    ],
    technologies: ["Python", "Streamlit", "FastAPI"],
    color: "rose",
    symbol: "◎",
  },
  {
    number: "03",
    title: "Disaster Classification Using Mamba",
    category: "Research & Deep Learning",
    description:
      "A hierarchical text classification system that categorizes emergency messages into relevant disaster-response categories.",
    highlights: [
      "Mamba State Space Model architecture",
      "Hierarchical emergency text classification",
      "Disaster-related message categorization",
      "Support for emergency response information",
    ],
    technologies: ["PyTorch", "Mamba", "NLP"],
    color: "gold",
    symbol: "⌁",
  },
  {
    number: "04",
    title: "Premium Restaurant & Recipe Management",
    category: "Full Stack Development",
    description:
      "A restaurant management platform with food ordering, table reservations and recipe exploration.",
    highlights: [
      "Interactive restaurant and food interfaces",
      "Food ordering functionality",
      "Table reservation management",
      "Responsive frontend and backend integration",
    ],
    technologies: ["React.js", "Flask", "SQL"],
    color: "mint",
    symbol: "✳",
  },
  {
    number: "05",
    title: "MCP Sentinel",
    category: "AI Security",
    description:
      "An intelligent MCP server security scanner that analyzes tool descriptions, input schemas and manifests to identify potentially unsafe behavior.",
    highlights: [
      "MCP tool and manifest inspection",
      "Input schema and description analysis",
      "BERT-BiGRU-Attention threat classification",
      "Rule-based suspicious behavior detection",
    ],
    technologies: ["PyTorch", "BERT", "FastAPI", "Streamlit"],
    color: "blue",
    symbol: "⌖",
  },
  {
    number: "06",
    title: "NexaCore ERP",
    category: "Enterprise AI",
    description:
      "An AI-powered ERP prototype bringing enterprise operations and analytics into a unified platform.",
    highlights: [
      "Sales and inventory management",
      "Procurement and finance analytics",
      "HR information management",
      "Machine learning-based business predictions",
    ],
    technologies: ["Python", "Scikit-learn", "FastAPI", "Streamlit"],
    color: "rose",
    symbol: "▦",
  },
  {
    number: "07",
    title: "ChangeRadar AI",
    category: "Document Intelligence",
    description:
      "An intelligent document comparison system designed to identify changes in policies and structured documents.",
    highlights: [
      "Document text extraction and comparison",
      "Semantic similarity analysis",
      "Clause classification using Legal-BERT",
      "Identification of changed document content",
    ],
    technologies: ["Python", "FastAPI", "SQLite", "Legal-BERT"],
    color: "gold",
    symbol: "⌁",
  },
  {
    number: "08",
    title: "ClientIQ",
    category: "Customer Intelligence",
    description:
      "An AI-powered CRM concept focused on customer intelligence and business decision support.",
    highlights: [
      "Customer churn prediction",
      "Lead conversion analysis",
      "Customer lifetime value estimation",
      "Revenue and customer insights",
    ],
    technologies: ["Python", "PyTorch", "Scikit-learn", "FastAPI"],
    color: "lavender",
    symbol: "◉",
  },
  {
    number: "09",
    title: "AI Research Paper Generator",
    category: "Research Intelligence",
    description:
      "An AI-powered research assistance tool that uses scientific research data to support research paper drafting.",
    highlights: [
      "Scientific research data processing",
      "Research content analysis",
      "AI-assisted text generation",
      "Support for structured research drafts",
    ],
    technologies: ["Python", "PyTorch", "Hugging Face Transformers"],
    color: "blue",
    symbol: "✧",
  },
  {
    number: "10",
    title: "AI Cybersecurity Intelligence System",
    category: "AI-Powered Cybersecurity",
    description:
      "An integrated cybersecurity platform combining machine learning-based threat detection, LLM-powered investigation and historical attack-pattern retrieval.",
    highlights: [
      "Detect brute-force attacks, suspicious logins and unusual login behavior",
      "Identify credential stuffing and suspicious login locations",
      "Use LLMs to analyze threats, examine evidence and generate investigation reports",
      "Store incident findings and retrieve similar historical attack patterns",
    ],
    technologies: [
      "PyTorch",
      "LSTM",
      "Random Forest",
      "LLM",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "Streamlit",
    ],
    color: "blue",
    symbol: "⌖",
  },
];

// EXPERIENCE

const experience = [
  {
    company: "IndiWebPros",
    role: "AI/ML Intern",
    period: "Jun 2026 – Aug 2026",
    description:
      "Worked on machine learning projects, model development, data analysis and visualization using Python and data science libraries. Gained hands-on experience in deep learning, GitHub and model deployment.",
    link: "https://drive.google.com/file/d/1vCcQ3XQpgRGSkKDIKG68AE1hzBJChRFh/view?usp=drive_link",
    color: "lavender",
  },
  {
    company: "HugeIT Solutions",
    role: "Full Stack Developer Intern",
    period: "May 2025 – Jun 2025",
    description:
      "Developed responsive web interfaces using HTML and CSS, with Flask for backend development. Integrated APIs, debugged application issues and implemented features to improve functionality.",
    link: "https://drive.google.com/file/d/1JWxNaevVHnL3ZokmiMjrWfFZrEcVUjc6/view?usp=drive_link",
    color: "rose",
  },
  {
    company: "Zaigo Infotech",
    role: "Frontend Developer Intern",
    period: "Dec 2024 – Jan 2025",
    description:
      "Built interactive web components using React.js, JavaScript, HTML and CSS. Improved frontend performance and cross-browser compatibility while resolving technical issues.",
    link: "https://drive.google.com/file/d/178johsiVTLLiAlcmzJ9SBZB81ypdQvOt/view?usp=drive_link",
    color: "blue",
  },
];

// RESEARCH

const publications = [
  {
    title:
      "Improving Disaster Response Through Hierarchical Classification of Emergency Text Data",
    conference: "IEEE ICCCES 2026",
    description:
      "Research on a Mamba-based disaster message classification system that categorizes emergency requests such as ambulance, fire, food, medical aid, boats and rescue support.",
    link: "https://drive.google.com/file/d/1KUeWrcBuIthxapjOZTAZysOTXfvm4kbW/view?usp=drive_link",
    color: "lavender",
  },
  {
    title:
      "Comparative Study of Transformer Encoder and Mamba State Space Model for Efficient Text Classification",
    conference: "IEEE ICETEA 2026",
    description:
      "Research comparing Transformer Encoder and Mamba State Space Model approaches for efficient text classification.",
    link: "https://drive.google.com/file/d/1QPS8BBnb3wBCdUBPdWu9sCx67PkXon6S/view?usp=drive_link",
    color: "rose",
  },
];

// CERTIFICATIONS

const certificates = [
  {
    title: "AWS Artificial Intelligence Practitioner",
    issuer: "AWS",
    link: "https://drive.google.com/file/d/10ff8h9sJraMjO2igMtwcNJ61MS63OVaA/view?usp=sharing",
  },
  {
    title: "Python for Data Science",
    issuer: "NPTEL",
    link: "https://drive.google.com/file/d/1BgxF7i51zm33azez8xIMt6PoFHk9FcL0/view?usp=drive_link",
  },
  {
    title: "Demystifying Networking & Data Mining for Decision Making",
    issuer: "NPTEL",
    link: "https://drive.google.com/file/d/1BgxF7i51zm33azez8xIMt6PoFHk9FcL0/view?usp=drive_link",
  },
  {
    title: "5G Communication",
    issuer: "DADB",
    link: "https://drive.google.com/file/d/1Hnl5r7AeKOb9JV3HNaaWn1BeN4dCjXGw/view?usp=drive_link",
  },
];

// REUSABLE COMPONENTS

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function tilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;

  card.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
  card.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
}

function resetTilt(event) {
  const card = event.currentTarget;
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
  card.style.setProperty("--mx", "50%");
  card.style.setProperty("--my", "50%");
}

// MAIN APP

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVBAR */}

      <header className="navbar">
        <a className="brand" href="#home">
          H<span>.</span>
        </a>

        <nav className="nav-links">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Let's talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO */}

        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <i /> OPEN TO OPPORTUNITIES <span>·</span> AI / ML
            </div>

            <p className="hero-kicker">Hello, I'm Harsha</p>

            <h1>
              Harsha Prabha
              <br />
              <span>V S.</span>
            </h1>

            <h2>
              Building intelligent ideas
              <br />
              <em>into real-world impact.</em>
            </h2>

            <p className="hero-description">
              AI/ML enthusiast and Information Technology graduate exploring
              machine learning, deep learning, NLP and practical software
              applications.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>

              <a className="button button-ghost" href="#contact">
                Let's connect
              </a>
            </div>

            <div className="social-row">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={`mailto:${profile.email}`}>Email ↗</a>
            </div>
          </div>

          {/* 3D PROFILE */}

          <div className="hero-stage">
            <div className="stage-grid" />
            <div className="stage-ring ring-a" />
            <div className="stage-ring ring-b" />

            <div className="stage-orbit">
              <span>PYTHON</span>
              <span>PYTORCH</span>
              <span>NLP</span>
            </div>

            <div
              className="portrait-frame tilt-card"
              onMouseMove={tilt}
              onMouseLeave={resetTilt}
            >
              <div className="portrait-glow" />
              <img src={harshaFull} alt="Harsha Prabha" />

              <div className="portrait-caption">
                <span>THE PERSON BEHIND THE CODE</span>
                <strong>Curious by nature.</strong>
              </div>
            </div>

            <div className="float-chip chip-ai">
              ✳ <span>Artificial Intelligence</span>
            </div>

            <div className="float-chip chip-ml">
              ◈ <span>Machine Learning</span>
            </div>

            <div className="float-chip chip-code">
              &lt;/&gt; <span>Builder mindset</span>
            </div>

            <div className="stage-index">
              01 <span>—</span> 10
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* TICKER */}

        <div className="ticker">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i}>
                ARTIFICIAL INTELLIGENCE <b>✳</b> MACHINE LEARNING <b>✳</b>
                DEEP LEARNING <b>✳</b> NLP & GEN AI <b>✳</b>
                BUILDING WHAT'S NEXT <b>✳</b>
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}

        <section className="section-wrap about-section" id="about">
          <SectionHeading
            eyebrow="01 / A LITTLE ABOUT ME"
            title={
              <>
                Curious mind.
                <br />
                <em>Builder's heart.</em>
              </>
            }
            description="A little about who I am, what I explore, and what keeps me creating."
          />

          <div className="about-layout">
            <div className="about-photo-wrap reveal">
              <div
                className="about-photo tilt-card"
                onMouseMove={tilt}
                onMouseLeave={resetTilt}
              >
                <img src={harshaPortrait} alt="Harsha at a cafe" />
              </div>

              <span className="photo-stamp">HELLO THERE ✳</span>
            </div>

            <div className="about-copy reveal">
              <p className="large-copy">
                I turn curiosity into <em>experiments</em>, and experiments
                into useful technology.
              </p>

              <p>
                I'm an Information Technology graduate from St. Joseph's
                College of Engineering, passionate about building intelligent
                applications that solve real-world problems.
              </p>

              <p>
                My interests span machine learning, deep learning, NLP and
                full-stack development. I enjoy exploring new technologies
                and turning ideas into working prototypes.
              </p>

              <a
                className="text-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect with me <span>↗</span>
              </a>

              <div className="stats-grid">
                {[
                  ["8.45", "CGPA"],
                  ["10", "PROJECTS"],
                  ["03", "INTERNSHIPS"],
                  ["02", "RESEARCH PAPERS"],
                ].map(([n, l]) => (
                  <div className="stat-card" key={l}>
                    <strong>{n}</strong>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS - HORIZONTAL SCROLL */}

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading
            eyebrow="02 / MY TOOLKIT"
            title={
              <>
                Skills that power
                <br />
                <em>the ideas.</em>
              </>
            }
            description="Explore my technical skills. Scroll horizontally to discover each category."
          />

          <div className="skills-scroll-wrapper">
            <div className="scroll-hint">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-arrows">← →</span>
            </div>

            <div className="skills-grid">
              {skills.map((skill, i) => (
                <article
                  className={`skill-card tilt-card accent-${skill.color} reveal`}
                  key={skill.title}
                  onMouseMove={tilt}
                  onMouseLeave={resetTilt}
                >
                  <div className="skill-card-top">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="card-index">0{i + 1}</span>
                  </div>

                  <h3>{skill.title}</h3>

                  <div className="skill-tags">
                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="skill-card-bottom">
                    <span>SKILL SET / 0{i + 1}</span>
                    <span>✳</span>
                  </div>

                  <div className="card-shine" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title={
              <>
                Ideas made
                <br />
                <em>tangible.</em>
              </>
            }
            description="A collection of projects exploring AI, machine learning, security, research and full-stack development."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card tilt-card accent-${project.color} reveal`}
                key={project.number}
                onMouseMove={tilt}
                onMouseLeave={resetTilt}
              >
                <div className="project-card-head">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-symbol">{project.symbol}</div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((point, index) => (
                    <li key={index}>
                      <span className="highlight-dot">✳</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-bottom">
                  <span>PROJECT / {project.number}</span>
                  <span>✳</span>
                </div>

                <div className="card-shine" />
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading
            eyebrow="04 / EXPERIENCE"
            title={
              <>
                Learning by
                <br />
                <em>doing.</em>
              </>
            }
            description="Internship experiences that shaped my development journey."
          />

          <div className="timeline">
            {experience.map((job, i) => (
              <article
                className={`experience-card reveal accent-${job.color}`}
                key={job.company}
              >
                <div className="timeline-marker">0{i + 1}</div>

                <div className="experience-period">{job.period}</div>

                <div className="experience-details">
                  <h3>{job.company}</h3>
                  <h4>{job.role}</h4>
                  <p>{job.description}</p>
                </div>

                <a
                  className="round-link"
                  href={job.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${job.company} internship certificate`}
                >
                  ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* RESEARCH */}

        <section className="section-wrap research-section" id="research">
          <SectionHeading
            eyebrow="05 / RESEARCH"
            title={
              <>
                Questions that
                <br />
                <em>move us forward.</em>
              </>
            }
            description="Research contributions in efficient text classification and disaster response."
          />

          <div className="research-grid">
            {publications.map((paper, i) => (
              <article
                className={`research-card tilt-card accent-${paper.color} reveal`}
                key={paper.conference}
                onMouseMove={tilt}
                onMouseLeave={resetTilt}
              >
                <div className="research-top">
                  <span>0{i + 1} / PUBLICATION</span>
                  <span>↗</span>
                </div>

                <div className="research-mark">“ ”</div>

                <span className="research-conference">
                  {paper.conference}
                </span>

                <h3>{paper.title}</h3>
                <p>{paper.description}</p>

                <a href={paper.link} target="_blank" rel="noreferrer">
                  Read research paper <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section
          className="section-wrap certificates-section"
          id="certificates"
        >
          <SectionHeading
            eyebrow="06 / CERTIFICATIONS"
            title={
              <>
                Always in
                <br />
                <em>progress.</em>
              </>
            }
            description="A few milestones from my continuous learning journey."
          />

          <div className="certificates-grid">
            {certificates.map((cert, i) => (
              <a
                className="certificate-card reveal"
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                key={cert.title}
              >
                <span className="certificate-number">0{i + 1}</span>
                <span className="certificate-star">✳</span>

                <div>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </div>

                <span className="certificate-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* EDUCATION */}

        <section className="section-wrap education-section" id="education">
          <SectionHeading
            eyebrow="07 / EDUCATION"
            title={
              <>
                The foundation
                <br />
                <em>beneath it all.</em>
              </>
            }
          />

          <div className="education-card reveal">
            <div className="education-orbit">✳</div>

            <div>
              <span className="education-period">2022 — 2026</span>
              <h3>St. Joseph's College of Engineering</h3>
              <p>B.Tech · Information Technology</p>
            </div>

            <div className="education-score">
              <span>CGPA</span>
              <strong>8.45</strong>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-orb orb-one" />
          <div className="contact-orb orb-two" />

          <div className="contact-content reveal">
            <span className="eyebrow">08 / YOUR NEXT COLLABORATOR?</span>

            <h2>
              Have an idea?
              <br />
              <em>Let's make it real.</em>
            </h2>

            <p>
              Have an opportunity, a project idea, or just want to connect?
              I'd love to hear from you.
            </p>

            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <span>↗</span>
            </a>

            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={`tel:${profile.phone}`}>Phone ↗</a>
            </div>
          </div>

          <div className="contact-watermark">
            LET'S
            <br />
            CREATE.
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a className="brand" href="#home">
          H<span>.</span>
        </a>

        <p>Designed & built with curiosity.</p>

        <p>© {new Date().getFullYear()} Harsha Prabha V S</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
