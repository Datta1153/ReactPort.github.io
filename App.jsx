import React, { useState } from "react";
import { motion } from "framer-motion";
import img43 from "./assets/img43.jpg";

export default function App() {
  const [dark, setDark] = useState(false);
  const toggleDark = () => setDark((d) => !d);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const sectionFade = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } },
  };

  const css = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&family=Poppins:wght@400;600;700&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body, #root { font-family: 'Poppins', sans-serif; scroll-behavior: smooth; }

  .app-root { background-color: #f4f6f9; color: #333; line-height: 1.6; transition: background 0.3s, color 0.3s; min-height: 100vh; }
  header { background: #0d1b2a; color: #fff; position: sticky; top: 0; z-index: 1000; }
  nav { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: auto; padding: 1rem 2rem; }
  .logo { font-size: 1.8rem; font-weight: 700; color: #00b4d8; letter-spacing: 2px; }
  .nav-links { display: flex; gap: 1.5rem; }
  .nav-links button { background: transparent; border: 2px solid transparent; color: #fff; padding: 8px 16px; font-weight: 600; border-radius: 5px; transition: 0.3s; cursor: pointer; }
  .nav-links button:hover, .nav-links .active { border-color: #00b4d8; color: #00b4d8; }
  .toggle-btn { background: #00b4d8; color: #fff; border: none; padding: 8px 14px; border-radius: 20px; font-size: 0.9rem; cursor: pointer; transition: 0.3s; }
  .toggle-btn:hover { background: #0096c7; }

  .hero { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; max-width: 1200px; margin: auto; padding: 3rem 2rem; }
  .hero-text { max-width: 600px; }
  .hero-text h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
  .hero-text h1 span { color: #00b4d8; }
  .hero-text h3 { color: #0d1b2a; font-weight: 600; margin-bottom: 1rem; }
  .hero-text p { margin-bottom: 2rem; }
  .btn { background: #0d1b2a; color: #fff; border: 2px solid #00b4d8; padding: 10px 20px; margin-right: 10px; border-radius: 5px; font-weight: 600; transition: 0.3s; cursor: pointer; }
  .btn:hover { background: #00b4d8; color: #fff; }
  .hero img { max-width: 400px; width: 100%; border-radius: 15px; border: 8px solid #00b4d8; margin-top: 20px; }

  section { max-width: 1200px; margin: 3rem auto; padding: 0 2rem; }
  section h2 { text-align: center; font-size: 2rem; margin-bottom: 2rem; color: #0d1b2a; position: relative; }
  section h2::after { content: ""; display: block; width: 80px; height: 3px; background: #00b4d8; margin: 8px auto 0; border-radius: 2px; }

  .card { background: #fff; border: 2px solid #e0e0e0; border-left: 6px solid #00b4d8; padding: 1.5rem; margin-bottom: 1rem; border-radius: 8px; box-shadow: 0px 4px 6px rgba(0,0,0,0.05); transition: transform 0.3s ease, background 0.3s, color 0.3s; }
  .card:hover { transform: translateY(-6px); }
  .card h3 { margin-bottom: 0.5rem; font-size: 1.3rem; color: #0d1b2a; }
  .card h5 { font-weight: 400; margin-bottom: 0.3rem; color: #555; }

  footer { background: #0d1b2a; color: #fff; text-align: center; padding: 1rem; margin-top: 2rem; }

  .dark { background: #1b263b; color: #e0e0e0; }
  .dark header { background: #1b263b; }
  .dark .hero-text h3, .dark section h2 { color: #fff; }
  .dark .card { background: #2b3a55; border-color: #3c5a99; color: #e0e0e0; }
  .dark footer { background: #1b263b; }

  @media (max-width: 768px) {
    nav { flex-direction: column; gap: 1rem; }
    .hero { flex-direction: column-reverse; text-align: center; }
    .hero img { margin: 20px auto; }
  }
  `;

  return (
    <div className={`app-root ${dark ? "dark" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header>
        <nav>
          <div className="logo">PORTFOLIO</div>
          <div className="nav-links" role="navigation" aria-label="Primary">
            <button className="active">HOME</button>
            <button>ABOUT</button>
            <button>PROJECTS</button>
            <button>CONTACT</button>
          </div>
          <button className="toggle-btn" onClick={toggleDark} aria-pressed={dark}>
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </nav>
      </header>

      <main>
        <motion.section
          className="hero"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="hero-text" variants={fadeUp}>
            <h1>
              Hi, I'm <span>Dattatrey Vaddankeri</span>
            </h1>
            <h3>Front End Developer</h3>
            <p>
              I'm a passionate Front End Developer with expertise in creating
              responsive and user-friendly web applications. Skilled in HTML, CSS,
              and JavaScript with growing knowledge of React and modern frameworks.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#projects" className="btn">
                View Projects
              </a>
              <a href="/resume.pdf" download className="btn">
                Download CV
              </a>
            </div>
          </motion.div>
          <motion.img
            src={img43}
            alt="Portfolio"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />
        </motion.section>

        {[
          {
            id: "education",
            title: "Education",
            data: [
              ["SSLC", "2017–2018", "78% - Chandrakanth Patil Public School"],
              ["PUC", "2018–2020", "73% - Sarvajna PU College"],
              ["B.Tech (CSE)", "2020–2024", "78% - Sharnbasva University"],
            ],
          },
          {
            id: "projects",
            title: "Projects",
            data: [
              ["Amazon Clone Website", "HTML, CSS, MongoDB, React JS"],
              ["Symptam Application", "HTML, CSS, React JS"],
              ["Food Delivery Website", "HTML, CSS"],
            ],
          },
          {
            id: "achievements",
            title: "Co-Curricular Achievements",
            data: [
              ["National Level Abacus Champion", "Held at Pune"],
              ["National Level Karate Referee", "Held at Bangalore"],
              ["National Cadet Corps", "Under Ministry of Defence"],
              ["State Level Karate Champion", "Held at Gulbarga"],
              ["State Level Firing", "Held at Bagalkot"],
            ],
          },
        ].map((section) => (
          <motion.section
            key={section.id}
            id={section.id}
            variants={sectionFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2>{section.title}</h2>
            {section.data.map(([title, desc1, desc2], i) => (
              <motion.div
                key={i}
                className="card"
                variants={fadeUp}
                whileHover={{ scale: 1.02 }}
              >
                <h3>{title}</h3>
                <h5>{desc1}</h5>
                {desc2 && <h5>{desc2}</h5>}
              </motion.div>
            ))}
          </motion.section>
        ))}
      </main>

      <footer>
        <p>© 2025 Dattatrey Vaddankeri. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
