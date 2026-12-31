import Link from "next/link";
import { hotelBooking } from "@/app/data/projects";
import ArchitectureDiagram from "@/app/components/ArchitectureDiagram";
import Button from "@/app/components/Button";
import Icon from "@/app/components/Icons";
import Reveal from "@/app/components/Reveal";
import Tag from "@/app/components/Tag";

export const metadata = {
  title: `${hotelBooking.name} — Case Study | Prayash Kunwar`,
  description:
    "Case study of the Hotel Booking System: a full-stack MERN web application with role-based dashboards, booking workflows, eSewa payment verification, Cloudflare R2 storage, and Resend notifications.",
  openGraph: {
    title: `${hotelBooking.name} — Case Study | Prayash Kunwar`,
    description:
      "Role-based hotel booking platform built with React, Node.js, Express.js, MongoDB, JWT authentication, and eSewa payment verification.",
    type: "article",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${hotelBooking.name} — Case Study | Prayash Kunwar`,
    description:
      "Full-stack MERN hotel booking platform built during a web development internship at Shreeja Digital Agency.",
    images: ["/opengraph-image"],
  },
};

export default function HotelBookingCaseStudy() {
  const { caseStudy } = hotelBooking;

  return (
    <article className="case-page">
      <div className="container">
        <Link className="case-back" href="/#work">
          <Icon name="arrow-right" />
          Back to featured work
        </Link>

        <header>
          <span className="section-label">Case Study / MERN Stack</span>
          <h1 className="case-title">{hotelBooking.name}</h1>
          <p className="case-lead">{hotelBooking.oneLine}</p>
          <div className="case-meta-row">
            <p>
              <strong>Context</strong>
              {hotelBooking.context}
            </p>
            <p>
              <strong>Period</strong>
              {hotelBooking.period}
            </p>
            <p>
              <strong>Access</strong>
              {hotelBooking.access}
            </p>
          </div>
        </header>

        <div className="case-sections">
          <Reveal>
            <section className="case-section" aria-labelledby="case-problem">
              <h2 className="case-section-title" id="case-problem">
                Problem &amp; Purpose
              </h2>
              <p>{caseStudy.problem}</p>
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-overview">
              <h2 className="case-section-title" id="case-overview">
                Project Overview
              </h2>
              <p>{caseStudy.overview}</p>
              <div className="callout">{caseStudy.esewaNote}</div>
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-role">
              <h2 className="case-section-title" id="case-role">
                My Role &amp; Contributions
              </h2>
              <ul className="bullet-list">
                {caseStudy.role.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-architecture">
              <h2 className="case-section-title" id="case-architecture">
                System Architecture
              </h2>
              <ArchitectureDiagram architecture={hotelBooking.architecture} />
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-decisions">
              <h2 className="case-section-title" id="case-decisions">
                Implementation Decisions
              </h2>
              <div className="case-two-col">
                {caseStudy.decisions.map((decision) => (
                  <div className="case-challenge" key={decision.title}>
                    <h3>{decision.title}</h3>
                    <p>{decision.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-challenges">
              <h2 className="case-section-title" id="case-challenges">
                Technical Challenges &amp; Approaches
              </h2>
              <div className="case-two-col">
                {caseStudy.challenges.map((item) => (
                  <div className="case-challenge" key={item.title}>
                    <span className="mono">{item.context}</span>
                    <h3>{item.title}</h3>
                    <p>{item.challenge}</p>
                    <p>{item.approach}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-tech">
              <h2 className="case-section-title" id="case-tech">
                Technologies Used
              </h2>
              <div className="tag-list">
                {hotelBooking.techStack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="case-section" aria-labelledby="case-future">
              <h2 className="case-section-title" id="case-future">
                Future Improvements
              </h2>
              <ul className="bullet-list">
                {caseStudy.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="case-access-note">{caseStudy.accessNote}</p>
            </section>
          </Reveal>

          <div>
            <Button
              href="/#work"
              variant="secondary"
              icon="arrow-right"
              className="btn--back"
            >
              Back to portfolio
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
