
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
      "ANN", "RNN", "LSTM", "Transformers",
      "BERT", "Classification", "Regression", "Clustering",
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
      "PyTorch", "LangChain", "NumPy", "Pandas",
      "Matplotlib", "Seaborn", "Flask", "FastAPI", "Streamlit",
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
      "Explored how machine learning can support healthcare-related decision-making through disease prediction and heart disease risk assessment. The platform also includes a medical information retrieval feature using TF-IDF and cosine similarity to surface relevant information.",
    technologies: ["Python", "Machine Learning", "NLP"],
    color: "purple",
  },
  {
    number: "02",
    title: "AI Career Assistant",
    category: "Career Intelligence",
    description:
      "Designed as an end-to-end career support platform that brings together resume analysis, job matching, skill-gap identification, learning roadmaps and mock-interview feedback. The goal is to help users understand their next steps instead of relying on a single resume score.",
    technologies: ["Python", "Streamlit", "FastAPI"],
    color: "pink",
  },
  {
    number: "03",
    title: "Disaster Classification Using Mamba",
    category: "Research & Deep Learning",
    description:
      "Developed a hierarchical text-classification approach for disaster-related messages using the Mamba State Space Model. The work focuses on organising short, urgent messages into meaningful response categories so that emergency information can be analysed more systematically.",
    technologies: ["PyTorch", "Mamba", "NLP"],
    color: "orange",
  },
  {
    number: "04",
    title: "Premium Restaurant & Recipe Management",
    category: "Full Stack Development",
    description:
      "Built a full-stack restaurant experience that brings food ordering, table reservations and recipe exploration together. The project combines responsive React interfaces with Flask-based backend APIs and SQL data handling.",
    technologies: ["React.js", "Flask", "SQL"],
    color: "green",
  },
  {
    number: "05",
    title: "MCP Sentinel",
    category: "AI Security",
    description:
      "Designed an intelligent security-scanning workflow for Model Context Protocol servers. It examines tool descriptions, input schemas and manifests, combining rule-based checks with a BERT-BiGRU-Attention approach to help flag potentially unsafe tool behaviour.",
    technologies: ["PyTorch", "BERT", "FastAPI", "Streamlit"],
    color: "blue",
  },
  {
    number: "06",
    title: "NexaCore ERP",
    category: "Enterprise AI",
    description:
      "Conceptualised an AI-enabled ERP workspace that brings sales, inventory, procurement, finance and HR information into one dashboard. The prototype explores how machine-learning predictions can complement operational reporting and help teams spot useful patterns.",
    technologies: ["Python", "Scikit-learn", "FastAPI", "Streamlit"],
    color: "pink",
  },
  {
    number: "07",
    title: "ChangeRadar AI",
    category: "Document Intelligence",
    description:
      "Built a document-intelligence workflow that extracts text from uploaded files, compares document versions, calculates similarity and highlights changes. A Legal-BERT clause-classification model was trained separately as a foundation for future integration into the workflow.",
    technologies: ["Python", "FastAPI", "SQLite", "Legal-BERT"],
    color: "orange",
  },
  {
    number: "08",
    title: "ClientIQ",
    category: "Customer Intelligence",
    description:
      "Explored an AI-driven CRM concept centred on turning customer data into actionable insights. Its planned analytical areas include churn prediction, lead conversion, customer lifetime value and revenue trends.",
    technologies: ["Python", "PyTorch", "Scikit-learn", "FastAPI"],
    color: "purple",
  },
  {
    number: "09",
    title: "AI Research Paper Generator",
    category: "Research Intelligence",
    description:
      "Explored a research-writing assistant that uses a scientific-paper collection to support the drafting process. The project focuses on using research data and language-model tooling to help organise source material and develop structured first drafts.",
    technologies: ["Python", "PyTorch", "Hugging Face Transformers"],
    color: "blue",
  },
];

