 "use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Download,
  Mail, Linkedin, Instagram, MessageCircle, BriefcaseBusiness,
  Lightbulb, Users, Presentation, Sparkles, ExternalLink
} from "lucide-react";

const navItems = ["About", "Experience", "Projects", "Skills", "Contact"];

const experiences = [
  {
    period: "Professional experience",
    role: "Barista",
    company: "Ruaya Coffee",
    description: "Built hands-on experience in customer communication, daily operations, service quality, and collaborative work in a fast-paced coffee environment.",
    tags: ["Customer relations", "Operations", "Teamwork"]
  },
  {
    period: "Entrepreneurship","February 2025 - July 2025"
    role: "Founder & Manager",
    company: "Cheeseoria",
    description: "Managed an independent food business, developing practical experience in product planning, business operations, and day-to-day decision-making.",
    tags: ["Business operations", "Product development", "Management"]
  },
  {
    period: "Entrepreneurship",
    role: "Founder & Manager",
    company: "Banabite",
    description: "Worked across business development and operational activities, translating ideas into products and managing the practical needs of a small business.",
    tags: ["Entrepreneurship", "Business development", "Execution"]
  }
];

const projects = [
  {
    number: "01",
    type: "EDUCATION · ARTIFICIAL INTELLIGENCE",
    title: "AI Creative Lab",
    role: "Project Leader & Speaker",
    description: "An educational workshop introducing students to responsible AI use, creative communication, prompting, fact-checking, privacy, and copyright.",
    outcome: "Delivered at SMAN 2 Semarang, with attendance exceeding the initial participant target.",
    skills: ["Leadership", "Workshop facilitation", "AI literacy"],
    visual: "project-ai"
  },
  {
    number: "02",
    type: "PUBLIC RELATIONS · KNOWLEDGE SHARING",
    title: "Public Lecture with RS Telogorejo",
    role: "Event Moderator & Organizing Committee",
    description: "A professional discussion exploring public relations in healthcare, international career opportunities, English communication, and professional readiness.",
    outcome: "Supported the event through moderation and coordination with speakers and the organizing team.",
    skills: ["Moderation", "Professional communication", "Coordination"],
    visual: "project-talk"
  },
  {
    number: "03",
    type: "EVENT MANAGEMENT · PARTNERSHIP",
    title: "Dinus Communication Carnival Vol. 3",
    role: "Organizing Committee",
    description: "Contributed to the planning and execution of a communication event themed “Communication for Impact”, including team coordination, sponsorship development, and booth concepts.",
    outcome: "Worked across event planning, stakeholder communication, partnership outreach, and experience design.",
    skills: ["Event management", "Sponsorship", "Stakeholder relations"],
    visual: "project-dcc"
  }
];

