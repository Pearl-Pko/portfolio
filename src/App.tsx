import {useEffect, useState} from "react";
import routexShot from "./assets/work/routex.webp";
import bellfieldsShot from "./assets/work/bellfields.webp";
import cvUrl from "./assets/cv.pdf?url";

const cvFileName = "Pearl-Osamuede-CV.pdf";

const jobs = [
    {
        company: "Princeps Credit System Limited",
        title: "Software Engineer",
        dates: "July 2025 – Present",
        bullets: [
            "Developed Nface, an active liveness verification solution for NIBSS, leveraging on-device machine learning to perform liveness detection on edge devices while maintaining high performance on low-end hardware.",
            "Contributed to scaling Girostack's transaction volume by 1,500%, growing it to over ₦34 billion through the development and maintenance of payment infrastructure supporting secure payment processing, transaction routing, reconciliation, fraud checks, and merchant integrations.",
            "Led the development of an investment management platform, replacing manual spreadsheet-based operations with an automated system for investment tracking, interest computation and disbursement, partial and full liquidations, transaction history, and financial reporting. Improved operational efficiency, reduced manual errors, and enabled real-time portfolio visibility.",
            "Launched WhatsApp as an additional loan application channel, enabling customers to initiate and submit loan applications directly through WhatsApp conversations.",
        ],
    },
    {
        company: "Hospyta HealthCare",
        title: "Mobile Developer (Remote)",
        dates: "July 2024 – December 2025",
        bullets: [
            "Transitioned a React Native application from native Java/Swift dependencies to a fully managed Expo workflow.",
            "Led the continuous development and maintenance of the Hospyta Patient App and Doctor App, using Vonage APIs to build peer-to-peer connections between patients and doctors.",
        ],
    },
];

// Key figures shown in bold inside experience bullets.
const highlights = ["1,500%", "₦34 billion"];

function Highlighted({text}: {text: string}) {
    const parts = text.split(/(1,500%|₦34 billion)/);
    return (
        <>
            {parts.map((part, i) =>
                highlights.includes(part) ? (
                    <strong key={i} className="figure">
                        {part}
                    </strong>
                ) : (
                    part
                ),
            )}
        </>
    );
}

// Freelance / contract work, shown as project showcases.
const selectedWork: {
    client: string;
    meta: string;
    summary: string;
    domain: string;
    link: string;
    image: string;
    challenge: string;
    solution: string;
    stack: string[];
}[] = [
    {
        client: "RouteX",
        meta: "01 · Freelance · 2026",
        summary: "Backend for a corporate commute platform.",
        domain: "routexgo.co",
        link: "https://routexgo.co/",
        image: routexShot,
        challenge:
            "Companies book seats on scheduled routes for their staff. Riders need to see where their ride is and pay without friction.",
        solution:
            "I built the backend of a mass commute platform with NestJS, PostgreSQL and Socket.IO. It lets companies move their teams on shared, scheduled routes: riders book a seat, pay by wallet or card, and follow their ride live to their stop. Payments run through Paystack.",
        stack: ["NestJS", "PostgreSQL", "Prisma", "Socket.IO", "Paystack", "AWS S3"],
    },
    {
        client: "Bell Fields Apartments",
        meta: "02 · Freelance · 2026",
        summary: "Booking and PMS integration for short-let apartments.",
        domain: "bellfieldsapartments.com",
        link: "https://bellfieldsapartments.com/",
        image: bellfieldsShot,
        challenge:
            "Apartments were sold on more than one platform, and bookings weren't in sync between them.",
        solution:
            "I moved Bell Fields onto a property management system and led the migration of their bookings, so every platform they sell on now works from one source of truth. The booking platform runs on Laravel, with payments through Paystack and Giro.",
        stack: ["Laravel", "PHP", "Paystack", "Giro"],
    },
];

const projects = [
    {
        name: "Pinterest Clone",
        href: "https://github.com/Pearl-Pko/PinterestClone",
        description:
            "A basic Pinterest clone where people sign in, upload images and browse them. It's built with Next.js and a NestJS API on PostgreSQL, stores images on AWS S3, and deploys automatically with Docker and GitHub Actions.",
        tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "AWS S3", "Docker", "GitHub Actions"],
    },
    {
        name: "vite-plugin-console-pipe",
        href: "https://github.com/Pearl-Pko/vite-plugin-console-pipe",
        description:
            "A Vite plugin that streams the browser's console output and errors into the dev server terminal, so remote and headless browsers are easy to debug.",
        tech: ["TypeScript", "Vite", "WebSockets"],
    },
];

