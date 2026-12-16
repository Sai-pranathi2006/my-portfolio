
import RobotScene from "./components/RobotScene.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <RobotScene />

      {/* Navigation */}
      <nav data-section="home">
        <strong>Sai Pranathi</strong>

        <div>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#interests">Interests</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#connect">Connect</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <header id="home" data-section="home">
        <h1>
          Hi, I'm <span>Sai Pranathi</span>
        </h1>

        <p>CSE Student | Data Analytics & AI Enthusiast</p>

        <a className="btn" href="#projects">
          View my work
        </a>
      </header>

      {/* About */}
      <section id="about" data-section="about">
        <h2>About Me</h2>

        <p>
          I am a Computer Science and Engineering student at
          Srinivasa Ramanujan Institute of Technology (SRIT),
          Anantapur, with a strong interest in software development
          and emerging technologies.

          I have a foundation in C and Python programming,
          along with knowledge of data analytics tools such as
          NumPy, Pandas, and SQL.

          I enjoy solving problems, building projects, and
          continuously improving my technical skills.
          I am eager to learn, explore new technologies,
          and contribute to real-world software solutions.
        </p>
      </section>

      {/* Education */}
      <section id="education" data-section="education">
        <h2>Education</h2>

        <p>My academic journey</p>

        <div className="grid">

          <div className="card">
            <h3>Bachelor of Technology</h3>
            <p>Computer Science and Engineering</p>
            <p>Srinivasa Ramanujan Institute of Technology (SRIT)</p>
            <p>Anantapur, Andhra Pradesh</p>

            <div className="tags">
              <span>CGPA: 8.64</span>
              <span>2028 Batch</span>
            </div>
          </div>

          <div className="card">
            <h3>Intermediate</h3>
            <p>Narayana Junior College</p>
            <p>Andhra Pradesh</p>

            <div className="tags">
              <span>Marks: 939/1000</span>
              <span>Percentage: 93.9%</span>
            </div>
          </div>

          <div className="card">
            <h3>Secondary School (10th)</h3>
            <p>Minerva English Medium High School</p>

            <div className="tags">
              <span>Marks: 556/600</span>
              <span>Percentage: 92.67%</span>
            </div>
          </div>

        </div>
      </section>

      {/* Areas of Interest */}
      <section id="interests" data-section="interests">
        <h2>Areas of Interest</h2>

        <p>Technical domains I am interested in exploring.</p>

        <div className="grid">

          <div className="card">
            <h3>Software Development</h3>
            <p>
              Interested in developing applications,
              solving programming problems, and building
              practical software solutions.
            </p>

            <div className="tags">
              <span>C</span>
              <span>Python</span>
            </div>
          </div>

          <div className="card">
            <h3>Data Analytics</h3>
            <p>
              Interested in analyzing data, discovering
              patterns, and gaining meaningful insights.
            </p>

            <div className="tags">
              <span>NumPy</span>
              <span>Pandas</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="card">
            <h3>Artificial Intelligence</h3>
            <p>
              Interested in learning AI concepts and
              exploring intelligent technology solutions.
            </p>

            <div className="tags">
              <span>AI</span>
              <span>Machine Learning</span>
            </div>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section id="skills" data-section="skills">
        <h2>Technical Skills</h2>

        <p>
          Technologies and tools I am learning and working with.
        </p>

        <div className="grid">

          <div className="card">
            <h3>Programming Languages</h3>

            <div className="tags">
              <span>C</span>
              <span>Python</span>
            </div>
          </div>

          <div className="card">
            <h3>Data Analytics</h3>

            <div className="tags">
              <span>NumPy</span>
              <span>Pandas</span>
              <span>SQL</span>
              <span>Tableau</span>
            </div>
          </div>

          <div className="card">
            <h3>Developer Tools</h3>

            <div className="tags">
              <span>VS Code</span>
              <span>GitHub</span>
            </div>
          </div>

        </div>
      </section>

      {/* Projects */}
      <Projects />

      {/* Certificates */}
      <section id="certificates" data-section="certificates">
        <h2>Certifications & Achievements</h2>

        <div className="grid">

          <div className="card">
            <h3>Deloitte Data Analytics Job Simulation</h3>

            <a
              href="/images/deloitte-certificate.png"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/deloitte-certificate.png"
                alt="Deloitte Data Analytics Certificate"
                style={{
                  width: "100%",
                  borderRadius: "10px",
                  marginTop: "15px",
                  cursor: "pointer"
                }}
              />
            </a>

            <p>
              Completed the Deloitte Data Analytics Job Simulation
              through Forage.
            </p>

            <div className="tags">
              <span>Data Analytics</span>
              <span>Tableau</span>
              <span>Forage</span>
            </div>

            <p>Completed: May 17, 2026</p>
          </div>

        </div>
      </section>

      {/* Connect & Coding Profiles */}
      <section id="connect" data-section="connect">
        <h2>Connect & Coding Profiles</h2>

        <p>Connect with me and explore my coding profiles.</p>

        <div className="links">

          <a
            href="https://github.com/Sai-pranathi2006"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sai-pranathi-n-550203335/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://leetcode.com/u/244G1A05AC/"
            target="_blank"
            rel="noreferrer"
          >
            LeetCode
          </a>

          <a
            href="https://www.hackerrank.com/profile/244G1A05AC"
            target="_blank"
            rel="noreferrer"
          >
            HackerRank
          </a>

          <a
            href="https://www.codechef.com/users/saipranathi_ac"
            target="_blank"
            rel="noreferrer"
          >
            CodeChef
          </a>

        </div>
      </section>

      {/* Contact */}
      <Contact />

      
<footer className="site-footer">
  <h3>Sai Pranathi</h3>

  <p>Aspiring Software Developer | CSE Student</p>

  <p>Building my skills, one project at a time.</p>

  <div className="footer-nav">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
    <a href="#connect">Connect</a>
    <a href="#contact">Contact</a>
  </div>

  <div className="links">
    <a href="https://github.com/Sai-pranathi2006"
       target="_blank" rel="noreferrer">GitHub</a>

    <a href="https://www.linkedin.com/in/sai-pranathi-n-550203335/"
       target="_blank" rel="noreferrer">LinkedIn</a>
  </div>

  <p className="copyright">
    © 2026 Sai Pranathi. All rights reserved.
  </p>
</footer>


    </>
  );
}