const skillGroups = [
  { icon: BriefcaseBusiness, title: "Business Communication", items: ["Professional Communication", "Negotiation", "Stakeholder Relations", "Business Presentation"] },
  { icon: Lightbulb, title: "Strategic Communication", items: ["Corporate Communication", "Public Relations", "Communication Planning", "Strategic Thinking"] },
  { icon: Users, title: "Management", items: ["Leadership", "Event Management", "Team Coordination", "Project Management"] },
  { icon: Sparkles, title: "Technology", items: ["AI Tools", "Prompt Engineering", "AI-Assisted Creative Development", "Digital Productivity"] }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="David Christian Lie home">
          <span className="brand-mark">D.</span><span>DAVID CHRISTIAN LIE</span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="/David-Christian-Lie-CV.pdf" download><Download size={15} /> Download CV</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <div className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP & COLLABORATION</div>
            <p className="intro">Hello, I’m <span>David Christian Lie.</span></p>
            <h1>Connecting communication, <em>business</em> & innovation.</h1>
            <p className="hero-desc">A Communication Science student interested in strategic communication, business development, event management, and the practical application of AI.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
<a
  className="text-link"
  href="/David-Christian-Lie-CV.pdf"
  download
>
  Download CV <Download size={15} />
</a>
            </div>
          </motion.div>
          <div className="hero-meta">
            <div><span className="meta-kicker">BASED IN</span><strong>Semarang, Indonesia</strong></div>
            <div><span className="meta-kicker">EDUCATION</span><strong>Universitas Dian Nuswantoro</strong></div>
            <div><span className="meta-kicker">FIELD</span><strong>Communication Science</strong></div>
          </div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className="art-topline"><span>PERSONAL PORTFOLIO</span><span>2026 — 2027</span></div>
       <div className="portrait-placeholder">
  <img
    src="/images/profile.jpeg"
    alt="David Christian Lie"
    className="profile-photo"
  />
  </div>
          <div className="art-bottom"><span>STRATEGY</span><span>PEOPLE</span><span>IDEAS</span></div>
          <div className="art-index">01 / 04</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
      </section>

      <section className="about section-wrap section-block" id="about">
        <div className="section-heading">
          <SectionLabel>01 / ABOUT</SectionLabel>
          <h2>Curious by nature.<br /><em>Business-minded</em> by practice.</h2>
        </div>
        <div className="about-content">
          <p className="about-lead">I am a Communication Science student at Universitas Dian Nuswantoro with an interest in connecting communication strategies with business objectives.</p>
          <p className="body-copy">Through organizational projects, entrepreneurship, and professional experience, I have developed skills in leadership, business communication, stakeholder management, and strategic problem-solving. I enjoy working where ideas, people, and practical execution meet.</p>
          <div className="trait-list">
            {["Creative Problem Solver", "Strategic Thinker", "Communicative", "Adaptable", "Business-Oriented", "Collaborative"].map((trait, i) => <span key={trait}><b>0{i + 1}</b>{trait}</span>)}
          </div>
        </div>
      </section>

      <section className="experience section-block" id="experience">
        <div className="section-wrap">
          <div className="section-heading split-heading">
            <div><SectionLabel>02 / EXPERIENCE</SectionLabel><h2>Learning through<br /><em>doing the work.</em></h2></div>
            <p className="body-copy heading-note">A mix of customer-facing work, entrepreneurship, and hands-on business operations.</p>
          </div>
          <div className="timeline">
            {experiences.map((exp, i) => (
              <motion.article className="experience-row" key={exp.company} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .08 }}>
                <div className="exp-period">{exp.period}</div>
                <div className="exp-main"><span className="exp-company">{exp.company}</span><h3>{exp.role}</h3><p>{exp.description}</p><div className="tag-row">{exp.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <span className="exp-number">0{i + 1}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section-wrap section-block" id="projects">
        <div className="section-heading split-heading">
          <div><SectionLabel>03 / SELECTED PROJECTS</SectionLabel><h2>Ideas made<br /><em>tangible.</em></h2></div>
          <p className="body-copy heading-note">Selected experiences that reflect how I approach communication, leadership, and execution.</p>
        </div>
        <div className="project-list">
          {projects.map((project, i) => (
            <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>
              <div className={`project-visual ${project.visual}`}>
                <span className="visual-index">PROJECT / {project.number}</span>
                {project.visual === "project-ai" && <div className="visual-ai"><span>AI</span><small>CREATIVE<br />LAB</small><Sparkles /></div>}
                {project.visual === "project-talk" && <div className="visual-talk"><Presentation size={56} strokeWidth={1} /><span>IDEAS<br />IN CONVERSATION</span></div>}
                {project.visual === "project-dcc" && <div className="visual-dcc"><span>DCC</span><small>COMMUNICATION<br />FOR IMPACT</small></div>}
                <span className="visual-footer">DAVID CHRISTIAN LIE</span>
              </div>
              <div className="project-info">
                <div className="project-type">{project.type}</div>
                <div className="project-title-row"><span className="project-number">{project.number}</span><h3>{project.title}</h3></div>
                <p className="project-role">{project.role}</p>
                <p className="body-copy">{project.description}</p>
                <div className="outcome"><span>CONTRIBUTION</span><p>{project.outcome}</p></div>
                <div className="tag-row">{project.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="skills section-block" id="skills">
        <div className="section-wrap">
          <div className="section-heading"><SectionLabel>04 / CAPABILITIES</SectionLabel><h2>Skills shaped by<br /><em>real experience.</em></h2></div>
          <div className="skills-grid">
            {skillGroups.map((group, i) => {
              const Icon = group.icon;
              return <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{i + 1}</span><Icon size={21} strokeWidth={1.5} /></div><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>;
            })}
          </div>
        </div>
      </section>

      <section className="highlights section-wrap section-block">
        <div className="section-heading"><SectionLabel>05 / HIGHLIGHTS</SectionLabel><h2>Experience that<br /><em>moves things forward.</em></h2></div>
        <div className="highlight-grid">
          <div className="highlight-feature"><span className="highlight-label">LEADERSHIP & INITIATIVE</span><strong>Taking ideas from a plan to a room full of people.</strong><p>Project leadership, workshop facilitation, entrepreneurship, and event execution.</p></div>
          <div className="highlight-item"><span>01</span><strong>AI Creative Lab</strong><p>Project leadership and workshop speaker experience.</p></div>
          <div className="highlight-item"><span>02</span><strong>Entrepreneurship</strong><p>Founder and management experience across two small businesses.</p></div>
          <div className="highlight-item"><span>03</span><strong>Partnership Development</strong><p>Sponsorship outreach, pitching, and stakeholder communication.</p></div>
          <div className="highlight-item"><span>04</span><strong>Organizational Leadership</strong><p>Team coordination and responsibility across student-led projects.</p></div>
        </div>
      </section>

      <section className="contact section-block" id="contact">
        <div className="section-wrap contact-inner">
          <SectionLabel>06 / CONTACT</SectionLabel>
          <h2>Let’s create<br /><em>something meaningful.</em></h2>
          <p>Open to internship opportunities, professional collaborations, and new experiences.</p>
          <div className="contact-links">
            <a href="mailto:your.david88antonius@gmail.com"><Mail size={17} /> david88antonius@gmail.com <ArrowUpRight size={15} /></a>
            <a href="https://www.linkedin.com/in/your-linkedin/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn profile <ArrowUpRight size={15} /></a>
            <a href="https://www.instagram.com/viddchrist/" target="_blank" rel="noreferrer"><Instagram size={17} /> @viddchrist<ArrowUpRight size={15} /></a>
            <a href="https://wa.me/089676353566" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={15} /></a>
          </div>
          <div className="contact-bottom"><span>HAVE A PROJECT OR OPPORTUNITY?</span><a href="mailto:your.david88antonius@gmail.com">GET IN TOUCH <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">D.</span><span>DAVID CHRISTIAN LIE</span></a>
        <p>Communication <i>·</i> Business <i>·</i> Innovation</p>
        <span>© {new Date().getFullYear()} DAVID CHRISTIAN LIE</span>
      </footer>
    </main>
  );
}