const experience = [
  {
    company: "IndiWebPros",
    role: "AI/ML Intern",
    period: "Jun 2026 – Aug 2026",
    color: "purple",
    description:
      "Worked on machine learning projects involving model development, data analysis and visualisation using Python and data science libraries. Gained practical exposure to deep learning workflows, GitHub and model deployment, while learning how to approach technical problems through experimentation and evaluation.",
    link: "https://drive.google.com/file/d/1vCcQ3XQpgRGSkKDIKG68AE1hzBJChRFh/view?usp=drive_link",
  },
  {
    company: "HugeIT Solutions",
    role: "Full Stack Developer Intern",
    period: "May 2025 – Jun 2025",
    color: "pink",
    description:
      "Developed responsive web interfaces using HTML and CSS, with Flask for backend development. Worked on API integration, debugging and feature implementation, gaining experience in connecting frontend components with backend functionality.",
    link: "https://drive.google.com/file/d/1JWxNaevVHnL3ZokmiMjrWfFZrEcVUjc6/view?usp=drive_link",
  },
  {
    company: "Zaigo Infotech",
    role: "Frontend Developer Intern",
    period: "Dec 2024 – Jan 2025",
    color: "blue",
    description:
      "Created interactive web components using React.js, JavaScript, HTML and CSS. Worked on improving frontend functionality, resolving interface issues and making web experiences more consistent across browsers.",
    link: "https://drive.google.com/file/d/178johsiVTLLiAlcmzJ9SBZB81ypdQvOt/view?usp=drive_link",
  },
];

