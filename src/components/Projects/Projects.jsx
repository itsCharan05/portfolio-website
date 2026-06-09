import React from "react"
import './Projects.scss';

const PROJECTS = [
    {
        title: 'GSAP Portfolio - React + GSAP',
        desc: 'Designed and built a high performance animated portfolio using React and GSAP. Implemented ScrollTrigger-based section pinning, scrubbed timelines, parallax/zoom effects, and smooth anchor navigation. Built reusable motion patterns, responsive layouts, and optimized rendering with will-change, transform-based animations, and cleanup-safe GSAP hooks for consistent behaviour across refresh/resize.',
        image: '/assets/images/portfolio-image.png',
        tags: ['React', 'GSAP', 'ScrollTrigger', 'SCSS', 'Vite'],
        links: [
            { label: "Live Demo", href: "#", icon: "" },
            { label: "Source Code", href: "#", icon: "" },
        ]
    },
    {
        title: 'Sales Performance & Customer Behaviour Dashboard',
        desc: "Built a Customer Behaviour Analysis - Dashboard. This project includes Data Preparation, Modeling & Exploratory Data Analysis (Python): Clean and transform the raw dataset for analysis, Data Analysis (SQL): Simulate business transactions, and run queries to extract insights on customer segments, loyalty, and purchase drivers and Visualization & Insights (Power BI): Build an interactive dashboard that highlights key patterns and trends, enabling stakeholders to make data-driven decisions.",
        image: "/assets/images/dashboard.png",
        tags: ["Excel", "Jupyter Notebook", "Python", 'Power BI', 'MySQL'],
        links: [
            // { label: "Live Demo", href: "#", icon: "" },
            { label: "Source Code", href: "https://github.com/itsCharan05/customer_behaviour_analysis", icon: "" },
        ]
    },
    {
        title: 'Amazon AI Recommendation System',
        desc: "Developed a modern AI-powered recommendation platform using Machine Learning, NLP, and Streamlit to deliver personalized Amazon product recommendations. Implemented a hybrid recommendation engine combining Collaborative Filtering (SVD) and Content-Based Filtering (TF-IDF) for intelligent product suggestions based on user behavior and review similarity. Designed an interactive analytics dashboard with real-time recommendations, product insights, leaderboard rankings, and dynamic data visualizations using Plotly.",
        image: "/assets/images/amazon-ai.png",
        tags: ["Excel", "Jupyter Notebook", "Python", 'ML', 'NLP', 'Streamlit', 'Numpy', 'Pandas', 'Scikit-learn', 'Plotly'],
        links: [
            { label: "Live Demo", href: "https://itscharan05-amazon-ai-recommendation-system-appapp-rw4m4s.streamlit.app/", icon: "" },
            { label: "Source Code", href: "https://github.com/itsCharan05/Amazon-AI-Recommendation-System", icon: "" },
        ]
    },
    {
        title: 'E-Commerce Price Scraper',
        desc: "Developed an end-to-end competitive price intelligence system using Python. The pipeline uses BeautifulSoup for static page parsing and Selenium for JS-rendered content, automatically collecting product prices, discounts, and ratings from e-commerce platforms. All data is stored in a structured SQLite database and analyzed for pricing trends, top discounts, and market patterns — with full CSV export for reporting.",
        image: "/assets/images/web_scraper.jpg",
        tags: ["Python", "SQLite", "Selenium", 'BeautifulSoup4', 'Pandas', 'Tabulate', 'Fake-Useragent', 'Requests'],
        links: [
            // { label: "Live Demo", href: "https://itscharan05-amazon-ai-recommendation-system-appapp-rw4m4s.streamlit.app/", icon: "" },
            { label: "Source Code", href: "https://github.com/itsCharan05/E-Commerce-Price-Scraper", icon: "" },
        ]
    },
    {
        title: 'Walmart Data Analysis',
        desc: "This project is an end-to-end data analysis solution designed to extract critical business insights from Walmart sales data. We utilize Python for data processing and analysis, SQL for advanced querying, and structured problem-solving techniques to solve key business questions. The project is ideal for data analysts looking to develop skills in data manipulation, SQL querying, and data pipeline creation.",
        image: "/assets/images/walmart.png",
        tags: ["Python", "MySQL", "Kaggle", 'Pandas', 'Numpy'],
        links: [
            // { label: "Live Demo", href: "https://itscharan05-amazon-ai-recommendation-system-appapp-rw4m4s.streamlit.app/", icon: "" },
            { label: "Source Code", href: "https://github.com/itsCharan05/Walmart_Sales_Project", icon: "" },
        ]
    }
];

export default function Projects() {
    return (
        <section className="projects" id="projects">
            <div className="sectionHeader">
                <p className="sectionKicker">04. PROJECTS</p>
                <h2 className="sectionTitle">PROJECTS</h2>
                <p className="sectionSub">
                    A selection of builds that showcase frontend motion craft and cloud-first architecture.
                </p>
            </div>

            <div className="projectsGrid">
                {PROJECTS.map((p) => {
                    return(
                        <article className="projectCard" key={p.title}>
                            <div className="projectMedia">
                                <img src={p.image} alt="" loading="lazy" />
                                <div className="projectMediaOverlay"></div>
                            </div>

                            <div className="projectBody">
                                <h3 className="projectTitle">{p.title}</h3>
                                <p className="projectDesc">{p.desc}</p>

                                <div className="projectTags">
                                    {p.tags.map((t) => (
                                        <span className="tag" key={t}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div className="projectFooter">
                                    {p.links.map((l) => (
                                        <a key={l.label} className="projectLink" href={l.href} target="_blank" rel="noreferrer">
                                            <span className="icon">{l.icon}</span>
                                            {l.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
};


