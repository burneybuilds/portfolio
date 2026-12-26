document.documentElement.classList.add('js');

const projects = [
    {
        title: 'Lab Share',
        intro: 'Peer-to-Peer File Transfer Application',
        description: 'A Windows-based peer-to-peer file transfer application developed in C using Winsock. It uses TCP socket communication to host sessions and connect peers, focusing on networking fundamentals, socket programming, and reliable data communication. Currently an early networking prototype, with file transfer on the roadmap.',
        screenshot: 'imgs/lab_share.png',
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
        title: 'Site Spider',
        intro: 'CLI Web Reconnaissance Toolkit',
        description: 'A Python CLI toolkit for basic site reconnaissance, directory discovery against a built-in endpoint list, web scraping, and extracting GPS locations from image EXIF metadata. Includes an interactive menu-driven CLI and a lightweight, script-driven workflow.',
        screenshot: 'imgs/site_spider.png',
        technologies: [
            { name: 'Python', icon: 'imgs/language-python-svgrepo-com.svg' },
            { name: 'httpx' },
            { name: 'BeautifulSoup' },
            { name: 'Pillow' },
            { name: 'Rich' },
            { name: 'BrowserForge' }
        ],
        github: 'https://github.com/burneybuilds/site_spider',
        demo: ''
    },
    {
        title: 'Sankalp',
        intro: 'AI-Powered Infrastructure Risk Intelligence Platform',
        description: 'A full-stack web application for monitoring government infrastructure projects, identifying cost, schedule, and execution risks early, and giving officials AI-driven insights. Built for Smart India Hackathon 2026 with role-based access, project monitoring, analytics, risk mapping, and an AI assistant.',
        screenshot: 'imgs/sankalp.png',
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

];

const skillGroups = [
    {
        title: 'Languages',
        items: [
            { name: 'C', icon: 'imgs/c-program-icon.svg' },
            { name: 'Python', icon: 'imgs/language-python-svgrepo-com.svg' }
        ]
    },
    { title: 'Frontend', items: ['HTML', 'CSS', 'React'] },
    { title: 'Backend & APIs', items: ['FastAPI', 'SQLAlchemy', 'SQLite'] },
    { title: 'Systems & Networking', items: ['Winsock', 'TCP/IP', 'Windows API'] },
    { title: 'CLI & Libraries', items: ['Textual', 'Rich', 'Requests', 'Pytest'] }
];

const ARROW_UP = '<svg class="work-item__arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false"><path d="M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z"></path></svg>';
const ARROW_OUT = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false"><path d="M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z"></path></svg>';

const root = document.body.dataset.root === '..' ? '..' : '.';
const page = document.body.dataset.page || '';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const prefersReducedMotion = () => reducedMotionQuery.matches;
const pad2 = (value) => String(value).padStart(2, '0');
const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const idOf = (title) => slugOf(title).replace(/_/g, '-');
const techNames = (project) => project.technologies.map((tech) => tech.name);
const route = (name) => (name === 'home' ? `${root}/` : `${root}/${name}/`);
const asset = (path) => (root === '.' ? path : `${root}/${path}`);

const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
};

const createIcon = (markup) => {
    const template = document.createElement('template');
    template.innerHTML = markup.trim();
    return template.content.firstElementChild;
};

const setChildren = (container, child) => {
    container.textContent = '';
    if (child) container.appendChild(child);
};

const initClock = () => {
    const clocks = document.querySelectorAll('[data-clock]');
    if (!clocks.length) return;

    const tick = () => {
        const now = new Date();
        const text = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
        clocks.forEach((clock) => {
            clock.textContent = text;
        });
    };

    tick();
    window.setInterval(tick, 1000);
};

