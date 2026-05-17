import React from "react";
export default function App() {
  const skills = [
    "React.js",
    "Tailwind CSS",
    "Next.js",
    "JavaScript",
    "C++",
    "DSA",
    "MongoDB",
    "Git",
    "MySQL",
    "HTML5",
    "CSS3",
  ];

  const projects = [
  {
    title: "LearnSaathi",
    description:
      "AI-powered learning platform with chatbot support, analytics dashboards and study planners.",
    image: "/project1.png",
    live: "https://learn-saathi.vercel.app/",
    github: "https://github.com/Mdfaijan2003/LearnSaathi/tree/Dev-Kazim",
  },

  {
    title: "CivicFix",
    description:
      "Offline-first multilingual civic grievance reporting platform with admin dashboard and issue tracking.",
    image: "/project2.png",
    live: "https://mdfaijan2003.github.io/Code4Cause-SIH2025/",
    github: "https://mdfaijan2003.github.io/Code4Cause-SIH2025/",
  },
];

  return (
    <div className="bg-[#07111F] text-white min-h-screen relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] bg-orange-500/20 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-200px] left-[-150px] w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full"></div>

      {/* Sidebar */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 z-50">

        <a
          href="https://github.com/kazimalikhan10"
          className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-orange-400 hover:text-black transition duration-300 text-sm font-bold"
        >
          GH
        </a>

        <a
          href="https://www.linkedin.com/in/kazim-ali-khan-"
          className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-orange-400 hover:text-black transition duration-300 text-sm font-bold"
        >
          IN
        </a>

        <a
          href="mailto:kazimali1094@gmail.com"
          className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-orange-400 hover:text-black transition duration-300 text-sm font-bold"
        >
          @
        </a>

      </div>

      {/* Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-40">

        <div className="bg-[#0B1727]/80 backdrop-blur-2xl border border-white/10 rounded-full px-10 py-5 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.35)]">

          <div className="flex items-center gap-3">

            <div className="w-3 h-3 rounded-full bg-orange-400"></div>

            <h1 className="text-2xl font-black tracking-wide text-white">
              Kazim Ali
            </h1>

          </div>

          <div className="hidden md:flex items-center gap-12 text-[15px] font-medium text-gray-300">

            <a href="#about" className="hover:text-orange-400 transition duration-300">
              About
            </a>

            <a href="#skills" className="hover:text-orange-400 transition duration-300">
              Skills
            </a>

            <a href="#projects" className="hover:text-orange-400 transition duration-300">
              Projects
            </a>

            <a href="#contact" className="hover:text-orange-400 transition duration-300">
              Contact
            </a>

          </div>

          <button className="hidden md:block bg-orange-400 hover:bg-orange-300 transition duration-300 text-black px-6 py-3 rounded-full font-semibold shadow-xl">
            Hire Me
          </button>

        </div>

      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center px-6 pt-32">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center w-full">

          <div>

            <p className="uppercase tracking-[8px] text-orange-400 text-sm mb-6">
              Frontend Developer
            </p>

            <h1 className="text-6xl md:text-8xl font-black leading-[1.05] mb-8">
              Creating
              <br />
              modern &
              <br />
              impactful
              <br />
              experiences.
            </h1>

            <p className="text-gray-400 text-lg leading-9 max-w-2xl mb-10">
              Computer Science undergraduate passionate about building premium,
              responsive and high-performance web applications using React.js,
              Tailwind CSS and modern frontend technologies.
            </p>

            <div className="flex flex-wrap gap-5">

              <a href="#projects" 
              className="border border-white/20 hover:bg-white/10 transition duration-300 px-8 py-4 rounded-2xl font-semibold inline-block">
              View Projects
              </a>
              <a
                href="/resume.pdf"
                download
                className="border border-white/20 hover:bg-white/10 transition duration-300 px-8 py-4 rounded-2xl font-semibold inline-block"
              >
                Download Resume
              </a>

            </div>

          </div>

          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 bg-orange-400/30 blur-[120px] rounded-full"></div>

              <div className="relative w-[350px] h-[420px] md:w-[420px] md:h-[500px] rounded-[40px] overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl">

                <img
                  src="/profile.jpeg"
                  alt="profile"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* About */}
      <section id="about" className="py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-wrap items-center justify-between gap-10 mb-20">

            <h2 className="text-5xl md:text-6xl font-black">
              About Me
            </h2>

            <p className="text-gray-400 max-w-2xl text-lg leading-8">
              Strong foundation in C++, Data Structures & Algorithms and frontend engineering.
              Passionate about solving real-world problems through scalable and modern web applications.
            </p>

          </div>

          <div className="grid md:grid-cols-4 gap-8">

            {[
              ["250+", "DSA Problems"],
              ["Top 5", "SIH Team"],
              ["2+", "Projects"],
              ["7.8", "YGPA"],
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[28px] p-10 hover:-translate-y-3 transition duration-300"
              >
                <h3 className="text-5xl font-black text-orange-400 mb-4">
                  {item[0]}
                </h3>

                <p className="text-gray-400 text-lg">
                  {item[1]}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl md:text-6xl font-black text-center mb-20">
            Skills
          </h2>

          <div className="flex flex-wrap justify-center gap-6">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 backdrop-blur-xl px-8 py-5 rounded-2xl hover:bg-orange-400 hover:text-black transition duration-300 text-lg font-semibold"
              >
                {skill}
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl md:text-6xl font-black text-center mb-20">
            Featured Projects
          </h2>

          <div className="grid lg:grid-cols-2 gap-10">

            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden hover:-translate-y-3 transition duration-300 shadow-2xl"
              >

                <div className="h-[300px] overflow-hidden">
                  <img
                    src={project.image}
                    alt="project"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-10">

                  <h3 className="text-4xl font-black mb-6">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-lg leading-8 mb-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-8">

                    <span className="bg-orange-400/10 text-orange-400 px-5 py-3 rounded-xl">
                      React.js
                    </span>

                    <span className="bg-orange-400/10 text-orange-400 px-5 py-3 rounded-xl">
                      Tailwind CSS
                    </span>

                  </div>

                  <div className="flex gap-5">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-400 text-black px-6 py-3 rounded-xl font-semibold inline-block"
                    >
                      Live Demo
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-white/10 hover:bg-white/10 transition px-6 py-3 rounded-xl font-semibold inline-block"
                    >
                      GitHub
                    </a>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <h2 className="text-5xl md:text-6xl font-black mb-6">
              Let’s Work Together
            </h2>

            <p className="text-gray-400 text-lg leading-8 max-w-2xl mx-auto">
              Open to internships, collaborations and frontend development opportunities.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-14">

            {/* Left Side */}
            <div className="space-y-8">

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-8">

                <h3 className="text-3xl font-bold mb-8">
                  Contact Information
                </h3>

                <div className="space-y-6">

                  {/* Email */}
                  <a
                    href="mailto:kazimali1094@gmail.com"
                    className="flex items-center gap-5 hover:bg-white/5 p-4 rounded-2xl transition duration-300"
                  >

                    <div className="w-14 h-14 rounded-full bg-orange-400 flex items-center justify-center text-black font-bold">
                      @
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        Email
                      </p>

                      <h4 className="text-lg font-semibold">
                        kazimali1094@gmail.com
                      </h4>
                    </div>

                  </a>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/916200905205"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 hover:bg-white/5 p-4 rounded-2xl transition duration-300"
                  >

                    <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-black font-bold">
                      WA
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        WhatsApp
                      </p>

                      <h4 className="text-lg font-semibold">
                        +91 6200905205
                      </h4>
                    </div>

                  </a>
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/kazimalikhan_/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 hover:bg-white/5 p-4 rounded-2xl transition duration-300"
                  >

                    <div className="w-14 h-14 rounded-full bg-pink-500 flex items-center justify-center text-black font-bold">
                      IG
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        Instagram
                      </p>

                      <h4 className="text-lg font-semibold">
                        @kazimalikhan_
                      </h4>
                    </div>

                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/kazimalikhan10"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 hover:bg-white/5 p-4 rounded-2xl transition duration-300"
                  >

                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black font-bold">
                      GH
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        GitHub
                      </p>

                      <h4 className="text-lg font-semibold">
                        github.com/kazimalikhan10
                      </h4>
                    </div>

                  </a>

                </div>

              </div>

            </div>

            {/* Right Side */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-8">

              <h3 className="text-3xl font-bold mb-8">
                Send Message
              </h3>

              <form
                action="https://formsubmit.co/kazimali1094@gmail.com"
                method="POST"
                className="space-y-6"
              >

                {/* Disable Captcha */}
                <input
                  type="hidden"
                  name="_captcha"
                  value="false"
                />

                {/* Redirect After Submit */}
                <input
                  type="hidden"
                  name="_next"
                  value="https://kazimali-portfolio.vercel.app"
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-[#0B1727] border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-orange-400 transition"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-[#0B1727] border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-orange-400 transition"
                />

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Your Message"
                  required
                  className="w-full bg-[#0B1727] border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-orange-400 transition resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-orange-400 hover:bg-orange-300 transition duration-300 text-black py-5 rounded-2xl font-bold text-lg"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

          <div>

            <h2 className="text-2xl font-black text-orange-400 mb-2">
              Kazim Ali
            </h2>

            <p className="text-gray-400">
              Frontend Developer • React Developer • Problem Solver
            </p>

          </div>

          <div className="flex items-center gap-5">

            <a
              href="https://github.com/kazimalikhan10"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-orange-400 hover:text-black transition"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/kazim-ali-khan-"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-orange-400 hover:text-black transition"
            >
              IN
            </a>

            <a
              href="https://wa.me/916200905205"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-green-500 hover:text-black transition"
            >
              WA
            </a>

            <a
              href="https://www.instagram.com/kazimalikhan_/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-green-500 hover:text-black transition"
            >
              IG
            </a>

          </div>

        </div>

      </footer>
    </div>
  )
}