const skills = [
    {group: "Backend", items: ["Node.js", "NestJS", "Express", "FastAPI", ".NET"]},
    {group: "Languages", items: ["TypeScript", "Python", "SQL", "C++"]},
    {group: "Databases", items: ["PostgreSQL", "MongoDB"]},
    {group: "Cloud & DevOps", items: ["AWS", "Docker", "Git"]},
];

const sections = [
    {id: "about", label: "About"},
    {id: "experience", label: "Experience"},
    {id: "selected-work", label: "Selected work"},
    {id: "projects", label: "Projects"},
    {id: "skills", label: "Skills"},
    {id: "contact", label: "Contact"},
];

const muted = "#b5b5b5";
const body = "#d9d9d9";
const hairline = "1px solid rgba(255,255,255,.14)";

function SectionTitle({children}: {children: string}) {
    return (
        <h2
            className="reveal"
            style={{
                fontSize: 40,
                fontWeight: 300,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                margin: "0 0 28px",
                paddingBottom: 16,
                borderBottom: hairline,
            }}
        >
            {children}
        </h2>
    );
}

function Tag({children}: {children: string}) {
    return (
        <span
            style={{
                fontSize: 12,
                color: "#d4d4d4",
                background: "transparent",
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: 999,
                padding: "3px 10px",
                lineHeight: 1.5,
            }}
        >
            {children}
        </span>
    );
}

function Nav() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (
        <nav className={scrolled ? "site-nav scrolled" : "site-nav"}>
            <div
                className="flex flex-wrap items-center gap-x-8 gap-y-1"
                style={{maxWidth: 960, margin: "0 auto", padding: "8px 24px"}}
            >
                <a
                    href="#about"
                    className="nav-name shrink-0"
                    style={{fontSize: 18, fontWeight: 400, padding: "10px 0"}}
                >
                    Pearl Osamuede
                </a>
                <div className="flex w-full gap-3 sm:gap-6 overflow-x-auto whitespace-nowrap sm:ml-auto sm:w-auto">
                    {sections.map((s) => (
                        <a
                            key={s.id}
                            href={`#${s.id}`}
                            className="nav-link"
                            style={{padding: "10px 0"}}
                        >
                            {s.label}
                        </a>
                    ))}
                    <a
                        href={cvUrl}
                        download={cvFileName}
                        className="nav-link"
                        style={{padding: "10px 0"}}
                    >
                        Resume
                    </a>
                </div>
            </div>
        </nav>
    );
}

const lights = ["#ff5f57", "#febc2e", "#28c840"];

function TrafficLights({size = 12}: {size?: number}) {
    return (
        <span style={{display: "inline-flex", gap: size * 0.66}} aria-hidden="true">
            {lights.map((c) => (
                <span
                    key={c}
                    style={{
                        width: size,
                        height: size,
                        borderRadius: "50%",
                        background: c,
                    }}
                />
            ))}
        </span>
    );
}

const terminalLines: {cmd?: string; out?: string}[] = [
    {cmd: "whoami"},
    {out: "pearl-osamuede, backend software engineer"},
    {cmd: "cat focus.txt"},
    {out: "payments · lending · investment platforms"},
    {out: "APIs, data flows, distributed systems"},
    {cmd: "ls stack/"},
    {out: "node.js  nestjs  typescript  python"},
    {out: "postgresql  mongodb  aws  docker"},
];

function useReveal() {
    useEffect(() => {
        let frame = 0;
        const check = () => {
            frame = 0;
            const limit = window.innerHeight * 0.88;
            document
                .querySelectorAll<HTMLElement>(".reveal:not(.in)")
                .forEach((el) => {
                    // Reveal anything that has entered the viewport or been scrolled past.
                    if (el.getBoundingClientRect().top < limit) el.classList.add("in");
                });
        };
        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(check);
        };
        check();
        window.addEventListener("scroll", onScroll, {passive: true});
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);
}

function TerminalLines({
    lines,
    typed,
    done,
    cursor,
}: {
    lines: {cmd?: string; out?: string}[];
    typed?: number;
    done: boolean;
    cursor: boolean;
}) {
    const prompt = <span style={{color: "#9fb59a"}}>$</span>;
    const caret = cursor ? (
        <span className={done ? "caret caret-blink" : "caret"}>▍</span>
    ) : null;
    return (
        <>
            {lines.map((l, i) => {
                const last = i === lines.length - 1;
                if (l.cmd !== undefined) {
                    const text =
                        last && typed !== undefined ? l.cmd.slice(0, typed) : l.cmd;
                    return (
                        <div key={i}>
                            {prompt} <span style={{color: "#f2f2f2"}}>{text}</span>
                            {last && !done ? caret : null}
                        </div>
                    );
                }
                return (
                    <div key={i} style={{color: "#b5b5b5"}}>
                        {l.out}
                    </div>
                );
            })}
            {done && (
                <div>
                    {prompt} {caret}
                </div>
            )}
        </>
    );
}