const renderSelectedWork = () => {
    const container = document.querySelector('[data-selected-work]');
    if (!container) return;

    const fragment = document.createDocumentFragment();

    projects.slice(0, 3).forEach((project) => {
        const href = project.demo || project.github;
        if (!href) return;

        const link = element('a', 'work-item reveal');
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', `Open ${project.title} ${project.demo ? 'demo' : 'repository'} in a new tab`);

        const main = element('div', 'work-item__main');
        main.append(
            element('h3', 'work-item__title', project.title),
            element('p', 'work-item__desc', project.intro),
            element('p', 'work-item__meta', techNames(project).join(' · '))
        );

        const aside = element('span', 'work-item__aside');
        aside.append(element('span', null, project.demo ? 'DEMO' : 'REPO'), createIcon(ARROW_UP));

        link.append(main, aside);
        fragment.appendChild(link);
    });

    setChildren(container, fragment);
};

const createPreview = (project) => {
    const preview = element('div', 'project-card__preview');
    const placeholder = () => {
        setChildren(preview, element('span', 'project-card__preview-empty', 'SCREENSHOT_NOT_AVAILABLE'));
    };

    if (!project.screenshot) {
        placeholder();
        return preview;
    }

    const image = element('img');
    image.src = asset(project.screenshot);
    image.alt = `${project.title} screenshot`;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', placeholder);
    preview.appendChild(image);
    return preview;
};

const renderProjects = () => {
    const container = document.getElementById('project-list');
    if (!container) return;

    const fragment = document.createDocumentFragment();

    projects.forEach((project, index) => {
        const primaryLink = project.demo || project.github;
        const slug = slugOf(project.title);

        const card = element('article', 'project-card reveal');
        card.id = idOf(project.title);

        const head = element('div', 'project-card__head');
        head.appendChild(element('span', 'project-card__index', `NODE_${pad2(index + 1)}`));

        if (primaryLink) {
            const command = element('a', 'project-card__command', `./${slug}.sh`);
            command.href = primaryLink;
            command.target = '_blank';
            command.rel = 'noopener noreferrer';
            command.setAttribute('aria-label', `Open ${project.title} in a new tab`);
            head.appendChild(command);
        } else {
            head.appendChild(element('span', 'project-card__command', `./${slug}.sh`));
        }

        const body = element('div', 'project-card__body');
        body.appendChild(createPreview(project));

        const details = element('div', 'project-card__details');
        const title = element('h2', 'project-card__title', project.title);
        title.id = `project-${idOf(project.title)}`;
        card.setAttribute('aria-labelledby', title.id);

        details.append(
            title,
            element('p', 'project-card__intro', project.intro),
            element('p', 'project-card__desc', project.description),
            element('p', 'project-card__section-label', 'Tech Stack')
        );

        const techList = element('ul', 'tech-list');
        project.technologies.forEach((technology) => {
            techList.appendChild(element('li', null, technology.name));
        });
        details.appendChild(techList);

        const links = element('div', 'project-card__links');
        const addLink = (href, label) => {
            const link = element('a', 'project-link');
            link.href = href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.append(element('span', null, label), createIcon(ARROW_OUT));
            links.appendChild(link);
        };

        if (project.github) addLink(project.github, 'View on GitHub');
        if (project.demo) addLink(project.demo, 'Open Demo');
        if (links.childElementCount) details.appendChild(links);

        body.appendChild(details);
        card.append(head, body);
        fragment.appendChild(card);
    });

    setChildren(container, fragment);
};

const renderSkills = () => {
    const container = document.getElementById('skills-grid');
    if (!container) return;

    const fragment = document.createDocumentFragment();

    skillGroups.forEach((group) => {
        const wrap = element('div', 'skill-group');
        const list = element('ul', 'skill-list');
        group.items.forEach((item) => {
            if (typeof item === 'string') {
                list.appendChild(element('li', null, item));
                return;
            }

            const entry = element('li');
            if (item.icon) {
                const icon = element('img', 'skill-item__icon');
                icon.src = asset(item.icon);
                icon.alt = '';
                icon.width = 16;
                icon.height = 16;
                icon.setAttribute('aria-hidden', 'true');
                entry.appendChild(icon);
            }
            entry.appendChild(element('span', null, item.name));
            list.appendChild(entry);
        });
        wrap.append(element('h3', 'skill-group__title', group.title), list);
        fragment.appendChild(wrap);
    });

    setChildren(container, fragment);
};