const publications = [
  {
    title:
      "Improving Disaster Response Through Hierarchical Classification of Emergency Text Data",
    conference: "IEEE ICCCES 2026",
    description:
      "Published research on a Mamba-based disaster message classification system. The work explores how emergency requests involving ambulance, fire, food, medical aid, boats and rescue support can be organised into relevant categories.",
    link: "https://drive.google.com/file/d/1KUeWrcBuIthxapjOZTAZysOTXfvm4kbW/view?usp=drive_link",
    color: "purple",
  },
  {
    title:
      "Comparative Study of Transformer Encoder and Mamba State Space Model for Efficient Text Classification",
    conference: "IEEE ICETEA 2026",
    description:
      "Research comparing Transformer Encoder and Mamba State Space Model approaches for efficient text classification, with an emphasis on understanding their approaches to processing and representing textual information.",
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
    title: "Python for Data Science",
    issuer: "NPTEL",
    link: "https://drive.google.com/file/d/1BgxF7i51zm33azez8xIMt6PoFHk9FcL0/view?usp=drive_link",
    color: "blue",
  },
  {
    title: "Demystifying Networking",
    issuer: "NPTEL",
    link: "https://drive.google.com/file/d/1BgxF7i51zm33azez8xIMt6PoFHk9FcL0/view?usp=drive_link",
    color: "green",
  },
  {
    title: "Data Mining for Decision Making",
    issuer: "NPTEL",
    link: "https://drive.google.com/file/d/1BgxF7i51zm33azez8xIMt6PoFHk9FcL0/view?usp=drive_link",
    color: "purple",
  },
  {
    title: "5G Communication",
    issuer: "DADB",
    link: "https://drive.google.com/file/d/1Hnl5r7AeKOb9JV3HNaaWn1BeN4dCjXGw/view?usp=drive_link",
    color: "pink",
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
    { label: "Certifications", id: "certificates" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="nav-logo">
          Harsha Prabha<span>.</span>
        </a>

        <nav className="nav-links">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-contact" href={`mailto:${profile.email}`}>
          Let's Talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot"></span>
              Early-career AI/ML Developer · Open to Opportunities
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Harsha Prabha
              <br />
              <span>V S.</span>
            </h1>

            <h2>
              Turning ideas into
              <br />
              <span>practical AI solutions.</span>
            </h2>

            <p className="hero-description">
              I work across machine learning, deep learning and natural
              language processing, with a focus on turning technical ideas
              into useful, well-structured software. I enjoy learning how
              models work, experimenting with data and building applications
              around them.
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

        {/* ABOUT */}
        <section id="about" className="section about-section">
          <SectionHeading
            label="01 / ABOUT ME"
            title="Curious by nature. Practical by approach."
            description="A little about my background, interests and the way I approach technology."
          />

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a B.Tech Information Technology graduate from St.
                Joseph's College of Engineering. My interest in technology
                has grown through hands-on projects, internships and
                research, especially in areas where machine learning can
                help make complex information easier to understand and use.
              </p>

              <p>
                I enjoy the process behind building a solution: understanding
                the problem, exploring the data, choosing an approach,
                testing the model and then thinking about how someone would
                use the final application.
              </p>

              <p>
                My main areas of interest are machine learning, deep
                learning, NLP and Generative AI. I've worked with approaches
                such as neural networks, LSTMs, Transformers, BERT and the
                Mamba State Space Model, and I use tools such as PyTorch,
                FastAPI and Streamlit to experiment with and develop
                applications.
              </p>

              <p>
                I also value the engineering side of AI: building clear
                APIs, connecting model workflows to usable interfaces,
                debugging issues and documenting what I learn. I'm
                continuing to strengthen these skills and looking forward
                to contributing to a team where I can learn, take ownership
                and build dependable products.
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
                <span className="fact-label">Featured Projects</span>
              </div>

              <div className="fact-card">
                <span className="fact-number">03</span>
                <span className="fact-label">Internships</span>
              </div>

              <div className="fact-card">
                <span className="fact-number">02</span>
                <span className="fact-label">Research Publications</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL APPROACH */}
        <section className="section approach-section">
          <SectionHeading
            label="MY APPROACH"
            title="How I turn ideas into working solutions."
            description="I enjoy the complete problem-solving process — not just choosing a model, but understanding the need behind it and thinking through how the solution will be used."
          />

          <div className="approach-grid">
            <article className="approach-card">
              <span className="approach-index">01</span>
              <h3>Start with the problem</h3>
              <p>
                I begin by understanding the objective, the available data
                and the people who may use the solution. A clear problem
                statement helps guide the technical decisions that follow.
              </p>
            </article>

            <article className="approach-card">
              <span className="approach-index">02</span>
              <h3>Experiment with purpose</h3>
              <p>
                I explore suitable methods, build small experiments and
                evaluate results. I'm especially interested in understanding
                why an approach works and where it can be improved.
              </p>
            </article>

            <article className="approach-card">
              <span className="approach-index">03</span>
              <h3>Build for real use</h3>
              <p>
                I look beyond the model itself by considering APIs,
                interfaces, data flow and usability — the pieces that help
                turn an experiment into an application.
              </p>
            </article>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section skills-section">
          <SectionHeading
            label="02 / SKILLS"
            title="Tools I work with."
            description="A practical toolkit across programming, machine learning, language technologies and application development."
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

        {/* PROJECTS */}
        <section id="projects" className="section projects-section">
          <SectionHeading
            label="03 / SELECTED WORK"
            title="Projects that matter."
            description="A selection of projects exploring applied AI, language technologies, document intelligence, security and full-stack product development."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card accent-${project.color}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">
                    {project.category}
                  </span>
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

          <p className="projects-note">
            Each project represents a learning milestone — from exploring
            model architectures to connecting AI workflows with usable
            applications.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section experience-section">
          <SectionHeading
            label="04 / EXPERIENCE"
            title="Where I've grown."
            description="Three internships that helped me build practical experience across AI/ML, backend development and frontend engineering."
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

        {/* RESEARCH */}
        <section id="research" className="section research-section">
          <SectionHeading
            label="05 / RESEARCH"
            title="Exploring what's next."
            description="Research work exploring efficient language modelling and the use of AI for analysing emergency-related text."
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

        {/* CERTIFICATIONS */}
        <section id="certificates" className="section certificates-section">
          <SectionHeading
            label="06 / CERTIFICATIONS"
            title="Always learning."
            description="Selected certifications and courses that complement my hands-on learning."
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

        {/* EDUCATION */}
        <section id="education" className="section education-section">
          <SectionHeading
            label="07 / EDUCATION"
            title="My academic foundation."
            description="The academic journey that built my foundation in technology and problem-solving."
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

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
          <SectionHeading
            label="08 / CONTACT"
            title="Let's build something meaningful."
            description="I'm open to entry-level opportunities in AI/ML, NLP and Python development. If you're building something interesting or think my experience could be a fit, feel free to reach out."
          />

          <a href={`mailto:${profile.email}`} className="contact-email">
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
          Harsha Prabha<span>.</span>
        </a>

        <p>Designed and developed with React.js and CSS.</p>
        <p>© {new Date().getFullYear()} Harsha Prabha V S</p>
      </footer>
    </div>
  );
}

export default App;
