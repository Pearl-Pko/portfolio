import {useEffect, useState} from "react";
import {MotionConfig, motion, useMotionValueEvent, useScroll, type Variants} from "motion/react";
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
            "Developed Nface, an active liveness verification solution for NIBSS, leveraging on-device machine learning optimised for low-end smartphones, serving over 13 financial institutions across Nigeria and processing more than 60,000 verification requests.",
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
const highlights = ["13 financial institutions", "60,000", "1,500%", "₦34 billion"];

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

const ease = [0.2, 0.7, 0.2, 1] as const;

// One reveal used everywhere: fade in and rise 16px.
const reveal: Variants = {
    hidden: {opacity: 0, y: 16},
    show: (i: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: {duration: 0.6, ease, delay: i * 0.07},
    }),
};

const inView = {
    initial: "hidden",
    whileInView: "show",
    // Fire as soon as any part of the element is on screen, whatever its height,
    // so nothing that can be seen is ever left hidden.
    viewport: {once: true, amount: "some"},
} as const;

function Highlighted({text}: {text: string}) {
    return (
        <>
            {text.split(/(13 financial institutions|60,000|1,500%|₦34 billion)/).map((part, i) =>
                highlights.includes(part) ? (
                    <strong key={i} className="font-medium text-fg">
                        {part}
                    </strong>
                ) : (
                    part
                ),
            )}
        </>
    );
}

function SectionTitle({children}: {children: string}) {
    return (
        <motion.h2
            variants={reveal}
            {...inView}
            className="mb-7 border-b border-white/14 pb-4 text-[40px] leading-[1.1] font-light tracking-[-0.02em]"
        >
            {children}
        </motion.h2>
    );
}

function Tag({children}: {children: string}) {
    return (
        <span className="rounded-full border border-white/18 px-2.5 py-[3px] text-xs leading-normal text-soft">
            {children}
        </span>
    );
}

const navLink =
    "py-2.5 text-muted bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_calc(100%_-_6px)] bg-[length:0_1px] transition-[color,background-size] duration-200 hover:bg-[length:100%_1px] hover:text-white motion-reduce:transition-colors";

