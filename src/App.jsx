
import { useEffect, useRef, useState } from "react";
import "./App.css";

const apps = [
    { id: "skills", title: "Skills", image: "/icons/programming.webp", x: 5, y: 15 },
    { id: "projects", title: "Projects", image: "/icons/folder.webp", x: 84, y: 15 },
    { id: "experience", title: "Experience", image: "/icons/window.webp", x: 5, y: 42 },
    { id: "education", title: "Education", image: "/icons/earth.webp", x: 84, y: 42 },
    { id: "certificates", title: "Certificates", image: "/icons/booster.webp", x: 5, y: 69 },
    { id: "resume", title: "Resume", image: "/icons/launch.webp", x: 84, y: 69 },
];

const skillGroups = [
    { title: "Programming", items: ["Java", "Python", "SQL"] },
    { title: "Backend Development", items: ["Spring Boot", "REST APIs", "OOP", "Hibernate"] },
    { title: "Frontend Development", items: ["React", "JavaScript", "HTML", "CSS"] },
    { title: "Database & Tools", items: ["MySQL", "Git", "GitHub", "IntelliJ IDEA"] },
];

const projects = [
    {
        title: "Student Management System",
        description:
            "A Core Java CRUD application with student registration, searching, updating, deleting, and input validation.",
        technologies: ["Java", "OOP", "Collections"],
        status: "Completed",
    },
    {
        title: "JobTrack AI",
        description:
            "A job application tracking platform with a Spring Boot backend and React frontend.",
        technologies: ["Java", "Spring Boot", "React"],
        status: "In Development",
    },
    {
        title: "Real-Time Chat Application",
        description:
            "A Java backend project focused on real-time communication.",
        technologies: ["Java", "Backend Development"],
        status: "Planned",
    },
];

// From Uiverse.io by BlackisPlay
// https://uiverse.io/BlackisPlay/nervous-panda-86
// MIT License, Copyright (c) BlackisPlay

function BlackHoleLoader() {
    return (
        <div className="blackhole-loader-content">
            <div className="blackhole-planets">
                <div className="blackhole-trail blackhole-trail-1" />
                <div className="blackhole-trail blackhole-trail-2" />
                <div className="blackhole-trail blackhole-trail-3" />
                <div className="blackhole-planet" />
                <div className="blackhole-star" />
                <div className="blackhole-star-shadow" />
                <div className="blackhole-disk blackhole-disk-2" />
                <div className="blackhole-center" />
                <div className="blackhole-disk blackhole-disk-1" />
            </div>

            <p className="blackhole-loader-title">
                SUJAY CHIDAMBARAM C S...
            </p>

            <p className="blackhole-loader-subtitle">
                Welcome To The Celestial Universe...
            </p>
        </div>
    );
}

function SocialIcon({ type }) {
    if (type === "github") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                />
            </svg>
        );
    }

    if (type === "linkedin") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M5.2 3.4a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9.5h3.8v11.2H3.3V9.5Zm6.1 0H13v1.5h.05c.5-.9 1.75-1.9 3.6-1.9 3.85 0 4.56 2.53 4.56 5.82v5.78h-3.8v-5.12c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7v5.21H9.4V9.5Z"
                />
            </svg>
        );
    }

    if (type === "instagram") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                />
                <circle
                    cx="12"
                    cy="12"
                    r="4.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                />
                <circle
                    cx="17.6"
                    cy="6.7"
                    r="1.25"
                    fill="currentColor"
                />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
                x="2.5"
                y="4.5"
                width="19"
                height="15"
                rx="2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
            <path
                d="m3.5 6 8.5 7 8.5-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
        </svg>
    );
}

