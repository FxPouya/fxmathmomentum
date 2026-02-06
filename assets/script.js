// ========================================
// ENHANCED DOCUMENTATION SITE - JAVASCRIPT
// FxMath Momentum EA v1.02
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initScrollSpy();
    initSmoothScroll();
    initReadingProgress();
    initCopyButtons();
    initScrollToTop();
    initAccordions();
    initSearch();
    initKeyboardShortcuts();
    initHeaderScroll();
});

// ========================================
// MOBILE MENU
// ========================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking a link on mobile
        const sidebarLinks = sidebar.querySelectorAll('a');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 900) {
                    sidebar.classList.remove('open');
                }
            });
        });

        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 900 &&
                !sidebar.contains(e.target) &&
                !menuBtn.contains(e.target) &&
                sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
    }
}

// ========================================
// SCROLL SPY - ACTIVE SECTION HIGHLIGHTING
// ========================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.sidebar a');

    if (sections.length === 0 || navLinks.length === 0) return;

    function highlightNav() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav(); // Initial call
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// READING PROGRESS BAR
// ========================================
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.appendChild(progressBar);

    function updateProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;

        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }

    window.addEventListener('scroll', updateProgress);
    updateProgress(); // Initial call
}

// ========================================
// COPY TO CLIPBOARD FOR CODE BLOCKS
// ========================================
function initCopyButtons() {
    const codeBlocks = document.querySelectorAll('pre code');

    codeBlocks.forEach(codeBlock => {
        const pre = codeBlock.parentElement;
        const wrapper = document.createElement('div');
        wrapper.className = 'code-block-wrapper';

        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = '📋 Copy';
        copyBtn.setAttribute('aria-label', 'Copy code to clipboard');

        copyBtn.addEventListener('click', async () => {
            const code = codeBlock.textContent;

            try {
                await navigator.clipboard.writeText(code);
                copyBtn.textContent = '✅ Copied!';
                copyBtn.classList.add('copied');

                setTimeout(() => {
                    copyBtn.textContent = '📋 Copy';
                    copyBtn.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
                copyBtn.textContent = '❌ Failed';
                setTimeout(() => {
                    copyBtn.textContent = '📋 Copy';
                }, 2000);
            }
        });

        wrapper.appendChild(copyBtn);
    });
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollBtn);

    function toggleScrollBtn() {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', toggleScrollBtn);
    toggleScrollBtn(); // Initial call
}

// ========================================
// ACCORDION / COLLAPSIBLE SECTIONS
// ========================================
function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const wasActive = item.classList.contains('active');

            // Close all accordions in the same group
            const group = item.parentElement;
            group.querySelectorAll('.accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current accordion
            if (!wasActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;

    // Create search results dropdown
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    resultsContainer.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: 8px;
        margin-top: 0.5rem;
        max-height: 400px;
        overflow-y: auto;
        display: none;
        box-shadow: var(--shadow-xl);
        z-index: 1000;
    `;
    searchInput.parentElement.appendChild(resultsContainer);

    // Build search index
    const searchIndex = buildSearchIndex();

    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim().toLowerCase();

        if (query.length < 2) {
            resultsContainer.style.display = 'none';
            return;
        }

        searchTimeout = setTimeout(() => {
            const results = performSearch(query, searchIndex);
            displaySearchResults(results, resultsContainer, query);
        }, 300);
    });

    // Close results when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchInput.parentElement.contains(e.target)) {
            resultsContainer.style.display = 'none';
        }
    });
}

function buildSearchIndex() {
    const index = [];
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const id = section.getAttribute('id');
        const heading = section.querySelector('h2, h3');
        const title = heading ? heading.textContent : id;
        const content = section.textContent.toLowerCase();

        index.push({
            id,
            title,
            content,
            element: section
        });
    });

    return index;
}

function performSearch(query, index) {
    return index.filter(item => {
        return item.content.includes(query);
    }).slice(0, 5); // Limit to 5 results
}

function displaySearchResults(results, container, query) {
    if (results.length === 0) {
        container.innerHTML = '<div style="padding: 1rem; color: var(--text-muted);">No results found</div>';
        container.style.display = 'block';
        return;
    }

    container.innerHTML = results.map(result => {
        const preview = getPreview(result.content, query);
        return `
            <a href="#${result.id}" class="search-result-item" style="
                display: block;
                padding: 1rem;
                border-bottom: 1px solid var(--border);
                color: var(--text-main);
                text-decoration: none;
                transition: var(--transition);
            ">
                <div style="font-weight: 600; margin-bottom: 0.25rem;">${result.title}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted);">${preview}</div>
            </a>
        `;
    }).join('');

    container.style.display = 'block';

    // Add hover effects
    container.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.background = 'var(--bg-card-hover)';
        });
        item.addEventListener('mouseleave', function () {
            this.style.background = 'transparent';
        });
        item.addEventListener('click', () => {
            container.style.display = 'none';
        });
    });
}

function getPreview(content, query) {
    const index = content.indexOf(query);
    if (index === -1) return content.substring(0, 100) + '...';

    const start = Math.max(0, index - 40);
    const end = Math.min(content.length, index + query.length + 60);
    let preview = content.substring(start, end);

    if (start > 0) preview = '...' + preview;
    if (end < content.length) preview = preview + '...';

    // Highlight the query
    const regex = new RegExp(`(${query})`, 'gi');
    preview = preview.replace(regex, '<mark style="background: var(--primary); color: white; padding: 0 0.2rem; border-radius: 2px;">$1</mark>');

    return preview;
}

// ========================================
// KEYBOARD SHORTCUTS
// ========================================
function initKeyboardShortcuts() {
    const searchInput = document.querySelector('.search-input');

    document.addEventListener('keydown', (e) => {
        // Ctrl+K or Cmd+K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
            }
        }

        // Escape to close search
        if (e.key === 'Escape') {
            if (searchInput && document.activeElement === searchInput) {
                searchInput.blur();
                const resultsContainer = document.querySelector('.search-results');
                if (resultsContainer) {
                    resultsContainer.style.display = 'none';
                }
            }
        }
    });
}

// ========================================
// HEADER SCROLL EFFECT
// ========================================
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// FADE IN ANIMATION ON SCROLL
// ========================================
function initFadeInOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.card, .alert, table').forEach(el => {
        observer.observe(el);
    });
}

// Initialize fade-in animations
setTimeout(initFadeInOnScroll, 100);
