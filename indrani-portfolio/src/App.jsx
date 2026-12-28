import React from 'react';
import {
  Code2,
  Mail,
  Database,
  BrainCircuit,
  ExternalLink,
  MapPin
} from 'lucide-react';
const GITHUB='https://github.com/indranimadugula';
const WATER='https://github.com/indranimadugula/WaterTwin-Pharma-Wastewater-Digital-Twin';
const LINKEDIN='https://www.linkedin.com/in/indrani-madugula-639b7b3a9';
const skills=['Python','SQL','C','Java','Pandas','NumPy','Scikit-learn','Random Forest','FastAPI','React','Three.js','Git & GitHub'];
const projects=[
{name:'WaterTwin — Pharmaceutical Wastewater Digital Twin',tag:'AI / Machine Learning · Completed',desc:'An AI-powered prototype for wastewater quality monitoring, prediction and treatment planning. Trained Random Forest models for COD prediction and energy estimation, and built a FastAPI endpoint to serve COD predictions.',tech:'Python · Pandas · Scikit-learn · Random Forest · FastAPI · React · Three.js',link:WATER},
{name:'Agriculture Welfare using AI & Data Science',tag:'Data Science · Academic Project',desc:'A data-driven framework exploring soil composition and crop data to develop productivity-focused suggestions for local farmers and apply data science to agricultural challenges.',tech:'Python · Pandas · NumPy · Scikit-learn · Matplotlib',link:GITHUB},
{
  name:'Plant Disease Detection using Deep Learning (CNN)',
  tag:'Deep Learning · In Progress',
  desc:'Developing a CNN-based image classification model using the PlantVillage dataset to identify plant diseases across 15 classes.',
  tech:'Python · TensorFlow/Keras · CNN · NumPy · Matplotlib',
  link:GITHUB
},];
export default function App(){return <><header className="nav"><a className="brand" href="#home">INDRANI<span>.</span></a><nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav><a className="navcta" href="#contact">Let's connect ↗</a></header><main>
  <div>
    <div className="eyebrow">● OPEN TO INTERNSHIP OPPORTUNITIES</div>
    <p className="kicker">AI & DATA SCIENCE UNDERGRADUATE</p>
    <h1>Turning data into<br /><em>intelligent solutions.</em></h1>
    <p className="intro">
      Hi, I'm <b>Indrani Madugula</b> — an AI & Data Science student interested in building practical, data-driven applications with Python, machine learning and analytics.
    </p>

    <div className="actions">
      <a className="primary" href="#projects">Explore my work ↗</a>
      <a className="secondary" href="#contact">Get in touch</a>
      <a className="secondary" href="/Indrani_Resume.pdf" download="Indrani_Resume.pdf">
        Download Resume ↓
      </a>
    </div>

    <div className="socials">
      <a href={GITHUB} target="_blank">GitHub ↗</a>
      <a href={LINKEDIN} target="_blank">LinkedIn ↗</a>
      <a
  className="primary"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=indranisatya11@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <Mail size={16} /> Email me
</a>
    </div>
  </div>

  <div className="visual">
    <div className="photo">
      <img
        src="/profile.jpg"
        alt="Indrani"
        onError={e => {
          e.currentTarget.style.display = 'none';
          e.currentTarget.parentElement.classList.add('empty');
        }}
      />
      <div className="placeholder">
        <b>IM</b>
        <small>ADD YOUR PHOTO</small>
      </div>
    </div>
    <div className="float top"><BrainCircuit /> Machine Learning</div>
    <div className="float bottom"><Database /> Data & Analytics</div>
  </div>
<section className="stats"><div><b>8.68</b><small>CGPA</small></div><div><b>2028</b><small>Expected graduation</small></div><div><b>AI + DS</b><small>Area of study</small></div></section>
<section className="section" id="about"><label>01 / ABOUT ME</label><div className="cols"><h2>Curious about data.<br/><em>Driven by impact.</em></h2><div><p>I'm pursuing a B.Tech in Artificial Intelligence and Data Science at Vignan's Institute of Information Technology. I enjoy exploring how data, machine learning and software can help solve real-world problems.</p><p>My current work includes a pharmaceutical wastewater Digital Twin prototype and an agriculture-focused data science project. I'm looking for opportunities to learn, contribute and grow through practical industry experience.</p><small className="blue"><MapPin size={14}/> Visakhapatnam, India</small></div></div></section>
<section className="section" id="skills"><label>02 / TOOLKIT</label><h2>Skills & technologies</h2><p className="muted">Tools I've used in coursework and project development.</p><div className="skills">{skills.map(s=><div className="skill" key={s}><Code2 size={16}/>{s}</div>)}</div></section>
<section className="section" id="experience"><label>03 / EXPERIENCE</label><h2>Where I've learned</h2><article className="experience"><h3>Data Science Intern <span>· CodeAlpha</span></h3><p>Completed a hands-on internship focused on data modelling and analysis techniques. Received an internship certificate and Letter of Recommendation for successful project delivery.</p></article></section>
<section className="section" id="projects"><label>04 / SELECTED WORK</label><h2>Projects that solve problems.</h2><div className="projects">{projects.map((p,i)=><article className="project" key={p.name}><small>{p.tag}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="tech">{p.tech}</div><a href={p.link} target="_blank">View on GitHub <ExternalLink size={14}/></a></article>)}</div></section>
<section className="section"><label>05 / LEARNING</label><h2>Certifications</h2><div className="certs">{['Cisco — C Programming Professional','Cisco — Python Programming Professional','AWS / FutureLearn — Generative AI for Developers','Free Academy.ai — Prompt Engineering','Simplilearn — Node.js'].map(x=><span key={x}>{x}</span>)}</div></section>
<section className="contact" id="contact"><label>06 / CONTACT</label><h2>Have an opportunity<br/>or an idea? <em>Let's talk.</em></h2><p>I'm interested in internships and learning opportunities in Data Science, AI/ML and Data Analytics.</p>
<a
  className="primary"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=indranisatya11@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <Mail size={16} /> Email me
</a>
</section>
</main>
<footer>
  © {new Date().getFullYear()} Indrani Madugula
  <span>Built with React · Data curiosity.</span>
</footer>
</>
}

  