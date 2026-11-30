import { useState } from 'react'
import heroImg from './assets/pas-foto.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Workflow,
  Menu,
  X,
  Mail,
  MessageCircle,
  GraduationCap,
  BriefcaseBusiness,
  ChevronRight,
  ChevronLeft,
  FileText,
  LayoutDashboard,
} from "lucide-react";
import "./index.css";

const whatsappNumber = "6285311660936";

const skills = [
  {
    title: "System Analysis",
    icon: Workflow,
    items: [
      "Requirement Analysis",
      "System Flow Design",
      "UML Modeling",
      "System Documentation",
      "Draw.io",
      "Figma",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    items: [
      "Computer Vision",
      "Machine Learning & Deep Learning",
      "Model Evaluation",
      "Error Analysis",
      "PyTorch",
      "Google Colab",
      "ONNX",
    ],
  },
  {
    title: "Web Development",
    icon: Code2,
    items: [
      "PHP",
      "JavaScript",
      "HTML & CSS",
      "SQL",
      "PostgreSQL",
      "CodeIgniter",
      "Git",
      "Docker",
    ],
  },
  {
    title: "Software Testing",
    icon: BriefcaseBusiness,
    items: [
      "Functional Testing",
      "Black-box Testing",
      "Test Case Design",
      "Bug Documentation",
    ],
  },
];

const experience = [
  "Mengembangkan fitur cetak dan pemindaian QR Code untuk menampilkan informasi barang.",
  "Membuat halaman informasi barang yang dapat diakses melalui QR Code tanpa harus masuk sebagai admin.",
  "Menambahkan fitur persetujuan peminjaman barang per item pada halaman admin.",
  "Memperbaiki kode barang dan logika penghapusan barang, termasuk perubahan status inactive menjadi hidden pada antarmuka.",
  "Menyesuaikan pengelolaan status barang dari status awal aktif, inactive, dan pending menjadi aktif, pending, dipinjam, rusak, dan dihapus.",
  "Memperbaiki logika registrasi agar akun pengguna baru harus disetujui admin sebelum dapat digunakan.",
  "Membuat landing page dan memperbaiki tampilan antarmuka agar lebih mudah digunakan.",
];

const projects = [
  {
    title: "AI Face Detector",
    category: "Machine Learning & Android Development",
    description:
      "Aplikasi Android untuk mengklasifikasikan citra wajah asli dan hasil generasi AI menggunakan model ResNet-18 dengan Squeeze-and-Excitation Block.",
    details:
      "Proyek tugas akhir yang berfokus pada klasifikasi citra wajah asli dan hasil generasi AI. Model dikembangkan menggunakan PyTorch, dievaluasi dengan beberapa skenario pengujian, kemudian diintegrasikan ke aplikasi Android menggunakan ONNX Runtime.",
    tools: ["Python", "PyTorch", "ResNet-18", "SE Block","ONNX", "Android Studio", "Kotlin"],
    images: [
      "/projects/ai-face-detector-1.png",
      "/projects/ai-face-detector-2.jpeg",
      "/projects/ai-face-detector-3.jpeg",
      "/projects/ai-face-detector-4.jpeg",
    ],
    code: "https://github.com/citraulia/AI-Face-Detector.git",
    demo: "https://drive.google.com/file/d/14CmxNkUkk3iJnc8UsLU1JlUpzBY_YwIo/view?usp=drive_link",
  },
  {
    title: "Inventory Management System",
    category: "Web Development & System Analysis",
    description:
      "Sistem informasi inventaris berbasis web untuk membantu pengelolaan data barang, peminjaman, dan status aset.",
    details:
      "Proyek pengembangan sistem informasi inventaris dan aset berbasis web. Berkontribusi dalam analisis kebutuhan pengguna, pemodelan UML, pengembangan fitur, serta pengujian fungsionalitas sistem.",
    tools: ["PHP", "CodeIgniter", "PostgreSQL", "Draw.io", "Docker","VS Code"],
    images: [
      "/projects/inventory-1.png",
      "/projects/inventory-2.png",
      "/projects/inventory-3.png",
      "/projects/inventory-4.png",
      "/projects/inventory-5.png",
      "/projects/inventory-6.png",
      "/projects/inventory-7.png",
      "/projects/inventory-8.png",
    ],
    code: "https://github.com/citraulia/Manajemen-Aset.git",
    demo: "",
    design: "https://drive.google.com/file/d/1pTG_7CEKkqKwz1IaOTsdHNgihjiH6Dh_/view?usp=sharing",
  },
  {
    title: "Zomato Data Analysis",
    category: "Data Analysis",
    description:
      "Proyek analisis data untuk mengeksplorasi informasi restoran dan menyajikan insight melalui visualisasi data.",
    details:
      "Proyek analisis data menggunakan dataset Zomato. Proses mencakup eksplorasi data, pengolahan dan analisis menggunakan Python, serta penyajian hasil analisis dalam bentuk dashboard interaktif.",
    tools: ["Python", "Pandas", "Google Colab", "Looker Studio"],
    images: [
      "/projects/zomato-1.png",
    ],
    code: "",
    demo: "https://datastudio.google.com/reporting/fe578999-9164-4d93-baa4-a3053c29b304",
  },
  {
    title: "Bloodmoon Omen",
    category: "System Analysis & UI Design",
    description:
      "Proyek pengembangan game yang berfokus pada analisis kebutuhan, perancangan alur permainan, desain antarmuka pengguna, serta pengujian fungsionalitas menggunakan metode Black-box Testing.",
    details:
      "Proyek akademik yang mencakup analisis kebutuhan dan perancangan alur interaksi pengguna sebagai dasar pengembangan game. Berkontribusi dalam pembuatan game flow, system design, dan UI wireframe, kemudian mengimplementasikan elemen visual berdasarkan rancangan ke dalam Unity. Proyek juga dilengkapi dengan pengujian fungsionalitas menggunakan metode Black-box Testing serta penyusunan dokumentasi.",
    tools: ["Draw.io", "Unity"],
    images: [
      // Sesuaikan dengan nama file gambar proyek
      "/projects/bloodmoon-omen-1.png",
      "/projects/bloodmoon-omen-2.png",
      "/projects/bloodmoon-omen-3.png",
      "/projects/bloodmoon-omen-4.jpg",
      "/projects/bloodmoon-omen-5.png",
    ],
    code: "",
    demo: "",
    design: "https://drive.google.com/file/d/1vWg1uuiycla4FPfPEQXpuT9KXjOWov-f/view?usp=sharing",
  },
  
  {
    title: "ARaloka: Aplikasi AR Alat Musik Nusantara",
    category: "Augmented Reality & Android Development",
    description:
      "Aplikasi Augmented Reality (AR) untuk mengenalkan alat musik tradisional Nusantara melalui visualisasi objek 3D, informasi singkat, dan contoh suara alat musik secara interaktif.",
    details:
      "Proyek akademik mata kuliah Grafika Komputer yang bertujuan memperkenalkan alat musik tradisional Nusantara melalui teknologi Augmented Reality. Aplikasi dikembangkan secara mandiri menggunakan Unity, dengan fitur pemindaian gambar sebagai pemicu untuk menampilkan objek alat musik 3D pada kamera. Pengguna dapat mengakses informasi singkat mengenai alat musik serta memutar contoh suaranya melalui tombol interaktif. Proyek ini mencakup pengembangan aplikasi, integrasi objek 3D, implementasi fitur interaktif, serta pengujian fungsionalitas aplikasi pada perangkat Android.",
    tools: ["Unity", "C#"],
    images: [
      "/projects/ARaloka-1.jpeg",
      "/projects/ARaloka-2.jpeg",
      "/projects/ARaloka-3.jpeg",
      "/projects/ARaloka-4.jpeg",
      "/projects/ARaloka-5.jpeg",
    ],
    code: "",
    demo: "https://drive.google.com/drive/folders/1_aJLg4gBAxsC2HVNPdxMS73TEFJCfqIX?usp=sharing",
    documentation: "",
    design: "",
  }

];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImage(0);
  };

  const changeImage = (direction) => {
    if (!selectedProject) return;

    const totalImages = selectedProject.images.length;

    setActiveImage((current) =>
      (current + direction + totalImages) % totalImages
    );
  };

  const closeMenu = () => setMenuOpen(false);

  const whatsappMessage = encodeURIComponent(
    "Halo Citra, saya melihat portofolio kamu dan ingin berdiskusi mengenai peluang kerja sama."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <>
      <header className="header">
        <nav className="nav container">
          <a href="#home" className="logo" onClick={closeMenu}>
            CA<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#contact" onClick={closeMenu} className="nav-contact">
              Contact <ArrowUpRight size={16} />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              INFORMATICS GRADUATE <span>·</span> PORTFOLIO
            </p>

            <h1>
              Hi, I'm <span>Citra Aulia.</span>
              <br />
              I build systems
              <br />
              with purpose.
            </h1>

            <p className="hero-description">
              Memiliki ketertarikan pada analisis dan perancangan sistem informasi, 
              dengan fokus pada pemahaman kebutuhan pengguna, pemodelan sistem, 
              serta pengembangan solusi digital yang terstruktur dan fungsional.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                View My Projects <ArrowUpRight size={17} />
              </a>
              <a href="#contact" className="button button-secondary">
                Contact Me
              </a>
            </div>

            <div className="hero-interests">
              <span><Workflow size={15} /> System Analysis</span>
              <span><BrainCircuit size={15} /> AI</span>
              <span><Code2 size={15} /> Web Development</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-wrapper">
              <img
                src={heroImg}
                alt="Profile photo"
                className="hero-photo"
              />
            </div>

            <div className="visual-decoration decoration-one" />
            <div className="visual-decoration decoration-two" />
          </div>

          <a href="#about" className="scroll-indicator">
            <ArrowDown size={16} /> Scroll to explore
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="container">
            <SectionHeading
              number="01"
              title="About Me"
              subtitle="Sedikit tentang latar belakang dan minat profesional saya."
            />

            <div className="about-grid">
              <div className="about-copy">
                <h3>
                  Menghubungkan kebutuhan pengguna dengan solusi teknologi.
                </h3>
                <p>
                  Saya merupakan fresh graduate S1 Teknik Informatika 
                  dengan ketertarikan pada analisis dan perancangan sistem informasi, 
                  teknologi Artificial Intelligence, serta pengembangan aplikasi web.
                </p>
                <p>
                  Memiliki pemahaman dalam analisis kebutuhan pengguna, perancangan alur sistem, 
                  pemodelan UML, serta pengembangan dan evaluasi model Machine Learning. 
                  Saya juga berpengalaman dalam pengembangan fitur aplikasi web dan terbiasa bekerja secara sistematis, 
                  teliti, serta berorientasi pada pemecahan masalah.
                </p>
              </div>

              <div className="about-info">
                <div className="info-card">
                  <GraduationCap size={23} />
                  <div>
                    <span>Education</span>
                    <strong>S1 Teknik Informatika</strong>
                    <p>UIN Sunan Gunung Djati Bandung</p>
                  </div>
                </div>
                <div className="info-card">
                  <BriefcaseBusiness size={23} />
                  <div>
                    <span>Experience</span>
                    <strong>Software Developer Intern</strong>
                    <p>November 2024 – Februari 2025</p>
                  </div>
                </div>
                <div className="info-card">
                  <Workflow size={23} />
                  <div>
                    <span>Professional Interests</span>
                    <strong>System Analysis · AI · Web Development</strong>
                    <p>Analisis, perancangan, dan pengembangan sistem</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <SectionHeading
              number="02"
              title="Skills & Tools"
              subtitle="Kemampuan dan teknologi yang pernah saya gunakan."
            />

            <div className="skills-grid">
              {skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <article className="skill-card" key={skill.title}>
                    <div className="skill-icon">
                      <Icon size={24} />
                    </div>
                    <h3>{skill.title}</h3>
                    <div className="skill-tags">
                      {skill.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container">
            <SectionHeading
              number="03"
              title="Experience"
              subtitle="Pengalaman pengembangan sistem dan kontribusi saya."
            />

            <article className="experience-card">
              <div className="experience-header">
                <div>
                  <span className="experience-type">
                    SOFTWARE DEVELOPMENT & SYSTEM ANALYSIS
                  </span>
                  <h3>Software Developer Intern</h3>
                  <p>
                    Jurusan Teknik Informatika, UIN Sunan Gunung Djati Bandung
                  </p>
                </div>
                <span className="experience-date">
                  Nov 2024 — Feb 2025
                </span>
              </div>

              <div className="experience-divider" />

              <h4>Inventory Management Information System</h4>
              <p className="experience-description">
                Berkontribusi dalam pengembangan sistem informasi inventaris
                dan aset berbasis web melalui analisis kebutuhan pengguna,
                pemodelan sistem menggunakan UML, implementasi fitur, serta
                pengujian fungsionalitas dan perbaikan antarmuka.
              </p>

              <h4>Key Responsibilities</h4>
              <ul className="responsibility-list">
                {experience.map((item, index) => (
                  <li key={index}>
                    <span className="bullet">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="experience-tools">
                <span>PHP</span>
                <span>CodeIgniter</span>
                <span>Draw.io</span>
                <span>Docker</span>
                <span>VS Code</span>
              </div>
            </article>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading
              number="04"
              title="Selected Projects"
              subtitle="Beberapa proyek yang akan saya tampilkan dalam portofolio."
            />

            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image-wrapper">
                    <img
                      src={project.images[0]}
                      alt={`Preview ${project.title}`}
                      className="project-image"
                    />

                    <div className="project-image-overlay">
                      <button
                        className="project-detail-button"
                        onClick={() => openProject(project)}
                      >
                        Lihat Detail
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="project-content">
                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-tools">
                      {project.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>

                    <div className="project-footer">
                      <div className="project-links">
                        {project.code && (
                          <a
                            href={project.code}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link"
                          >
                            <Code2 size={16} />
                            Code
                          </a>
                        )}

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link"
                          >
                            <ArrowUpRight size={16} />
                            Demo
                          </a>
                        )}

                        {project.documentation && (
                          <a
                            href={project.documentation}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link"
                          >
                            <FileText size={16} />
                            Documentation
                          </a>
                        )}

                        {project.design && (
                          <a
                            href={project.design}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link"
                          >
                            <LayoutDashboard size={16} />
                            Design
                          </a>
                        )}
                      </div>

                      <button
                        className="project-detail-link"
                        onClick={() => openProject(project)}
                      >
                        Detail <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {selectedProject && (
          <div
            className="project-modal-backdrop"
            onClick={closeProject}
          >
            <div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`Detail ${selectedProject.title}`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                  className="modal-close"
                  onClick={closeProject}
                  aria-label="Tutup detail proyek"
              >
                  <X size={22} />
              </button>

              <div className="modal-gallery">
                <img
                  src={selectedProject.images[activeImage]}
                  alt={`${selectedProject.title} - gambar ${activeImage + 1}`}
                  className="modal-image"
                />

                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      className="gallery-arrow gallery-prev"
                      onClick={() => changeImage(-1)}
                      aria-label="Gambar sebelumnya"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      className="gallery-arrow gallery-next"
                      onClick={() => changeImage(1)}
                      aria-label="Gambar berikutnya"
                    >
                      <ChevronRight size={24} />
                    </button>

                    <div className="gallery-indicator">
                      {activeImage + 1} / {selectedProject.images.length}
                    </div>
                  </>
                )}
              </div>

              <div className="modal-content">
                <span className="project-category">
                  {selectedProject.category}
                </span>

                <h2>{selectedProject.title}</h2>

                <p className="modal-description">
                  {selectedProject.details}
                </p>

                <h4>Tools & Technologies</h4>

                <div className="project-tools">
                  {selectedProject.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <div className="modal-actions">
                  {selectedProject.code && (
                    <a
                      href={selectedProject.code}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                    >
                      <Code2 size={17} />
                      View Code
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {selectedProject.documentation && (
                    <a
                      href={selectedProject.documentation}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                    >
                      <FileText size={16} />
                      Documentation
                    </a>
                  )}

                  {selectedProject.design && (
                    <a
                      href={selectedProject.design}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                    >
                      <LayoutDashboard size={16} />
                      Design
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-card">
              <div>
                <p className="eyebrow">LET'S CONNECT</p>
                <h2>Have a project in mind?</h2>
                <p>
                  Saya terbuka untuk berdiskusi mengenai peluang kerja,
                  kolaborasi, maupun pengembangan proyek.
                </p>
              </div>

              <div className="contact-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-light"
                >
                  <MessageCircle size={18} />
                  Send Message
                </a>
                <a
                  href="mailto:citraaulia1812@gmail.com"
                  className="contact-link"
                >
                  <Mail size={17} /> Email
                </a>
                <a
                  href="https://www.linkedin.com/in/citrlia"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  <BriefcaseBusiness size={17} /> LinkedIn
                </a>
                <a
                  href="https://github.com/citraulia"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  <Code2 size={17} /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="logo">CA<span>.</span></a>
          <p>© 2026 Citra Aulia. Dibuat dengan React.</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export default App;