function SocialDock() {
    const links = [
        {
            type: "github",
            url: "https://github.com/SujayChidambaram",
            label: "GitHub",
        },
        {
            type: "linkedin",
            url: "https://www.linkedin.com/in/sujaychidambaramcs/",
            label: "LinkedIn",
        },
        {
            type: "instagram",
            url: "https://www.instagram.com/sujaybuilds/",
            label: "Instagram",
        },
        {
            type: "email",
            url: "mailto:sujaychidambaram028@gmail.com",
            label: "Email",
        },
    ];

    return (
        <nav className="social-dock" aria-label="Social links">
            {links.map((link) => (
                <a
                    key={link.type}
                    className={`social social-${link.type}`}
                    href={link.url}
                    aria-label={link.label}
                    target={link.type === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                >
                    <SocialIcon type={link.type} />
                </a>
            ))}
        </nav>
    );
}

function WindowContent({ id }) {
    if (id === "skills") {
        return (
            <>
                <p className="eyebrow">TECHNICAL EXPERTISE</p>
                <h2>Skills</h2>
                <p className="lead">
                    Technologies and tools I use to build software.
                </p>

                <div className="skill-grid">
                    {skillGroups.map((group) => (
                        <section className="skill-group" key={group.title}>
                            <h3>{group.title}</h3>
                            <div className="pills">
                                {group.items.map((item) => (
                                    <span key={item}>{item}</span>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </>
        );
    }

    if (id === "projects") {
        return (
            <>
                <p className="eyebrow">SELECTED WORK</p>
                <h2>Projects</h2>
                <p className="lead">
                    Projects I have built and am developing.
                </p>

                <div className="project-list">
                    {projects.map((project) => (
                        <article className="project-item" key={project.title}>
                            <div className="project-heading">
                                <h3>{project.title}</h3>
                                <span className="status">
                                    {project.status}
                                </span>
                            </div>

                            <p>{project.description}</p>

                            <div className="pills">
                                {project.technologies.map((technology) => (
                                    <span key={technology}>
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </>
        );
    }

    if (id === "experience") {
        return (
            <>
                <p className="eyebrow">PROFESSIONAL JOURNEY</p>
                <h2>Experience</h2>
                <p className="lead">
                    My professional experience and learning journey.
                </p>

                <div className="empty-panel">
                    <h3>Experience</h3>
                    <p>
                        Add your verified internships, organization names,
                        dates, and responsibilities here.
                    </p>
                </div>
            </>
        );
    }

    if (id === "education") {
        return (
            <>
                <p className="eyebrow">ACADEMIC BACKGROUND</p>
                <h2>Education</h2>

                <div className="education-item">
                    <span className="education-symbol">🎓</span>

                    <div>
                        <h3>
                            B.Tech — Artificial Intelligence &amp; Data Science
                        </h3>
                        <p>Mahendra Engineering College</p>
                        <p>CGPA : 8.56</p>
                        <p>Third Year · Expected Graduation: 2028</p>
                    </div>
                </div>
            </>
        );
    }

    if (id === "certificates") {
        return (
            <>
                <p className="eyebrow">CONTINUOUS LEARNING</p>
                <h2>Certificates</h2>
                <p className="lead">
                    Certifications, workshops, and achievements.
                </p>

                <div className="empty-panel">
                    <h3>Achievements</h3>
                    <p>
                        Add your completed and verified certifications here.
                    </p>
                </div>
            </>
        );
    }

    if (id === "resume") {
        return (
            <>
                <p className="eyebrow">CAREER PROFILE</p>
                <h2>Resume</h2>
                <p className="lead">
                    My education, technical skills, and projects.
                </p>

                <div className="resume-item">
                    <span className="resume-symbol">📄</span>

                    <div>
                        <h3>Sujay — Resume</h3>
                        <p>PDF Document</p>
                    </div>
                </div>

                <div className="resume-actions">
                    <a
                        href="/Sujay-Resume.pdf"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Preview Resume ↗
                    </a>

                    <a href="/Sujay-Resume.pdf" download>
                        Download Resume ↓
                    </a>
                </div>
            </>
        );
    }

    return null;
}

function getInitialPositions() {
    const defaults = Object.fromEntries(
        apps.map((app) => [
            app.id,
            { x: app.x, y: app.y },
        ])
    );

    try {
        const saved = localStorage.getItem(
            "sujay-desktop-app-positions"
        );

        return saved
            ? { ...defaults, ...JSON.parse(saved) }
            : defaults;
    } catch {
        return defaults;
    }
}

export default function App() {
    const [showLoader, setShowLoader] = useState(true);
    const [loaderFading, setLoaderFading] = useState(false);
    const [positions, setPositions] = useState(getInitialPositions);
    const [activeId, setActiveId] = useState(null);
    const [draggingId, setDraggingId] = useState(null);
    const [topIcon, setTopIcon] = useState(null);
    const [photoPosition, setPhotoPosition] = useState({ x: 0, y: 0 });
    const [windowPosition, setWindowPosition] = useState(null);
    const [minimized, setMinimized] = useState(false);

    const portraitPhotos = [
        "/Sj-Yellow.png",
        "/Sj-Green.png",
        "/Sj-IronMan.png",
    ];

    const [portraitIndex, setPortraitIndex] = useState(0);

    const stageRef = useRef(null);
    const dragRef = useRef(null);
    const windowDragRef = useRef(null);
    const movedRef = useRef(false);

    const activeApp = apps.find((app) => app.id === activeId);

    useEffect(() => {
        const fadeTimer = setTimeout(
            () => setLoaderFading(true),
            3600
        );

        const removeTimer = setTimeout(
            () => setShowLoader(false),
            4100
        );

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(
                "sujay-desktop-app-positions",
                JSON.stringify(positions)
            );
        } catch {
            // Local storage is optional.
        }
    }, [positions]);

    function handlePortraitMouseMove(event) {
        if (
            window.innerWidth <= 700 ||
            activeId ||
            draggingId
        ) {
            return;
        }

        setPhotoPosition({
            x: (event.clientX / window.innerWidth - 0.5) * 18,
            y: (event.clientY / window.innerHeight - 0.5) * 14,
        });
    }

    function changePortrait() {
        setPortraitIndex(
            (current) => (current + 1) % portraitPhotos.length
        );
    }

    function startAppDrag(event, app) {
        // Mobile: disable dragging. Tapping still opens the app.
        if (window.innerWidth <= 700) {
            setTopIcon(app.id);
            return;
        }

        if (event.button !== 0) return;

        event.stopPropagation();

        const stageRect =
            stageRef.current.getBoundingClientRect();

        const iconRect =
            event.currentTarget.getBoundingClientRect();

        event.currentTarget.setPointerCapture(event.pointerId);

        dragRef.current = {
            id: app.id,
            startX: event.clientX,
            startY: event.clientY,
            offsetX: event.clientX - iconRect.left,
            offsetY: event.clientY - iconRect.top,
            stageRect,
            width: iconRect.width,
            height: iconRect.height,
            moved: false,
        };

        movedRef.current = false;
        setTopIcon(app.id);
    }

    function moveApp(event, app) {
        const drag = dragRef.current;

        if (!drag || drag.id !== app.id) return;

        const distance = Math.hypot(
            event.clientX - drag.startX,
            event.clientY - drag.startY
        );

        if (distance > 5 && !drag.moved) {
            drag.moved = true;
            movedRef.current = true;
            setDraggingId(app.id);
        }

        if (!drag.moved) return;

        const maxX = Math.max(
            0,
            drag.stageRect.width - drag.width
        );

        const maxY = Math.max(
            0,
            drag.stageRect.height - drag.height
        );

        const x = Math.max(
            0,
            Math.min(
                maxX,
                event.clientX -
                drag.stageRect.left -
                drag.offsetX
            )
        );

        const y = Math.max(
            0,
            Math.min(
                maxY,
                event.clientY -
                drag.stageRect.top -
                drag.offsetY
            )
        );

        setPositions((current) => ({
            ...current,
            [app.id]: {
                x: (x / drag.stageRect.width) * 100,
                y: (y / drag.stageRect.height) * 100,
            },
        }));
    }

    function stopAppDrag(event, app) {
        const drag = dragRef.current;

        if (!drag || drag.id !== app.id) return;

        dragRef.current = null;
        setDraggingId(null);

        if (
            event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
            event.currentTarget.releasePointerCapture(
                event.pointerId
            );
        }

        if (drag.moved) {
            setTimeout(() => {
                movedRef.current = false;
            }, 100);
        }
    }

    function openApp(app) {
        if (movedRef.current) {
            movedRef.current = false;
            return;
        }

        setTopIcon(app.id);
        setActiveId(app.id);
        setMinimized(false);
        setWindowPosition(null);
        setPhotoPosition({ x: 0, y: 0 });
    }

    function startWindowDrag(event) {
        if (
            event.button !== 0 ||
            event.target.closest("button")
        ) {
            return;
        }

        // No window dragging on touch devices.
        if (window.innerWidth <= 700) return;

        const windowElement =
            event.currentTarget.closest(".app-window");

        if (!windowElement) return;

        const rect = windowElement.getBoundingClientRect();

        windowDragRef.current = {
            offsetX: event.clientX - rect.left,
            offsetY: event.clientY - rect.top,
        };

        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function moveWindow(event) {
        if (!windowDragRef.current) return;

        const stage =
            stageRef.current.getBoundingClientRect();

        const windowElement =
            event.currentTarget.closest(".app-window");

        if (!windowElement) return;

        const rect = windowElement.getBoundingClientRect();

        const x = Math.max(
            0,
            Math.min(
                stage.width - rect.width,
                event.clientX -
                stage.left -
                windowDragRef.current.offsetX
            )
        );

        const y = Math.max(
            0,
            Math.min(
                stage.height - rect.height,
                event.clientY -
                stage.top -
                windowDragRef.current.offsetY
            )
        );

        setWindowPosition({ x, y });
    }

    function stopWindowDrag(event) {
        windowDragRef.current = null;

        if (
            event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
            event.currentTarget.releasePointerCapture(
                event.pointerId
            );
        }
    }

    return (
        <>
            {showLoader && (
                <div
                    className={`blackhole-loader-overlay ${
                        loaderFading ? "loader-fade-out" : ""
                    }`}
                >
                    <BlackHoleLoader />
                </div>
            )}

            <main
                className="portfolio-stage"
                ref={stageRef}
                onMouseMove={handlePortraitMouseMove}
                onMouseLeave={() =>
                    setPhotoPosition({ x: 0, y: 0 })
                }
            >
                <div className="desktop-hint">
                    Drag icons anywhere · Single-click to open
                </div>

                <div className="portrait-aura" />

                <img
                    className="portrait"
                    src={portraitPhotos[portraitIndex]}
                    alt="Sujay"
                    onClick={changePortrait}
                    draggable="false"
                    style={{
                        cursor: "pointer",
                        transform: `translate(
                            calc(-50% + ${photoPosition.x}px),
                            calc(-50% + ${photoPosition.y}px)
                        )`,
                    }}
                />

                <div className="desktop-icons">
                    {apps.map((app) => {
                        const position = positions[app.id];

                        return (
                            <button
                                key={app.id}
                                type="button"
                                className={`desktop-app ${
                                    draggingId === app.id
                                        ? "is-dragging"
                                        : ""
                                } ${
                                    topIcon === app.id
                                        ? "is-active"
                                        : ""
                                }`}
                                style={{
                                    left: `${position.x}%`,
                                    top: `${position.y}%`,
                                    zIndex:
                                        topIcon === app.id ? 5 : 1,
                                }}
                                onPointerDown={(event) =>
                                    startAppDrag(event, app)
                                }
                                onPointerMove={(event) =>
                                    moveApp(event, app)
                                }
                                onPointerUp={(event) =>
                                    stopAppDrag(event, app)
                                }
                                onPointerCancel={(event) =>
                                    stopAppDrag(event, app)
                                }
                                onClick={() => openApp(app)}
                                aria-label={`Open ${app.title}`}
                            >
                                <span className="app-icon-art">
                                    <img
                                        className="app-icon-image"
                                        src={app.image}
                                        alt=""
                                        draggable="false"
                                    />
                                </span>

                                <span className="app-label">
                                    {app.title}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <SocialDock />

                {activeApp && !minimized && (
                    <section
                        className="app-window"
                        style={
                            windowPosition && window.innerWidth > 700
                                ? {
                                    left: windowPosition.x,
                                    top: windowPosition.y,
                                    transform: "none",
                                }
                                : undefined
                        }
                    >
                        <header
                            className="window-titlebar"
                            onPointerDown={startWindowDrag}
                            onPointerMove={moveWindow}
                            onPointerUp={stopWindowDrag}
                            onPointerCancel={stopWindowDrag}
                        >
                            <div className="window-controls">
                                <button
                                    type="button"
                                    className="window-close"
                                    aria-label="Close window"
                                    onClick={() => {
                                        setActiveId(null);
                                        setWindowPosition(null);
                                        setMinimized(false);
                                    }}
                                />

                                <button
                                    type="button"
                                    className="window-minimize"
                                    aria-label="Minimize window"
                                    onClick={() =>
                                        setMinimized(true)
                                    }
                                />

                                <span className="window-maximize" />
                            </div>

                            <span className="window-title">
                                {activeApp.title}
                            </span>

                            <span />
                        </header>

                        <div className="window-content">
                            <WindowContent id={activeId} />
                        </div>
                    </section>
                )}

                {minimized && activeApp && (
                    <button
                        className="restore-window"
                        type="button"
                        onClick={() => setMinimized(false)}
                    >
                        Restore {activeApp.title}
                    </button>
                )}
            </main>
        </>
    );
}