const initPalette = () => {
    const hint = document.getElementById('palette-hint');

    const navigateTo = (name, hash) => {
        if (page === name) {
            if (hash) {
                const target = document.getElementById(hash);
                if (target) {
                    target.scrollIntoView({
                        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                        block: 'start'
                    });
                    return;
                }
            }
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
            return;
        }

        window.location.href = route(name) + (hash ? `#${hash}` : '');
    };

    const commands = [
        { label: 'Home', hint: 'Route', keywords: 'home index top start', run: () => navigateTo('home') },
        { label: 'Projects', hint: 'Route', keywords: 'work selected projects repository', run: () => navigateTo('projects') },
        { label: 'About', hint: 'Route', keywords: 'about bio skills experience me', run: () => navigateTo('about') },
        { label: 'Resume', hint: 'Route', keywords: 'resume cv pdf', run: () => navigateTo('resume') },
        {
            label: 'Contact',
            hint: 'Email',
            keywords: 'contact email mail message reach out',
            run: () => {
                window.location.href = 'mailto:tusharburney@gmail.com';
            }
        }
    ];

    projects.forEach((project) => {
        const id = idOf(project.title);
        commands.push({
            label: `Open project: ${project.title}`,
            hint: 'Project',
            keywords: `${project.title} ${project.intro} ${techNames(project).join(' ')} project work`,
            run: () => navigateTo('projects', id)
        });
    });

    const palette = element('div', 'palette');
    palette.id = 'command-palette';
    palette.hidden = true;
    palette.innerHTML = `
        <div class="palette__backdrop" data-palette-close></div>
        <div class="palette__panel" role="dialog" aria-modal="true" aria-labelledby="palette-title" aria-describedby="palette-description">
            <h2 class="sr-only" id="palette-title">Command Palette</h2>
            <p class="sr-only" id="palette-description">Search for a command to run...</p>
            <div class="palette__search">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>
                <input class="palette__input" id="palette-input" type="text" role="combobox" aria-expanded="false" aria-controls="palette-list" aria-autocomplete="list" placeholder="Search for a command to run..." autocomplete="off" autocapitalize="off" spellcheck="false">
                <kbd class="palette__esc">ESC</kbd>
            </div>
            <ul class="palette__list" id="palette-list" role="listbox" aria-label="Commands"></ul>
            <div class="palette__footer" aria-hidden="true">
                <span><kbd>&uarr;&darr;</kbd> navigate</span>
                <span><kbd>ENTER</kbd> run</span>
                <span><kbd>ESC</kbd> close</span>
            </div>
        </div>`;
    document.body.appendChild(palette);

    const input = palette.querySelector('#palette-input');
    const list = palette.querySelector('#palette-list');
    const backdrop = palette.querySelector('[data-palette-close]');

    let isOpen = false;
    let activeIndex = 0;
    let visibleCommands = commands;
    let lastFocused = null;
    let closeTimer = null;

    const setHintExpanded = (expanded) => {
        if (hint) hint.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    };

    const syncActive = () => {
        const items = list.querySelectorAll('.palette__item');
        items.forEach((item, index) => {
            const active = index === activeIndex;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active) {
                input.setAttribute('aria-activedescendant', item.id);
                item.scrollIntoView({ block: 'nearest' });
            }
        });
        if (!items.length) input.removeAttribute('aria-activedescendant');
    };

    const renderList = () => {
        setChildren(list);

        if (!visibleCommands.length) {
            const empty = element('li', 'palette__empty', 'No matching commands.');
            empty.setAttribute('role', 'presentation');
            list.appendChild(empty);
            input.removeAttribute('aria-activedescendant');
            return;
        }

        if (activeIndex < 0) activeIndex = visibleCommands.length - 1;
        if (activeIndex >= visibleCommands.length) activeIndex = 0;

        const fragment = document.createDocumentFragment();
        visibleCommands.forEach((command, index) => {
            const item = element('li', 'palette__item');
            item.id = `palette-option-${index}`;
            item.setAttribute('role', 'option');

            const label = element('span', 'palette__item-label');
            label.append(
                element('span', 'palette__item-prefix', '>'),
                element('span', null, command.label)
            );
            item.append(label, element('span', 'palette__item-hint', command.hint));

            item.addEventListener('click', () => runCommand(command));
            item.addEventListener('mouseenter', () => {
                if (activeIndex !== index) {
                    activeIndex = index;
                    syncActive();
                }
            });

            fragment.appendChild(item);
        });

        setChildren(list, fragment);
        syncActive();
    };

    const filterCommands = (query) => {
        const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (!terms.length) return commands;
        return commands.filter((command) => {
            const haystack = `${command.label} ${command.hint} ${command.keywords || ''}`.toLowerCase();
            return terms.every((term) => haystack.includes(term));
        });
    };

    const closePalette = (restoreFocus = true) => {
        if (!isOpen) return;
        isOpen = false;
        window.clearTimeout(closeTimer);
        palette.classList.remove('is-open');
        document.body.classList.remove('is-palette-open');
        input.setAttribute('aria-expanded', 'false');
        setHintExpanded(false);

        if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }

        const finish = () => {
            if (!isOpen) palette.hidden = true;
        };

        if (prefersReducedMotion()) finish();
        else closeTimer = window.setTimeout(finish, 170);
    };

    function runCommand(command) {
        if (!command) return;
        closePalette(false);
        command.run();
    }

    const openPalette = () => {
        window.clearTimeout(closeTimer);
        lastFocused = document.activeElement;
        palette.hidden = false;
        document.body.classList.add('is-palette-open');
        input.setAttribute('aria-expanded', 'true');
        setHintExpanded(true);
        input.value = '';
        visibleCommands = commands;
        activeIndex = 0;
        renderList();
        isOpen = true;
        void palette.offsetWidth;
        palette.classList.add('is-open');
        input.focus({ preventScroll: true });
    };

    const togglePalette = () => {
        if (isOpen) closePalette();
        else openPalette();
    };

    input.addEventListener('input', () => {
        visibleCommands = filterCommands(input.value);
        activeIndex = 0;
        renderList();
    });

    palette.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            closePalette();
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (visibleCommands.length) {
                activeIndex = (activeIndex + 1) % visibleCommands.length;
                syncActive();
            }
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (visibleCommands.length) {
                activeIndex = (activeIndex - 1 + visibleCommands.length) % visibleCommands.length;
                syncActive();
            }
        } else if (event.key === 'Enter') {
            event.preventDefault();
            runCommand(visibleCommands[activeIndex]);
        } else if (event.key === 'Tab') {
            event.preventDefault();
            input.focus();
        }
    });

    backdrop.addEventListener('click', () => closePalette());

    document.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            togglePalette();
        }
    });

    if (hint) hint.addEventListener('click', openPalette);
};

