const projects = [
    {
        title: 'Lab Share',
        intro: 'Peer-to-Peer File Transfer Application',
        description: 'A Windows-based peer-to-peer file transfer application developed in C using Winsock. It uses TCP socket communication to host sessions and connect peers, focusing on networking fundamentals, socket programming, and reliable data communication. Currently an early networking prototype, with file transfer on the roadmap.',
        screenshot: '',
        technologies: [
            { name: 'C', icon: 'imgs/c-program-icon.svg' },
            { name: 'Winsock' },
            { name: 'TCP/IP' },
            { name: 'Windows API' }
        ],
        github: 'https://github.com/burneybuilds/lab_share',
        demo: ''
    },
    {
        title: 'Sankalp',
        intro: 'AI-Powered Infrastructure Risk Intelligence Platform',
        description: 'A full-stack web application for monitoring government infrastructure projects, identifying cost, schedule, and execution risks early, and giving officials AI-driven insights. Built for Smart India Hackathon 2026 with role-based access, project monitoring, analytics, risk mapping, and an AI assistant.',
        screenshot: '',
        technologies: [
            { name: 'React' },
            { name: 'TypeScript', icon: 'imgs/typescript-svgrepo-com.svg' },
            { name: 'FastAPI' },
            { name: 'SQLAlchemy' },
            { name: 'SQLite' },
            { name: 'JWT' }
        ],
        github: 'https://github.com/burneybuilds/govrisk',
        demo: ''
    },
    {
        title: 'PocketDex',
        intro: 'Terminal-Based Pokedex',
        description: 'A Python terminal application that retrieves live Pokemon data from PokeAPI and presents it through a clean Textual and Rich interface. Built as a modular, tested package with a command-line entry point and published on PyPI.',
        screenshot: 'imgs/pocket_dex.png',
        technologies: [
            { name: 'Python', icon: 'imgs/language-python-svgrepo-com.svg' },
            { name: 'Textual' },
            { name: 'Rich' },
            { name: 'Requests' },
            { name: 'Pytest' },
            { name: 'PokeAPI' }
        ],
        github: 'https://github.com/burneybuilds/PocketDex',
        demo: 'https://pypi.org/project/pocket-dex/'
    },
    {
        title: 'PARIKSHAN',
        intro: 'AI-Assisted Infrastructure Risk Analysis',
        description: 'An AI-powered predictive analytics and early-warning system built on synthetic PAIMANA-style infrastructure data. It ranks projects by predicted cost and schedule risk, explains the drivers with SHAP reason codes, and includes a local, tool-grounded LLM assistant that never invents numbers.',
        screenshot: '',
        technologies: [
            { name: 'Python', icon: 'imgs/language-python-svgrepo-com.svg' },
            { name: 'Streamlit' },
            { name: 'scikit-learn' },
            { name: 'XGBoost' },
            { name: 'SHAP' },
            { name: 'Ollama' }
        ],
        github: 'https://github.com/burneybuilds/govrisk/tree/main/PARIKSHAN-ship',
        demo: ''
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav__link');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });

            if (link.classList.contains('nav__link')) {
                navLinks.forEach((item) => {
                    item.classList.remove('is-active');
                    item.removeAttribute('aria-current');
                });

                link.classList.add('is-active');
                link.setAttribute('aria-current', 'page');
            }
        });
    });

    const projectView = document.querySelector('.project');
    const previewImage = document.getElementById('project-image');
    const previewEmpty = document.getElementById('project-empty');
    const projectTitle = document.getElementById('project-title');
    const projectIntro = document.getElementById('project-intro');
    const projectDescription = document.getElementById('project-description');
    const techStack = document.getElementById('tech-stack');
    const githubLink = document.getElementById('project-github');
    const prevProject = document.getElementById('prev-project');
    const nextProject = document.getElementById('next-project');

    if (projectView && previewImage && previewEmpty && projectTitle && projectIntro && projectDescription && techStack && githubLink && prevProject && nextProject) {
        let currentProject = 0;

        projects.forEach((project) => {
            if (!project.screenshot) return;

            const image = new Image();
            image.src = project.screenshot;
        });

        const renderTechStack = (technologies) => {
            techStack.replaceChildren();

            technologies.forEach((technology) => {
                const item = document.createElement('li');
                item.className = 'tech-box';
                item.title = technology.name;

                if (technology.icon) {
                    const icon = document.createElement('img');
                    icon.className = 'tech-box__icon';
                    icon.src = technology.icon;
                    icon.alt = technology.name;
                    item.appendChild(icon);
                } else {
                    const label = document.createElement('span');
                    label.className = 'tech-box__label';
                    label.textContent = technology.name;
                    item.appendChild(label);
                }

                techStack.appendChild(item);
            });
        };

        const fadeProject = () => {
            if (prefersReducedMotion) return;

            projectView.animate(
                [
                    { opacity: 0 },
                    { opacity: 1 }
                ],
                {
                    duration: 240,
                    easing: 'ease-out'
                }
            );
        };

        const renderProject = () => {
            const project = projects[currentProject];

            projectTitle.textContent = project.title;
            projectIntro.textContent = project.intro;
            projectDescription.textContent = project.description;
            renderTechStack(project.technologies);

            if (project.github) {
                githubLink.href = project.github;
                githubLink.hidden = false;
            } else {
                githubLink.removeAttribute('href');
                githubLink.hidden = true;
            }

            if (project.screenshot) {
                previewImage.src = project.screenshot;
                previewImage.alt = `${project.title} screenshot`;
                previewImage.hidden = false;
                previewEmpty.hidden = true;
                previewEmpty.textContent = '';
            } else {
                previewImage.removeAttribute('src');
                previewImage.alt = '';
                previewImage.hidden = true;
                previewEmpty.hidden = false;
                previewEmpty.textContent = `${project.title} screenshot not available`;
            }

            fadeProject();
        };

        const goToProject = (step) => {
            currentProject = (currentProject + step + projects.length) % projects.length;
            renderProject();
        };

        prevProject.addEventListener('click', () => goToProject(-1));
        nextProject.addEventListener('click', () => goToProject(1));

        document.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goToProject(-1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                goToProject(1);
            }
        });

        renderProject();
    }
});
