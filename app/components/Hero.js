"use client";

import Image from "next/image";
 

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">
        <h3>Hello, I'm</h3>

        <h1>
          Prayash <span>Kunwar</span>
        </h1>

        <h2>MERN Stack Developer</h2>

        <p>
          I am currently studying the 4th Semester of Bachelor of Science in
          Computer Science and Information Technology (BSc.CSIT). I enjoy
          building responsive and modern web applications using the MERN Stack.
        </p>

        <div className="hero-buttons">
          <a href="#projects">
            <button className="btn">View Projects</button>
          </a>

          <a href="/resume.pdf" target="_blank">
            <button className="btn-outline">Download CV</button>
          </a>
        </div>
      </div>

      <div className="hero-right">
             <Image
       src="/profile.jpg"
       alt="Prayash Kunwar"
       width={350}
       height={350}
       priority
     />

      </div>

    </section>
  );
}