const setupReveals = () => {
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    if (!reveals.length) return;

    const revealAll = () => {
        reveals.forEach((item) => item.classList.add('is-revealed'));
    };

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
        revealAll();
        return;
    }

    const siblingCounts = new WeakMap();
    reveals.forEach((item) => {
        const parent = item.parentElement;
        const order = siblingCounts.get(parent) || 0;
        if (order > 0) item.style.setProperty('--reveal-delay', `${Math.min(order, 3) * 60}ms`);
        siblingCounts.set(parent, order + 1);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    reveals.forEach((item) => observer.observe(item));

    const revealInView = () => {
        reveals.forEach((item) => {
            if (item.classList.contains('is-revealed')) return;
            const rect = item.getBoundingClientRect();
            if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
            item.classList.add('is-revealed');
            observer.unobserve(item);
        });
    };

    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('resize', revealInView);
    window.setTimeout(revealInView, 800);
};

document.addEventListener('DOMContentLoaded', () => {
    const steps = [renderSelectedWork, renderProjects, renderSkills, initClock, initPalette];
    steps.forEach((step) => {
        try {
            step();
        } catch (error) {
            console.error(error);
        }
    });

    try {
        setupReveals();
    } catch (error) {
        console.error(error);
        document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-revealed'));
    }
});
