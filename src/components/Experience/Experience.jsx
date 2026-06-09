import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Experience.scss";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
    {
        date: "NOV 2022 - JUN 2025",
        title: "Bachelor of Computer Science",
        org: "Sri Guru Tegh Bahadur Khalsa College, University of Delhi",
        desc:
            "Completed a Bachelor's degree in Computer Science with CGPA 7.5/10. Core coursework: DSA, Operating Systems, DBMS, Computer Networks, AI, ML and Software Engineering."
    },
    {
        date: "AUG 2024 - NOV 2024",
        title: "Graphic Designing Internship",
        org: "Curiex Solutions Pvt. Ltd.",
        desc:
            "During my internship at Curiex Solutions Pvt. Ltd., I gained hands-on experience in graphic design and contributed to various projects, enhancing my creativity and understanding of industry practices."
    },
    {
        date: "JAN 2026 - APR 2026",
        title: "Data Analyst Intern",
        org: "Unified Mentor Pvt. Ltd.",
        desc:
            "Contributed as a Data Analyst Intern at Unified Mentor Pvt. Ltd. Used SQL and Python to extract and analyze data, improving reporting efficiency and strengthening business insights for cross-functional teams."
    },
];

export default function Experience() {
    const sectionRef = useRef(null);
    const timelineRef = useRef(null);
    const linefillRef = useRef(null);

    useGSAP(() => {
        const root = sectionRef.current;
        const wrap = timelineRef.current;
        const items = gsap.utils.toArray(".tl-item", wrap);

        items.forEach((item) => {
            const card = item.querySelector(".tl-card");
            const dot = item.querySelector(".tl-dot");

            gsap.set(card, { opacity: 0.18, y: 60, filter: "blur(10px)" });
            gsap.set(dot, { scale: 0.9, opacity: 0.55 });
        });

        gsap.set(linefillRef.current, { scaleY: 0, transformOrigin: "top" });
        gsap.to(linefillRef.current, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
                trigger: wrap,
                start: "top 60%",
                end: "bottom 60%",
                scrub: true,
            },
        });

        items.forEach((item) => {
            const card = item.querySelector(".tl-card");
            const dot = item.querySelector(".tl-dot");

            ScrollTrigger.create({
                trigger: item,
                start: "top 55%",
                end: "bottom 45%",
                onToggle: (self) => {
                    if (self.isActive) {
                        gsap.to(card, {
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                            duration: 0.9,
                            ease: "power3.out",
                        });
                        gsap.to(dot, {
                            scale: 1,
                            opacity: 1,
                            duration: 0.4,
                            ease: "power3.out",
                        });
                        item.classList.add("is-active");
                    } else {
                        gsap.to(card, {
                            opacity: 0.18,
                            y: 60,
                            filter: "blur(10px)",
                            duration: 0.7,
                            ease: "power3.out"
                        });
                        gsap.to(dot, {
                            scale: 0.9,
                            opacity: 0.55,
                            duration: 0.35,
                            ease: "power3.out",
                        });
                        item.classList.remove("is-active");
                    }
                },
            });
        });
        ScrollTrigger.refresh();
    }, { scope: sectionRef });
    return (
        <section ref={sectionRef} className="journey" id="timeline">
            <div className="journey-hero">
                <p className="journey-kicker">02.JOURNEY</p>
                <h2 className="journey-title">PROFESSIONAL PATH</h2>
                <p className="journey-sub">
                    A timeline of key milestones in my academic and professional journey, showcasing my growth and development in the field of computer science.
                </p>
            </div>
            <div className="timeline" ref={timelineRef}>
                <div className="timeline-line">
                    <span className="timeline-line-bg"></span>
                    <span className="timeline-line-fill" ref={linefillRef}></span>
                </div>

                {TIMELINE.map((t, i) => {
                    const side = i % 2 === 0 ? "left" : "right";
                    return (
                        <div className={`tl-item${side}`} key={`${t.date}-${i}`}>

                            {/* LEFT SIDE */}
                            <div className="tl-side tl-left">
                                {side === "left" ? (
                                    <article className="tl-card">
                                        <div className="tl-date">{t.date}</div>
                                        <h3 className="tl-h">{t.title}</h3>
                                        <div className="tl-org">{t.org}</div>
                                        <p className="tl-desc">{t.desc}</p>
                                    </article>
                                ) : null}
                            </div>

                            {/* CENTER DOT */}
                            <div className="tl-center">
                                <span className="tl-dot" aria-hidden="true"></span>
                            </div>

                            {/* RIGHT SIDE */}
                            <div className="tl-side tl-right">
                                {side === "right" ? (
                                    <article className="tl-card">
                                        <div className="tl-date">{t.date}</div>
                                        <h3 className="tl-h">{t.title}</h3>
                                        <div className="tl-org">{t.org}</div>
                                        <p className="tl-desc">{t.desc}</p>
                                    </article>
                                ) : null}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};