function TerminalTyper() {
    const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [count, setCount] = useState(reduce ? terminalLines.length : 0);
    const [typed, setTyped] = useState<number | undefined>(undefined);
    const [done, setDone] = useState(reduce);

    useEffect(() => {
        if (reduce) return;
        let cancelled = false;
        const timers: number[] = [];
        const wait = (ms: number) =>
            new Promise<void>((resolve) => {
                timers.push(window.setTimeout(resolve, ms));
            });

        (async () => {
            setCount(0);
            setTyped(undefined);
            setDone(false);
            await wait(500);
            for (let i = 0; i < terminalLines.length; i++) {
                if (cancelled) return;
                const line = terminalLines[i];
                if (line.cmd !== undefined) {
                    if (i > 0) await wait(400);
                    setCount(i + 1);
                    for (let c = 0; c <= line.cmd.length; c++) {
                        if (cancelled) return;
                        setTyped(c);
                        await wait(45 + Math.random() * 30);
                    }
                    setTyped(undefined);
                    await wait(300);
                } else {
                    setCount(i + 1);
                    await wait(80);
                }
            }
            if (!cancelled) setDone(true);
        })();

        return () => {
            cancelled = true;
            timers.forEach((t) => window.clearTimeout(t));
        };
    }, [reduce]);

    const visible = terminalLines.slice(0, count);
    return (
        <div style={{display: "grid"}}>
            <div style={{gridArea: "1 / 1", visibility: "hidden"}} aria-hidden="true">
                <TerminalLines lines={terminalLines} done cursor={false} />
            </div>
            <div style={{gridArea: "1 / 1"}}>
                <TerminalLines
                    lines={visible}
                    typed={typed}
                    done={done}
                    cursor={!reduce || done}
                />
            </div>
        </div>
    );
}

function Terminal() {
    return (
        <div className="terminal hero-in" style={{["--d" as string]: "200ms"}}>
            <div className="terminal-bar">
                <TrafficLights />
                <span className="terminal-title">pearl@portfolio: ~</span>
            </div>
            <pre className="terminal-body">
                <TerminalTyper />
            </pre>
        </div>
    );
}

function Showcase({work}: {work: (typeof selectedWork)[number]}) {
    return (
        <article className="showcase reveal">
            <div className="showcase-meta">{work.meta}</div>
            <h3 className="showcase-title">{work.client}</h3>
            <p className="showcase-summary">{work.summary}</p>

            <a
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-shot"
                aria-label={`${work.client} live site`}
            >
                <div className="showcase-bar">
                    <TrafficLights size={10} />
                    <span>{work.domain}</span>
                </div>
                <img src={work.image} alt={`${work.client} website`} loading="lazy" />
            </a>

            <div className="showcase-cols">
                <div>
                    <div className="showcase-label">Challenge</div>
                    <p className="showcase-body">{work.challenge}</p>
                </div>
                <div>
                    <div className="showcase-label">Solution</div>
                    <p className="showcase-body">{work.solution}</p>
                </div>
            </div>

            <div className="showcase-foot">
                <span className="showcase-stack">{work.stack.join(" / ")}</span>
                <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showcase-cta"
                >
                    View live site <span className="nudge" aria-hidden="true">↗</span>
                </a>
            </div>
        </article>
    );
}

const contactRows = [
    {
        label: "Email",
        value: "pearlosa32@gmail.com",
        href: "mailto:pearlosa32@gmail.com",
        icon: "↗",
    },
    {
        label: "GitHub",
        value: "Pearl-Pko",
        href: "https://github.com/Pearl-Pko",
        icon: "↗",
    },
    {
        label: "LinkedIn",
        value: "pearl-osamuede",
        href: "https://www.linkedin.com/in/pearl-osamuede/",
        icon: "↗",
    },
    {label: "Resume", value: "Download PDF", href: cvUrl, icon: "↓"},
];