function Nav() {
    const {scrollY} = useScroll();
    const [scrolled, setScrolled] = useState(false);
    useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

    return (
        <motion.nav
            className="sticky top-0 z-10 border-b bg-ink/72 backdrop-blur-[14px] backdrop-saturate-[1.4]"
            initial={false}
            animate={{borderBottomColor: scrolled ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0)"}}
            transition={{duration: 0.3}}
        >
            <div className="mx-auto flex max-w-[960px] flex-wrap items-center gap-x-8 gap-y-1 px-6 py-2">
                <a href="#about" className="shrink-0 py-2.5 text-lg">
                    Pearl Osamuede
                </a>
                <div className="flex w-full gap-3 overflow-x-auto whitespace-nowrap sm:ml-auto sm:w-auto sm:gap-6">
                    {sections.map((s) => (
                        <a key={s.id} href={`#${s.id}`} className={navLink}>
                            {s.label}
                        </a>
                    ))}
                    <a href={cvUrl} download={cvFileName} className={navLink}>
                        Resume
                    </a>
                </div>
            </div>
        </motion.nav>
    );
}

const lights = ["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"];

function TrafficLights({small = false}: {small?: boolean}) {
    return (
        <span className={`inline-flex ${small ? "gap-[7px]" : "gap-2"}`} aria-hidden="true">
            {lights.map((c) => (
                <span key={c} className={`rounded-full ${c} ${small ? "size-2.5" : "size-3"}`} />
            ))}
        </span>
    );
}

// The arrow after a link that nudges up and right when its group is hovered.
function Nudge({icon = "↗", group}: {icon?: string; group: "cta" | "row"}) {
    const hover =
        group === "cta"
            ? "group-hover/cta:translate-x-[3px] group-hover/cta:-translate-y-[3px]"
            : "group-hover/row:translate-x-[3px] group-hover/row:-translate-y-[3px]";
    return (
        <span
            aria-hidden="true"
            className={`inline-block transition-transform duration-200 motion-reduce:transform-none ${hover}`}
        >
            {icon}
        </span>
    );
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
    const prompt = <span className="text-sage">$</span>;
    const caret = cursor ? (
        <span className={done ? "text-sage animate-blink motion-reduce:animate-none" : "text-sage"}>
            ▍
        </span>
    ) : null;
    return (
        <>
            {lines.map((l, i) => {
                const last = i === lines.length - 1;
                if (l.cmd !== undefined) {
                    const text = last && typed !== undefined ? l.cmd.slice(0, typed) : l.cmd;
                    return (
                        <div key={i}>
                            {prompt} <span className="text-fg">{text}</span>
                            {last && !done ? caret : null}
                        </div>
                    );
                }
                return (
                    <div key={i} className="text-muted">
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

    return (
        // A hidden full copy reserves the final height so the page doesn't jump while typing.
        <div className="grid">
            <div className="invisible col-start-1 row-start-1" aria-hidden="true">
                <TerminalLines lines={terminalLines} done cursor={false} />
            </div>
            <div className="col-start-1 row-start-1">
                <TerminalLines
                    lines={terminalLines.slice(0, count)}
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
        <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease, delay: 0.2}}
            className="relative min-w-0 flex-[1_1_380px] overflow-hidden rounded-xl border border-white/10 bg-term"
        >
            <div className="relative flex items-center bg-bar px-3.5 py-2.5">
                <TrafficLights />
                <span className="pointer-events-none absolute inset-x-0 text-center text-xs text-muted">
                    pearl@portfolio: ~
                </span>
            </div>
            <pre className="m-0 overflow-x-auto px-[22px] py-5 font-mono text-sm leading-[1.7] whitespace-pre max-[560px]:p-4 max-[560px]:text-[12.5px]">
                <TerminalTyper />
            </pre>
        </motion.div>
    );
}

const label = "text-xs tracking-[0.06em] uppercase text-sage";

const ctaClass =
    "group/cta inline-block rounded-full border border-white/22 px-5 py-2.5 text-[15px] text-fg transition-colors duration-150 hover:bg-fg hover:text-ink";

function Showcase({work}: {work: (typeof selectedWork)[number]}) {
    return (
        <motion.article
            variants={reveal}
            {...inView}
            className="rounded-3xl bg-panel p-[clamp(28px,4vw,56px)] transition-colors duration-150 hover:bg-panel-hover"
        >
            <div className="text-[13px] tracking-[0.06em] text-sage uppercase">{work.meta}</div>
            <h3 className="mt-3 text-[clamp(40px,6vw,64px)] leading-none font-light tracking-[-0.02em] text-fg">
                {work.client}
            </h3>
            <p className="mt-3.5 text-lg text-muted">{work.summary}</p>

            <a
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/shot my-8 block overflow-hidden rounded-[14px] bg-bar"
                aria-label={`${work.client} live site`}
            >
                <div className="flex h-7 items-center gap-3 bg-bar px-3 text-xs text-faint">
                    <TrafficLights small />
                    <span>{work.domain}</span>
                </div>
                <img
                    src={work.image}
                    alt={`${work.client} website`}
                    loading="lazy"
                    className="block aspect-[16/8] w-full object-cover object-top transition-transform duration-[400ms] ease-soft group-hover/shot:scale-[1.02] motion-reduce:transform-none"
                />
            </a>

            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-10 max-sm:grid-cols-1 max-sm:gap-6">
                <div>
                    <div className={`mb-2 ${label}`}>Challenge</div>
                    <p className="text-lg leading-[1.6] font-light text-soft">{work.challenge}</p>
                </div>
                <div>
                    <div className={`mb-2 ${label}`}>Solution</div>
                    <p className="text-lg leading-[1.6] font-light text-soft">{work.solution}</p>
                </div>
            </div>

            <CardFoot stack={work.stack} href={work.link} cta="View live site" />
        </motion.article>
    );
}

function CardFoot({stack, href, cta}: {stack: string[]; href: string; cta: string}) {
    return (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <span className="text-sm text-dim">{stack.join(" / ")}</span>
            <a href={href} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                {cta} <Nudge group="cta" />
            </a>
        </div>
    );
}

function Contact() {
    return (
        <section id="contact">
            <SectionTitle>Contact</SectionTitle>
            <motion.p
                variants={reveal}
                {...inView}
                className="mb-6 text-[clamp(28px,4vw,40px)] leading-[1.2] font-light tracking-[-0.02em] text-fg"
            >
                Get in touch.
            </motion.p>
            <div className="border-t border-white/14">
                {contactRows.map((row, i) => {
                    const external = row.href.startsWith("http");
                    return (
                        <motion.a
                            key={row.label}
                            variants={reveal}
                            {...inView}
                            custom={i}
                            href={row.href}
                            className="group/row flex items-baseline justify-between gap-4 border-b border-white/14 py-[22px] max-[560px]:flex-col max-[560px]:items-start max-[560px]:gap-1"
                            {...(row.label === "Resume" ? {download: cvFileName} : {})}
                            {...(external ? {target: "_blank", rel: "noopener noreferrer"} : {})}
                        >
                            <span className="text-xs font-medium tracking-[0.08em] text-sage uppercase">
                                {row.label}
                            </span>
                            <span className="text-[clamp(22px,3vw,28px)] font-light tracking-[-0.01em] text-fg decoration-1 underline-offset-[6px] transition-colors duration-200 group-hover/row:text-white group-hover/row:underline">
                                {row.value}
                                <span className="ml-2 inline-block">
                                    <Nudge icon={row.icon} group="row" />
                                </span>
                            </span>
                        </motion.a>
                    );
                })}
            </div>
            <div className="mt-12 flex flex-wrap justify-between gap-3 text-sm text-muted">
                <span>© 2026 Pearl Osamuede</span>
                <a href="#top" className="text-muted hover:text-white hover:underline">
                    Back to top ↑
                </a>
            </div>
        </section>
    );
}

export default function App() {
    const years = new Date().getFullYear() - 2023;
    return (
        <MotionConfig reducedMotion="user">
            <div id="top" className="relative overflow-x-clip">
                <Nav />
                <div className="relative mx-auto flex max-w-[960px] flex-col gap-[72px] px-6 pt-[120px] pb-24">
                    <section id="about" className="relative flex flex-wrap items-center gap-14">
                        <div
                            className="hero-grid pointer-events-none absolute -top-[120px] -bottom-12 left-1/2 w-screen -translate-x-1/2"
                            aria-hidden="true"
                        />
                        <motion.div
                            variants={{hidden: {}, show: {transition: {staggerChildren: 0.09}}}}
                            initial="hidden"
                            animate="show"
                            className="relative min-w-0 flex-[1_1_420px]"
                        >
                            <motion.h1
                                variants={reveal}
                                className="text-[clamp(48px,7vw,88px)] leading-none font-light tracking-[-0.02em]"
                            >
                                Pearl Osamuede
                            </motion.h1>
                            <motion.p variants={reveal} className="mt-4 text-lg text-muted">
                                Backend software engineer
                            </motion.p>
                            <div className="mt-8 text-[clamp(19px,4.5vw,23px)] leading-[1.45] font-light text-[#e5e5e5]">
                                <motion.p variants={reveal}>
                                    I build reliable backend systems and distributed applications,
                                    with over {years} years of software engineering experience.
                                </motion.p>
                                <motion.p variants={reveal} className="mt-2.5">
                                    My work spans financial technology, including payments, lending,
                                    and investment platforms, using technologies like Node.js,
                                    NestJS, Python, PostgreSQL, and AWS.
                                </motion.p>
                            </div>
                        </motion.div>
                        <Terminal />
                    </section>

                    <section id="experience">
                        <SectionTitle>Experience</SectionTitle>
                        <div className="flex flex-col">
                            {jobs.map((job, i) => (
                                <motion.article
                                    key={job.company}
                                    variants={reveal}
                                    {...inView}
                                    custom={i}
                                    className="grid grid-cols-[200px_minmax(0,1fr)] gap-8 border-t border-white/10 py-10 first:border-t-0 first:pt-2 max-sm:grid-cols-1 max-sm:gap-2"
                                >
                                    <div className="pt-3 text-[13px] tracking-[0.06em] text-sage uppercase max-sm:pt-0">
                                        {job.dates}
                                    </div>
                                    <div>
                                        <h3 className="text-[clamp(28px,4vw,40px)] leading-[1.15] font-light tracking-[-0.02em] text-fg">
                                            {job.company}
                                        </h3>
                                        <div className="mt-1.5 text-[17px] text-muted">{job.title}</div>
                                        <ul className="mt-5 flex flex-col gap-3">
                                            {job.bullets.map((b) => (
                                                <li
                                                    key={b}
                                                    className="relative pl-[22px] text-[17px] leading-[1.7] font-light text-soft before:absolute before:top-[0.85em] before:left-0 before:h-px before:w-2.5 before:bg-sage before:content-['']"
                                                >
                                                    <Highlighted text={b} />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </section>

                    <section id="selected-work">
                        <SectionTitle>Selected work</SectionTitle>
                        <div className="flex flex-col gap-12">
                            {selectedWork.map((w) => (
                                <Showcase key={w.client} work={w} />
                            ))}
                        </div>
                    </section>

                    <section id="projects">
                        <SectionTitle>Projects</SectionTitle>
                        <div
                            className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6 max-[400px]:grid-cols-1"
                        >
                            {projects.map((p, i) => (
                                <motion.article
                                    key={p.name}
                                    variants={reveal}
                                    {...inView}
                                    custom={i}
                                    className="flex flex-col rounded-[20px] bg-panel p-8 transition-colors duration-150 hover:bg-panel-hover max-[400px]:p-6"
                                >
                                    <h3 className="text-[clamp(28px,3.5vw,34px)] leading-[1.1] font-light tracking-[-0.02em] wrap-anywhere text-fg">
                                        {p.name}
                                    </h3>
                                    <p className="mt-4 flex-1 text-[17px] leading-[1.6] font-light text-soft">
                                        {p.description}
                                    </p>
                                    <CardFoot stack={p.tech} href={p.href} cta="View code" />
                                </motion.article>
                            ))}
                        </div>
                    </section>

                    <section id="skills">
                        <SectionTitle>Skills</SectionTitle>
                        <div className="flex flex-col gap-3.5">
                            {skills.map((s, i) => (
                                <motion.div
                                    key={s.group}
                                    variants={reveal}
                                    {...inView}
                                    custom={i}
                                    className="grid grid-cols-[140px_1fr] gap-4 max-[560px]:grid-cols-1 max-[560px]:gap-1"
                                >
                                    <div className="text-muted">{s.group}</div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {s.items.map((item) => (
                                            <Tag key={item}>{item}</Tag>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    <Contact />
                </div>
            </div>
        </MotionConfig>
    );
}
