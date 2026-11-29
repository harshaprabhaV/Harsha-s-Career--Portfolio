
import React from "react";
import "./App.css";

const profile = {
  name: "Harsha Prabha V S",
  email: "harshaprabha09092004@gmail.com",
  phone: "09344281602",
  linkedin: "https://www.linkedin.com/in/harsha-prabha-vs-0144622a1/",
  github: "https://github.com/harshaprabhaV",
};

const skills = [
  {
    title: "Programming",
    color: "purple",
    items: ["Python", "SQL", "JavaScript"],
  },
  {
    title: "AI & Machine Learning",
    color: "pink",
    items: [
      "ANN",
      "RNN",
      "LSTM",
      "Transformers",
      "BERT",
      "Classification",
      "Regression",
      "Clustering",
    ],
  },
  {
    title: "NLP & Generative AI",
    color: "blue",
    items: ["NLP", "LLMs", "RAG", "Text Classification"],
  },
  {
    title: "Libraries & Frameworks",
    color: "orange",
    items: [
      "PyTorch",
      "LangChain",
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
    color: "green",
    items: ["HTML", "CSS", "React.js"],
  },
];

const projects = [
  {
    number: "01",
    title: "AI Healthcare Platform",
    category: "Healthcare AI",
    description:
      "A healthcare platform for disease prediction and heart disease risk assessment using machine learning. Includes medical information retrieval using TF-IDF and cosine similarity.",
    technologies: ["Python", "Machine Learning", "NLP"],
    color: "purple",
  },
  {
    number: "02",
    title: "AI Career Assistant",
    category: "Career Intelligence",
    description:
      "A career guidance platform offering resume analysis, job recommendations, skill-gap identification, career roadmaps, and mock interview feedback.",
    technologies: ["Python", "Streamlit", "FastAPI"],
    color: "pink",
  },
  {
    number: "03",
    title: "Disaster Classification Using Mamba",
    category: "Research & Deep Learning",
    description:
      "A hierarchical text classification system that categorizes emergency messages into relevant disaster-response categories using the Mamba State Space Model.",
    technologies: ["PyTorch", "Mamba", "NLP"],
    color: "orange",
  },
  {
    number: "04",
    title: "Premium Restaurant & Recipe Management",
    category: "Full Stack Development",
    description:
      "A restaurant platform featuring food ordering, table reservations, and recipe exploration, with responsive frontend components and backend APIs.",
    technologies: ["React.js", "Flask", "SQL"],
    color: "green",
  },
  {
    number: "05",
    title: "MCP Sentinel",
    category: "AI Security",
    description:
      "An intelligent MCP server security scanner that analyzes tool descriptions, input schemas, and manifests to identify potentially unsafe behavior using BERT-BiGRU-Attention and rule-based detection.",
    technologies: ["PyTorch", "BERT", "FastAPI", "Streamlit"],
    color: "blue",
  },
  {
    number: "06",
    title: "NexaCore ERP",
    category: "Enterprise AI",
    description:
      "An AI-powered ERP prototype bringing sales, inventory, procurement, finance, and HR analytics into a unified dashboard with selected machine-learning predictions.",
    technologies: ["Python", "Scikit-learn", "FastAPI", "Streamlit"],
    color: "pink",
  },
  {
    number: "07",
    title: "ChangeRadar AI",
    category: "Document Intelligence",
    description:
      "A document comparison system that extracts text from uploaded files, calculates similarity, and highlights differences. Legal-BERT clause classification was trained separately for future integration.",
    technologies: ["Python", "FastAPI", "SQLite", "Legal-BERT"],
    color: "orange",
  },
  {
    number: "08",
    title: "ClientIQ",
    category: "Customer Intelligence",
    description:
      "An AI-powered CRM concept focused on customer intelligence, churn prediction, lead conversion, customer lifetime value, and revenue growth.",
    technologies: ["Python", "PyTorch", "Scikit-learn", "FastAPI"],
    color: "purple",
  },
  {
    number: "09",
  title: "AI Research Paper Generator",
  description:
    "An AI-powered tool that uses scientific research data to help generate research paper drafts.",
  technologies: ["Python", "PyTorch", "Hugging Face Transformers"],
}
];

const experience = [
  {
    company: "IndiWebPros",
    role: "AI/ML Intern",
    period: "Jun 2026 – Aug 2026",
    color: "purple",
    description:
      "Worked on machine learning projects, model development, data analysis, and visualization using Python and data science libraries. Gained hands-on experience in deep learning, GitHub, and model deployment.",
    link: "https://drive.google.com/file/d/1vCcQ3XQpgRGSkKDIKG68AE1hzBJChRFh/view?usp=drive_link",
  },
  {
    company: "HugeIT Solutions",
    role: "Full Stack Developer Intern",
    period: "May 2025 – Jun 2025",
    color: "pink",
    description:
      "Developed responsive web interfaces using HTML and CSS, with Flask for backend development. Integrated APIs, debugged application issues, and implemented features to improve functionality and user experience.",
    link: "https://drive.google.com/file/d/1JWxNaevVHnL3ZokmiMjrWfFZrEcVUjc6/view?usp=drive_link",
  },
  {
    company: "Zaigo Infotech",
    role: "Frontend Developer Intern",
    period: "Dec 2024 – Jan 2025",
    color: "blue",
    description:
      "Built interactive web components using React.js, JavaScript, HTML, and CSS. Improved frontend performance and cross-browser compatibility while resolving technical issues.",
    link: "https://drive.google.com/file/d/178johsiVTLLiAlcmzJ9SBZB81ypdQvOt/view?usp=drive_link",
  },
];

const publications = [
  {
    title:
      "Improving Disaster Response Through Hierarchical Classification of Emergency Text Data",
    conference: "IEEE ICCCES 2026",
    description:
      "Published research on a Mamba-based disaster message classification system that categorizes emergency requests such as ambulance, fire, food, medical aid, boats, and rescue support.",
    link: "https://drive.google.com/file/d/1KUeWrcBuIthxapjOZTAZysOTXfvm4kbW/view?usp=drive_link",
    color: "purple",
  },
  {
    title:
      "Comparative Study of Transformer Encoder and Mamba State Space Model for Efficient Text Classification",
    conference: "IEEE ICETEA 2026",
    description:
      "Presented research comparing Transformer Encoder and Mamba State Space Model approaches for efficient text classification.",
    link: "https://drive.google.com/file/d/1QPS8BBnb3wBCdUBPdWu9sCx67PkXon6S/view?usp=drive_link",
    color: "pink",
  },
];

const certificates = [
  {
    title: "AWS Artificial Intelligence Practitioner",
    issuer: "AWS",
    link: "https://drive.google.com/file/d/10ff8h9sJraMjO2igMtwcNJ61MS63OVaA/view?usp=sharing",
    color: "orange",
  },
  {
   
   title: `Python for Data Science,
    Demystifying Networking,
    Data Mining for Decision Making`,
   issuer: "NPTEL",
   link: "https://drive.google.com/file/d/1BgxF7i51zm33azez8xIMt6PoFHk9FcL0/view?usp=drive_link",
   color: "blue",

  },
  {
    title: "5G Communication",
    issuer: "DADB",
    link: "https://drive.google.com/file/d/1Hnl5r7AeKOb9JV3HNaaWn1BeN4dCjXGw/view?usp=drive_link",
    color: "green",
  },
];

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const navigation = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Research", id: "research" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="portfolio">
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="nav-logo">
         Harsha's Career<span>.</span>
        </a>

        <nav className="nav-links">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="nav-contact"
          href={`mailto:${profile.email}`}
        >
          Let's Talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot"></span>
              AI/ML Engineer · Open to Opportunities
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Harsha Prabha
              <br />
              <span>V S.</span>
            </h1>

            <h2>
              Building intelligent systems
              <br />
              <span>that make a difference.</span>
            </h2>

            <p className="hero-description">
              AI/ML Engineer with a passion for machine learning,
              natural language processing, and building practical
              software applications.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore My Work <span>↘</span>
              </a>
              <a href="#contact" className="button button-secondary">
                Get In Touch
              </a>
            </div>

            <div className="hero-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={`mailto:${profile.email}`}>Email ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="visual-glow"></div>

            <div className="hero-visual-card">
              <span className="visual-symbol">AI</span>
              <div className="visual-card-line"></div>
              <p>Artificial Intelligence</p>
              <span className="visual-subtitle">
                Machine Learning · NLP
              </span>
            </div>

            <div className="floating-tag tag-one">PyTorch</div>
            <div className="floating-tag tag-two">BERT</div>
            <div className="floating-tag tag-three">Python</div>
          </div>

          <a href="#about" className="scroll-indicator">
            <span></span> Scroll to explore
          </a>
        </section>

        {/* About */}
        <section id="about" className="section about-section">
          <SectionHeading
            label="01 / ABOUT ME"
            title="Curious mind. Builder's heart."
            description="A little about who I am and what drives me."
          />

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm an Information Technology graduate from St. Joseph's
                College of Engineering, passionate about building
                intelligent applications that solve real-world problems.
              </p>
              <p>
                My interests span machine learning, deep learning, NLP,
                and full-stack development. I enjoy exploring new
                technologies and turning ideas into working prototypes.
              </p>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Connect with me <span>↗</span>
              </a>
            </div>

            <div className="about-facts">
              <div className="fact-card">
                <span className="fact-number">8.45</span>
                <span className="fact-label">CGPA</span>
              </div>
              <div className="fact-card">
                <span className="fact-number">09</span>
                <span className="fact-label">Projects</span>
              </div>
              <div className="fact-card">
                <span className="fact-number">03</span>
                <span className="fact-label">Internships</span>
              </div>
              <div className="fact-card">
                <span className="fact-number">02</span>
                <span className="fact-label">Research Papers</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section skills-section">
          <SectionHeading
            label="02 / SKILLS"
            title="My technical "
            description="Technologies and concepts I use to build, learn, and experiment."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div
                className={`skill-card accent-${skill.color}`}
                key={skill.title}
              >
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{skill.title}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section projects-section">
          <SectionHeading
            label="03 / SELECTED WORK"
            title="Projects that matter."
            description="Eight projects exploring AI, machine learning, security, and full-stack development."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card accent-${project.color}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section experience-section">
          <SectionHeading
            label="04 / EXPERIENCE"
            title="Where I've grown."
            description="Professional experiences that shaped my development journey."
          />

          <div className="experience-list">
            {experience.map((job) => (
              <article
                className={`experience-card accent-${job.color}`}
                key={job.company}
              >
                <div className="experience-period">{job.period}</div>

                <div className="experience-details">
                  <h3>{job.company}</h3>
                  <h4>{job.role}</h4>
                  <p>{job.description}</p>
                </div>

                <a
                  href={job.link}
                  target="_blank"
                  rel="noreferrer"
                  className="experience-link"
                >
                  View Certificate ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Research */}
        <section id="research" className="section research-section">
          <SectionHeading
            label="05 / RESEARCH"
            title="Exploring what's next."
            description="Research contributions in efficient text classification and disaster response."
          />

          <div className="research-grid">
            {publications.map((paper) => (
              <article
                className={`research-card accent-${paper.color}`}
                key={paper.conference}
              >
                <span className="research-conference">
                  {paper.conference}
                </span>

                <h3>{paper.title}</h3>
                <p>{paper.description}</p>

                <a href={paper.link} target="_blank" rel="noreferrer">
                  Read Research Paper ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates" className="section certificates-section">
          <SectionHeading
            label="06 / CERTIFICATIONS"
            title="Always learning."
            description="Professional certifications and continuous learning."
          />

          <div className="certificates-grid">
            {certificates.map((certificate) => (
              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                className={`certificate-card accent-${certificate.color}`}
                key={certificate.title}
              >
                <span className="certificate-icon">✦</span>
                <div>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                </div>
                <span className="certificate-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section education-section">
          <SectionHeading
            label="07 / EDUCATION"
            title="My academic foundation."
          />

          <div className="education-card">
            <div>
              <span className="education-period">2022 – 2026</span>
              <h3>St. Joseph's College of Engineering</h3>
              <p>B.Tech · Information Technology</p>
            </div>
            <div className="education-score">
              <span>CGPA</span>
              <strong>8.45</strong>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <SectionHeading
            label="08 / CONTACT"
            title="Let's build something meaningful."
            description="Have an opportunity, a project idea, or just want to connect? I'd love to hear from you."
          />

          <a
            href={`mailto:${profile.email}`}
            className="contact-email"
          >
            {profile.email} ↗
          </a>

          <div className="contact-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              Phone ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="footer-logo">
          Harsha's Career<span>.</span>
        </a>
        <p>Designed & built with React and CSS.</p>
        <p>© {new Date().getFullYear()} Harsha Prabha V S</p>
      </footer>
    </div>
  );
}

export default App;