function Contact() {
    return (
        <section id="contact">
            <SectionTitle>Contact</SectionTitle>
            <p
                className="reveal"
                style={{
                    fontSize: "clamp(28px, 4vw, 40px)",
                    fontWeight: 300,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.2,
                    color: "#f2f2f2",
                    margin: "0 0 24px",
                }}
            >
                Get in touch.
            </p>
            <div style={{borderTop: hairline}}>
                {contactRows.map((row, i) => {
                    const external = row.href.startsWith("http");
                    return (
                        <a
                            key={row.label}
                            href={row.href}
                            className="contact-row reveal"
                            style={{["--d" as string]: `${i * 70}ms`}}
                            {...(row.label === "Resume" ? {download: cvFileName} : {})}
                            {...(external
                                ? {target: "_blank", rel: "noopener noreferrer"}
                                : {})}
                        >
                            <span className="contact-label">{row.label}</span>
                            <span className="contact-value">
                                {row.value}
                                <span className="contact-icon" aria-hidden="true">
                                    {row.icon}
                                </span>
                            </span>
                        </a>
                    );
                })}
            </div>
            <div className="contact-bottom">
                <span>© 2026 Pearl Osamuede</span>
                <a href="#top">Back to top ↑</a>
            </div>
        </section>
    );
}

export default function App() {
    const years = new Date().getFullYear() - 2023;
    useReveal();
    return (
        <div id="top" className="page">
            <Nav />
            <div
                style={{
                    position: "relative",
                    maxWidth: 960,
                    margin: "0 auto",
                    padding: "120px 24px 96px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 72,
                }}
            >
                <section id="about" className="hero">
                    <div className="hero-grid" aria-hidden="true" />
                    <div style={{flex: "1 1 420px", minWidth: 0}}>
                        <h1
                            className="hero-in"
                            style={{
                                fontSize: "clamp(48px, 7vw, 88px)",
                                fontWeight: 300,
                                letterSpacing: "-0.02em",
                                lineHeight: 1,
                                margin: 0,
                            }}
                        >
                            Pearl Osamuede
                        </h1>
                        <p
                            className="hero-in"
                            style={{fontSize: 18, color: muted, margin: "16px 0 0", ["--d" as string]: "90ms"}}
                        >
                            Backend software engineer
                        </p>
                        <div style={{marginTop: 32}}>
                            <p className="hero-line hero-in" style={{margin: 0, ["--d" as string]: "180ms"}}>
                                I build reliable backend systems and distributed
                                applications, with over {years} years of
                                software engineering experience.
                            </p>
                            <p className="hero-line hero-in" style={{margin: "10px 0 0", ["--d" as string]: "270ms"}}>
                                My work spans financial technology, including
                                payments, lending, and investment platforms,
                                using technologies like Node.js, NestJS, Python,
                                PostgreSQL, and AWS.
                            </p>
                        </div>
                    </div>
                    <Terminal />
                </section>

                <section id="experience">
                    <SectionTitle>Experience</SectionTitle>
                    <div className="jobs">
                        {jobs.map((job, i) => (
                            <article
                                key={job.company}
                                className="job reveal"
                                style={{["--d" as string]: `${i * 70}ms`}}
                            >
                                <div className="job-dates">{job.dates}</div>
                                <div>
                                    <h3 className="job-company">{job.company}</h3>
                                    <div className="job-title">{job.title}</div>
                                    <ul className="job-bullets">
                                        {job.bullets.map((b) => (
                                            <li key={b}>
                                                <Highlighted text={b} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="selected-work">
                    <SectionTitle>Selected work</SectionTitle>
                    <div style={{display: "flex", flexDirection: "column", gap: 48}}>
                        {selectedWork.map((w) => (
                            <Showcase key={w.client} work={w} />
                        ))}
                    </div>
                </section>

                <section id="projects">
                    <SectionTitle>Projects</SectionTitle>
                    <div className="project-grid">
                        {projects.map((p, i) => (
                            <article
                                key={p.name}
                                className="project reveal"
                                style={{["--d" as string]: `${i * 70}ms`}}
                            >
                                <h3 className="project-title">{p.name}</h3>
                                <p className="project-body">{p.description}</p>
                                <div className="showcase-foot">
                                    <span className="showcase-stack">
                                        {p.tech.join(" / ")}
                                    </span>
                                    <a
                                        href={p.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="showcase-cta"
                                    >
                                        View code{" "}
                                        <span className="nudge" aria-hidden="true">
                                            ↗
                                        </span>
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="skills">
                    <SectionTitle>Skills</SectionTitle>
                    <div style={{display: "flex", flexDirection: "column", gap: 14}}>
                        {skills.map((s, i) => (
                            <div key={s.group} className="job-row reveal" style={{["--d" as string]: `${i * 70}ms`}}>
                                <div style={{color: muted}}>{s.group}</div>
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: 6,
                                        alignItems: "center",
                                    }}
                                >
                                    {s.items.map((item) => (
                                        <Tag key={item}>{item}</Tag>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                <Contact />
            </div>
        </div>
    );
}
