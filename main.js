/* ============================================================
   SOPHIA ARÈNE | INTERIOR DESIGNER PORTFOLIO — MAIN JS
   ============================================================ */

'use strict';

// ============================================================
// LOADER
// ============================================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => AOS.refresh(), 300);
    }, 3800);
});

// ============================================================
// AOS
// ============================================================
AOS.init({
    duration: 750,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
});

// ============================================================
// PARTICLE CANVAS — soft gold dust
// ============================================================
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], animFrame;
    const MAX = window.innerWidth < 768 ? 35 : 70;
    const CONNECTION_DIST = 120;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.vx = (Math.random() - 0.5) * 0.25;
            this.vy = (Math.random() - 0.5) * 0.25;
            this.r = Math.random() * 1.4 + 0.3;
            this.alpha = Math.random() * 0.4 + 0.1;
            this.color = Math.random() > 0.5 ? '#c9a96e' : '#e2c898';
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > W) this.vx *= -1;
            if (this.y < 0 || this.y > H) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    function initList() {
        particles = [];
        for (let i = 0; i < MAX; i++) particles.push(new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < CONNECTION_DIST) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(201,169,110,${0.08 * (1 - dist / CONNECTION_DIST)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);
        drawConnections();
        particles.forEach(p => { p.update(); p.draw(); });
        animFrame = requestAnimationFrame(animate);
    }

    resize(); initList(); animate();
    window.addEventListener('resize', () => {
        cancelAnimationFrame(animFrame);
        resize(); initList(); animate();
    });
})();

// ============================================================
// CUSTOM CURSOR
// ============================================================
(function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    if (!dot || !outline) return;
    let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX; mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.1;
        outlineY += (mouseY - outlineY) * 0.1;
        outline.style.left = outlineX + 'px';
        outline.style.top = outlineY + 'px';
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .style-tag, input, textarea');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hovering'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hovering'));
    });
})();

// ============================================================
// NAVBAR
// ============================================================
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
        updateActiveLink();
        updateBackToTop();
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 130) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    }
    updateActiveLink();
})();

// ============================================================
// BACK TO TOP
// ============================================================
function updateBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    btn.classList.toggle('visible', window.scrollY > 400);
}
document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// TYPED TEXT (Hero role)
// ============================================================
(function initTyped() {
    const el = document.querySelector('.typed-text');
    if (!el) return;
    const words = ['Residential Spaces', 'Boutique Hotels', 'Concept Stores', 'Luxury Retreats'];
    let wi = 0, ci = 0, deleting = false;

    function type() {
        const word = words[wi];
        if (!deleting) {
            el.textContent = word.slice(0, ++ci);
            if (ci === word.length) {
                deleting = true;
                setTimeout(type, 2200);
                return;
            }
        } else {
            el.textContent = word.slice(0, --ci);
            if (ci === 0) {
                deleting = false;
                wi = (wi + 1) % words.length;
                setTimeout(type, 400);
                return;
            }
        }
        setTimeout(type, deleting ? 55 : 80);
    }
    setTimeout(type, 1400);
})();

// ============================================================
// COUNTER ANIMATION
// ============================================================
(function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'));
            const duration = 1800;
            const start = performance.now();
            function update(now) {
                const progress = Math.min((now - start) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(ease * target);
                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = target;
            }
            requestAnimationFrame(update);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
})();

// ============================================================
// SKILL BAR ANIMATION
// ============================================================
(function initSkillBars() {
    const bars = document.querySelectorAll('.skill-fill');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const w = entry.target.getAttribute('data-width');
                entry.target.style.width = w + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    bars.forEach(b => observer.observe(b));
})();

// ============================================================
// PROJECT FILTER
// ============================================================
(function initFilter() {
    const btns  = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    const grid  = document.getElementById('projects-grid');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {

            /* ── active state ── */
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            /* ── 1. fade everything out first ── */
            cards.forEach(card => {
                card.style.transition = 'opacity .2s ease, transform .2s ease';
                card.style.opacity    = '0';
                card.style.transform  = 'scale(.97)';
            });

            /* ── 2. after fade-out: hide/show + fade back in ── */
            setTimeout(() => {
                cards.forEach(card => {
                    const cat  = card.getAttribute('data-category');
                    const show = filter === 'all' || cat === filter;

                    if (show) {
                        card.style.display        = '';          /* restore grid layout */
                        card.style.pointerEvents  = '';
                        /* featured cards span 2 cols only on "all" */
                        if (card.classList.contains('featured')) {
                            card.style.gridColumn = filter === 'all' ? 'span 2' : '';
                        }
                    } else {
                        card.style.display        = 'none';      /* removes from layout */
                        card.style.pointerEvents  = 'none';
                        card.style.gridColumn     = '';
                    }
                });

                /* ── 3. scroll up to projects section ── */
                const projectsSection = document.getElementById('projects');
                if (projectsSection) {
                    const navH = document.getElementById('navbar')?.offsetHeight || 80;
                    const top  = projectsSection.getBoundingClientRect().top + window.pageYOffset - navH - 16;
                    window.scrollTo({ top, behavior: 'smooth' });
                }

                /* ── 4. fade visible cards back in ── */
                requestAnimationFrame(() => {
                    cards.forEach(card => {
                        if (card.style.display !== 'none') {
                            card.style.transition = 'opacity .35s ease, transform .35s ease';
                            card.style.opacity    = '1';
                            card.style.transform  = '';
                        }
                    });
                    AOS.refresh();
                });

            }, 220); /* wait for fade-out to complete */
        });
    });
})();

// ============================================================
// CONTACT FORM
// ============================================================
(function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        const btnText = btn.querySelector('.btn-text');
        const btnLoading = btn.querySelector('.btn-loading');
        const successMsg = document.getElementById('form-success');

        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        btn.disabled = true;

        await new Promise(r => setTimeout(r, 1800));

        btnText.style.display = 'inline-flex';
        btnLoading.style.display = 'none';
        btn.disabled = false;
        form.reset();
        successMsg.style.display = 'flex';
        setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
    });
})();

// ============================================================
// SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const navH = document.getElementById('navbar')?.offsetHeight || 80;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
        }
    });
});

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================
(function initScrollProgress() {
    const bar = document.createElement('div');
    bar.style.cssText = `
        position:fixed;top:0;left:0;height:2px;width:0%;
        background:linear-gradient(90deg,#c9a96e,#e2c898);
        z-index:1001;transition:width .1s linear;pointer-events:none;
    `;
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
        const progress = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        bar.style.width = Math.min(progress, 100) + '%';
    });
})();

// ============================================================
// CARD TILT EFFECT
// ============================================================
(function initCardTilt() {
    if (window.innerWidth < 768) return;
    document.querySelectorAll('.project-card, .skill-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const cx = rect.width / 2, cy = rect.height / 2;
            const rx = ((e.clientY - rect.top - cy) / cy) * -3;
            const ry = ((e.clientX - rect.left - cx) / cx) * 3;
            card.style.transform = `translateY(-6px) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
})();

// ============================================================
// SECTION REVEAL
// ============================================================
(function initReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.style.opacity = '1'; });
    }, { threshold: 0.05 });
    document.querySelectorAll('.section').forEach(s => observer.observe(s));
})();

// ============================================================
// DYNAMIC YEAR
// ============================================================
(function setYear() {
    document.querySelectorAll('.current-year').forEach(el => el.textContent = new Date().getFullYear());
})();

console.log('%c Sophia Arène Interiors — Built with elegance ✦', 'color:#c9a96e;font-family:Georgia,serif;font-size:14px;');

// ============================================================
// GENERIC PROJECT PDF VIEWER (for individual project cards)
// ============================================================
function openProjectPdf(pdfPath, projectName) {
    const pdfOverlay  = document.getElementById('office-pdf-overlay');
    const pdfFrame    = document.getElementById('office-pdf-frame');
    const pdfTitle    = document.getElementById('office-pdf-title');
    const pdfDownload = document.getElementById('office-pdf-download');
    const pdfOpen     = document.getElementById('office-pdf-open');
    const pdfFallback = document.getElementById('pdf-fallback');
    const pdfFallbackLink = document.getElementById('pdf-fallback-link');

    pdfTitle.textContent      = projectName + ' — PDF';
    pdfDownload.href          = pdfPath;
    pdfDownload.download      = projectName + '.pdf';
    pdfOpen.href              = pdfPath;
    pdfFallbackLink.href      = pdfPath;

    pdfFrame.src              = pdfPath;
    pdfFrame.style.display    = 'block';
    pdfFallback.style.display = 'none';

    pdfFrame.onerror = () => {
        pdfFrame.style.display    = 'none';
        pdfFallback.style.display = 'flex';
    };

    pdfOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

// ============================================================
// PROJECT IMAGE LIGHTBOX  (no browser navigation — fixes back button issue)
// ============================================================
(function initImgLightbox() {
    const lb      = document.getElementById('img-lightbox');
    const lbImg   = document.getElementById('img-lb-img');
    const lbTitle = document.getElementById('img-lb-title');
    const lbBack  = document.getElementById('img-lb-back');
    const lbClose = document.getElementById('img-lb-close');
    if (!lb) return;

    function open(src, title) {
        lbImg.src = src;
        lbTitle.textContent = title || '';
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        lb.classList.remove('open');
        document.body.style.overflow = '';
        lbImg.src = '';
    }

    lbBack.addEventListener('click',  close);
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });

    document.addEventListener('keydown', e => {
        if (lb.classList.contains('open') && e.key === 'Escape') close();
    });

    /* expose globally so inline onclick="openImgLightbox(...)" works */
    window.openImgLightbox = open;
})();

// ============================================================
// OFFICE PLANS MODAL + FULLSCREEN LIGHTBOX
// ============================================================
(function initOfficePlans() {

    /* ── DATA: add more plans here ── */
    const officePlans = [
        {
            name: 'Office Grid Plan',
            image: 'project1.jpg',
            pdf:   'pdfs/office-grid-plan.pdf',          // ← path to your PDF
            desc: 'A detailed structural grid layout integrated with daylight and solar movement analysis. Highlights morning, evening, and mid-day sunlight behaviour, identifying glare zones and desirable light penetration to optimise spatial comfort.',
            features: ['Structural Grid','Solar Analysis','Daylight Zones','Glare Mapping','HVAC Zoning','Glazing Placement']
        },
        {
            name: 'Office Architecture Plan',
            image: 'project2.jpg',
            pdf:   'office architecture plan.pdf',  // ← path to your PDF
            desc: 'A thoughtfully planned architectural office layout with dedicated workstations, meeting spaces, private cabins, brainstorming zones, sleeping pods, and full support facilities for a productive workspace environment.',
            features: ['Workstations','Conference Room','Brainstorming Room','Sleeping Pods','Staff Washrooms','AHU Rooms','Phone Booth','Lift Lobby']
        },
        {
            name: 'Office Furniture Plan',
            image: 'project3.jpg',
            pdf:   'office furniture plan.pdf',  // ← path to your PDF
            desc: 'A comprehensive furniture layout plan for the office, detailing the placement of desks, chairs, collaborative zones, and support furniture to create an efficient and comfortable working environment.',
            features: ['Desk Layout','Ergonomic Chairs','Collaborative Zones','Storage Solutions','Reception Area','Breakout Spaces']
        },
        {
            name: 'Office Ledger Plan',
            image: 'project4.jpg',
            pdf:   'Ledger.pdf',  // ← path to your PDF
            desc: 'A detailed ledger plan for the office, outlining the financial and operational aspects of the space, including budget allocations, resource management, and performance metrics.',
            features: ['Budget Allocation','Resource Management','Performance Metrics','Financial Planning','Operational Efficiency']
        }
        /* ← Add more: { name, image, pdf, desc, features[] } */
        /* If a plan has no PDF, just omit the pdf key */
    ];
















    let currentIdx = 0;

    /* ── DOM refs ── */
    const overlay     = document.getElementById('office-modal-overlay');
    const thumbStrip  = document.getElementById('office-thumb-strip');
    const viewerImg   = document.getElementById('office-viewer-img');
    const viewerName  = document.getElementById('office-viewer-name');
    const viewerDesc  = document.getElementById('office-viewer-desc');
    const viewerChips = document.getElementById('office-viewer-chips');
    const counter     = document.getElementById('office-counter');
    const btnPrev     = document.getElementById('office-prev');
    const btnNext     = document.getElementById('office-next');
    const btnClose    = document.getElementById('office-modal-close');
    const btnFull     = document.getElementById('office-fullscreen-btn');
    const btnPdf      = document.getElementById('office-pdf-btn');

    const lightbox    = document.getElementById('office-lightbox');
    const lbImg       = document.getElementById('lightbox-img');
    const lbCaption   = document.getElementById('lightbox-caption');
    const lbClose     = document.getElementById('lightbox-close');
    const lbPrev      = document.getElementById('lightbox-prev');
    const lbNext      = document.getElementById('lightbox-next');

    const pdfOverlay  = document.getElementById('office-pdf-overlay');
    const pdfFrame    = document.getElementById('office-pdf-frame');
    const pdfTitle    = document.getElementById('office-pdf-title');
    const pdfDownload = document.getElementById('office-pdf-download');
    const pdfOpen     = document.getElementById('office-pdf-open');
    const pdfClose    = document.getElementById('office-pdf-close');
    const pdfFallback = document.getElementById('pdf-fallback');
    const pdfFallbackLink = document.getElementById('pdf-fallback-link');

    /* ── Build thumbnails ── */
    function buildThumbs() {
        thumbStrip.innerHTML = officePlans.map((p, i) => `
            <div class="office-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
                <img src="${p.image}" alt="${p.name}"/>
            </div>`).join('');

        thumbStrip.querySelectorAll('.office-thumb').forEach(t => {
            t.addEventListener('click', () => renderViewer(+t.dataset.idx));
            t.addEventListener('mouseenter', () => document.querySelector('.cursor-outline')?.classList.add('hovering'));
            t.addEventListener('mouseleave', () => document.querySelector('.cursor-outline')?.classList.remove('hovering'));
        });
    }

    /* ── Render active plan in viewer ── */
    function renderViewer(idx) {
        const p = officePlans[idx];

        viewerImg.style.opacity = '0';
        viewerImg.src = p.image;
        viewerImg.onload = () => { viewerImg.style.opacity = '1'; };

        viewerName.textContent = p.name;
        viewerDesc.textContent = p.desc;
        viewerChips.innerHTML  = p.features.map(f => `<span>${f}</span>`).join('');
        counter.textContent    = `${idx + 1} / ${officePlans.length}`;
        btnPrev.disabled       = idx === 0;
        btnNext.disabled       = idx === officePlans.length - 1;

        /* Show/hide PDF button depending on whether plan has a PDF */
        btnPdf.style.display = p.pdf ? 'flex' : 'none';

        thumbStrip.querySelectorAll('.office-thumb').forEach((t, i) =>
            t.classList.toggle('active', i === idx));

        currentIdx = idx;
    }

    /* ── Open / Close modal ── */
    function openModal() {
        buildThumbs();
        renderViewer(0);
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        refreshCursorTargets();
    }

    function closeModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    /* ── Fullscreen lightbox ── */
    function openLightbox(idx) {
        lbImg.src             = officePlans[idx].image;
        lbCaption.textContent = officePlans[idx].name;
        lbPrev.disabled       = idx === 0;
        lbNext.disabled       = idx === officePlans.length - 1;
        lightbox.classList.add('open');
        refreshCursorTargets();
    }

    function closeLightbox() { lightbox.classList.remove('open'); }

    function lbNavigate(dir) {
        const next = currentIdx + dir;
        if (next >= 0 && next < officePlans.length) {
            currentIdx = next;
            openLightbox(next);
        }
    }

    /* ── PDF viewer ── */
    function openPdf(idx) {
        const p = officePlans[idx];
        if (!p.pdf) return;

        pdfTitle.textContent    = p.name + ' — PDF';
        pdfDownload.href        = p.pdf;
        pdfDownload.download    = p.name + '.pdf';
        pdfOpen.href            = p.pdf;
        pdfFallbackLink.href    = p.pdf;

        /* Load into iframe; show fallback if browser blocks it */
        pdfFrame.src            = p.pdf;
        pdfFrame.style.display  = 'block';
        pdfFallback.style.display = 'none';

        pdfFrame.onerror = () => {
            pdfFrame.style.display   = 'none';
            pdfFallback.style.display = 'flex';
        };

        pdfOverlay.classList.add('open');
        refreshCursorTargets();
    }

    function closePdf() {
        pdfOverlay.classList.remove('open');
        document.body.style.overflow = '';
        /* Clear src so PDF stops loading/playing in background */
        setTimeout(() => { pdfFrame.src = ''; }, 300);
    }

    /* ── Trigger: clicking card or overlay button ── */
    document.querySelectorAll('.office-plans-card, .office-overlay-btn').forEach(el => {
        el.addEventListener('click', openModal);
    });

    /* ── Modal controls ── */
    btnClose.addEventListener('click', closeModal);
    btnPrev.addEventListener('click',  () => { if (currentIdx > 0) renderViewer(currentIdx - 1); });
    btnNext.addEventListener('click',  () => { if (currentIdx < officePlans.length - 1) renderViewer(currentIdx + 1); });
    btnFull.addEventListener('click',  () => openLightbox(currentIdx));
    btnPdf.addEventListener('click',   () => openPdf(currentIdx));

    /* Click the main viewer image also opens lightbox */
    viewerImg.addEventListener('click', () => openLightbox(currentIdx));
    viewerImg.style.cursor = 'none';

    /* Lightbox controls */
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click',  () => lbNavigate(-1));
    lbNext.addEventListener('click',  () => lbNavigate(1));

    /* PDF controls */
    pdfClose.addEventListener('click', closePdf);
    pdfOverlay.addEventListener('click', e => { if (e.target === pdfOverlay) closePdf(); });

    /* Close on overlay click */
    overlay.addEventListener('click',  e => { if (e.target === overlay)  closeModal(); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target === document.querySelector('.lightbox-imgwrap')) closeLightbox(); });

    /* Keyboard */
    document.addEventListener('keydown', e => {
        if (pdfOverlay.classList.contains('open')) {
            if (e.key === 'Escape') closePdf();
            return;
        }
        if (lightbox.classList.contains('open')) {
            if (e.key === 'Escape')     closeLightbox();
            if (e.key === 'ArrowRight') lbNavigate(1);
            if (e.key === 'ArrowLeft')  lbNavigate(-1);
            return;
        }
        if (overlay.classList.contains('open')) {
            if (e.key === 'Escape')                                          closeModal();
            if (e.key === 'ArrowRight' && currentIdx < officePlans.length - 1) renderViewer(currentIdx + 1);
            if (e.key === 'ArrowLeft'  && currentIdx > 0)                       renderViewer(currentIdx - 1);
            if (e.key === 'Enter' || e.key === 'f')                          openLightbox(currentIdx);
            if (e.key === 'p')                                               openPdf(currentIdx);
        }
    });

    /* ── Re-register cursor hover targets after overlays open ── */
    function refreshCursorTargets() {
        const outline = document.querySelector('.cursor-outline');
        if (!outline) return;
        document.querySelectorAll(
            '.office-modal button, .office-thumb, .office-viewer-imgwrap, ' +
            '.lightbox-arrow, .lightbox-close, ' +
            '.office-pdf-modal button, .pdf-action-btn'
        ).forEach(el => {
            el.addEventListener('mouseenter', () => outline.classList.add('hovering'));
            el.addEventListener('mouseleave', () => outline.classList.remove('hovering'));
        });
    }

})();

// ============================================================
// HOTEL PLANS MODAL + FULLSCREEN LIGHTBOX
// ============================================================
(function initHotelPlans() {

    /* ── DATA: add / edit hotel plans here ── */
    const hotelPlans = [
        {
            name: 'Hotel Grid Plan',
            image: 'project5.jpg',
            pdf:   'pdfs/hotel-grid-plan.pdf',
            desc: 'A comprehensive grid layout for the hotel, integrating structural elements with spatial planning. It includes zoning for guest rooms, amenities, service areas, and circulation paths, optimised for operational efficiency and guest comfort.',
            features: ['Structural Grid','Zoning Strategy','Circulation Paths','Amenity Placement','Service Areas','Guest Room Layout']
        },
        {
            name: 'Hotel Bubble Diagram',
            image: 'project6.jpg',
            pdf:   'hotel bubble diagram.pdf',
            desc: 'A conceptual layout representing the spatial relationships and functional zones within the hotel. Illustrates guest flow, service operations, and the integration of various amenities to create a cohesive and efficient guest experience.',
            features: ['Guest Flow','Service Operations','Amenity Integration','Zoning Strategy']
        },
        {
            name: 'Hotel Furniture Plan',
            image: 'project7.jpg',
            pdf:   'hotel furniture plan.pdf',
            desc: 'A comprehensive furniture layout for all hotel spaces — from reception and lobby to guest rooms, spa, gym, and banquet halls. Every piece is placed to maximise comfort, aesthetic appeal, and smooth guest flow.',
            features: ['Reception Furniture','Guest Room Layout','Spa & Gym','Banquet Setup','Swimming Pool Area','Outdoor Seating']
        }
    ];

    let currentIdx = 0;

    /* ── DOM refs ── */
    const overlay     = document.getElementById('hotel-modal-overlay');
    const thumbStrip  = document.getElementById('hotel-thumb-strip');
    const viewerImg   = document.getElementById('hotel-viewer-img');
    const viewerName  = document.getElementById('hotel-viewer-name');
    const viewerDesc  = document.getElementById('hotel-viewer-desc');
    const viewerChips = document.getElementById('hotel-viewer-chips');
    const counter     = document.getElementById('hotel-counter');
    const btnPrev     = document.getElementById('hotel-prev');
    const btnNext     = document.getElementById('hotel-next');
    const btnClose    = document.getElementById('hotel-modal-close');
    const btnFull     = document.getElementById('hotel-fullscreen-btn');
    const btnPdf      = document.getElementById('hotel-pdf-btn');

    const lightbox    = document.getElementById('hotel-lightbox');
    const lbImg       = document.getElementById('hotel-lightbox-img');
    const lbCaption   = document.getElementById('hotel-lightbox-caption');
    const lbClose     = document.getElementById('hotel-lightbox-close');
    const lbPrev      = document.getElementById('hotel-lightbox-prev');
    const lbNext      = document.getElementById('hotel-lightbox-next');

    const pdfOverlay      = document.getElementById('hotel-pdf-overlay');
    const pdfFrame        = document.getElementById('hotel-pdf-frame');
    const pdfTitle        = document.getElementById('hotel-pdf-title');
    const pdfDownload     = document.getElementById('hotel-pdf-download');
    const pdfOpen         = document.getElementById('hotel-pdf-open');
    const pdfClose        = document.getElementById('hotel-pdf-close');
    const pdfFallback     = document.getElementById('hotel-pdf-fallback');
    const pdfFallbackLink = document.getElementById('hotel-pdf-fallback-link');

    function buildThumbs() {
        thumbStrip.innerHTML = hotelPlans.map((p, i) => `
            <div class="office-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
                <img src="${p.image}" alt="${p.name}"/>
            </div>`).join('');
        thumbStrip.querySelectorAll('.office-thumb').forEach(t => {
            t.addEventListener('click', () => renderViewer(+t.dataset.idx));
            t.addEventListener('mouseenter', () => document.querySelector('.cursor-outline')?.classList.add('hovering'));
            t.addEventListener('mouseleave', () => document.querySelector('.cursor-outline')?.classList.remove('hovering'));
        });
    }

    function renderViewer(idx) {
        const p = hotelPlans[idx];
        viewerImg.style.opacity = '0';
        viewerImg.src = p.image;
        viewerImg.onload = () => { viewerImg.style.opacity = '1'; };
        viewerName.textContent = p.name;
        viewerDesc.textContent = p.desc;
        viewerChips.innerHTML  = p.features.map(f => `<span>${f}</span>`).join('');
        counter.textContent    = `${idx + 1} / ${hotelPlans.length}`;
        btnPrev.disabled       = idx === 0;
        btnNext.disabled       = idx === hotelPlans.length - 1;
        btnPdf.style.display   = p.pdf ? 'flex' : 'none';
        thumbStrip.querySelectorAll('.office-thumb').forEach((t, i) =>
            t.classList.toggle('active', i === idx));
        currentIdx = idx;
    }

    function openModal() {
        buildThumbs();
        renderViewer(0);
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        refreshCursorTargets();
    }

    function closeModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function openLightbox(idx) {
        lbImg.src             = hotelPlans[idx].image;
        lbCaption.textContent = hotelPlans[idx].name;
        lbPrev.disabled       = idx === 0;
        lbNext.disabled       = idx === hotelPlans.length - 1;
        lightbox.classList.add('open');
        refreshCursorTargets();
    }

    function closeLightbox() { lightbox.classList.remove('open'); }

    function lbNavigate(dir) {
        const next = currentIdx + dir;
        if (next >= 0 && next < hotelPlans.length) { currentIdx = next; openLightbox(next); }
    }

    function openPdf(idx) {
        const p = hotelPlans[idx];
        if (!p.pdf) return;
        pdfTitle.textContent      = p.name + ' — PDF';
        pdfDownload.href          = p.pdf;
        pdfDownload.download      = p.name + '.pdf';
        pdfOpen.href              = p.pdf;
        pdfFallbackLink.href      = p.pdf;
        pdfFrame.src              = p.pdf;
        pdfFrame.style.display    = 'block';
        pdfFallback.style.display = 'none';
        pdfFrame.onerror = () => {
            pdfFrame.style.display    = 'none';
            pdfFallback.style.display = 'flex';
        };
        pdfOverlay.classList.add('open');
        refreshCursorTargets();
    }

    function closePdf() {
        pdfOverlay.classList.remove('open');
        setTimeout(() => { pdfFrame.src = ''; }, 300);
    }

    /* ── Triggers ── */
    document.querySelectorAll('.hotel-plans-card, .hotel-overlay-btn').forEach(el => {
        el.addEventListener('click', openModal);
    });

    btnClose.addEventListener('click', closeModal);
    btnPrev.addEventListener('click',  () => { if (currentIdx > 0) renderViewer(currentIdx - 1); });
    btnNext.addEventListener('click',  () => { if (currentIdx < hotelPlans.length - 1) renderViewer(currentIdx + 1); });
    btnFull.addEventListener('click',  () => openLightbox(currentIdx));
    btnPdf.addEventListener('click',   () => openPdf(currentIdx));

    viewerImg.addEventListener('click', () => openLightbox(currentIdx));
    viewerImg.style.cursor = 'none';

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click',  () => lbNavigate(-1));
    lbNext.addEventListener('click',  () => lbNavigate(1));

    pdfClose.addEventListener('click', closePdf);
    pdfOverlay.addEventListener('click', e => { if (e.target === pdfOverlay) closePdf(); });

    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', e => {
        if (pdfOverlay.classList.contains('open')) {
            if (e.key === 'Escape') closePdf();
            return;
        }
        if (lightbox.classList.contains('open')) {
            if (e.key === 'Escape')     closeLightbox();
            if (e.key === 'ArrowRight') lbNavigate(1);
            if (e.key === 'ArrowLeft')  lbNavigate(-1);
            return;
        }
        if (overlay.classList.contains('open')) {
            if (e.key === 'Escape')                                            closeModal();
            if (e.key === 'ArrowRight' && currentIdx < hotelPlans.length - 1) renderViewer(currentIdx + 1);
            if (e.key === 'ArrowLeft'  && currentIdx > 0)                      renderViewer(currentIdx - 1);
            if (e.key === 'Enter' || e.key === 'f')                            openLightbox(currentIdx);
            if (e.key === 'p')                                                 openPdf(currentIdx);
        }
    });

    function refreshCursorTargets() {
        const outline = document.querySelector('.cursor-outline');
        if (!outline) return;
        document.querySelectorAll(
            '.office-modal button, .office-thumb, .office-viewer-imgwrap, ' +
            '.lightbox-arrow, .lightbox-close, ' +
            '.office-pdf-modal button, .pdf-action-btn'
        ).forEach(el => {
            el.addEventListener('mouseenter', () => outline.classList.add('hovering'));
            el.addEventListener('mouseleave', () => outline.classList.remove('hovering'));
        });
    }

})();

// ============================================================
// GENERIC PLANS MODAL ENGINE
// Shared by Kitchen Plans, Bathroom Plans (and any future sets)
// ============================================================
(function initGenericPlansModal() {

    /* ── All plan collections ── */
    const collections = {

        kitchen: {
            tag:   'Residential',
            plans: [
                {
                    name:  'Kitchen Plan',
                    image: 'project8.jpg',
                    pdf:   'kitchen Plan.pdf',
                    desc:  'A detailed kitchen floor plan showing the layout of all major elements — including cabinetry, appliances, island, sink, and dining area — with precise dimensions and clearances for optimal workflow and spatial harmony.',
                    features: ['Cabinet Layout','Appliance Placement','Island Design','Sink Position','Dining Area','Clearance Zones']
                },
                {
                    name:  'Bathroom Plan',
                    image: 'project9.jpg',
                    pdf:   'BATHROOM LAYOUT.pdf',
                    desc:  'A comprehensive bathroom layout plan showing the arrangement of fixtures — including WC, basin, shower, and bathtub — with detailed dimensions, circulation paths, and spatial relationships to ensure a functional and comfortable design.',
                    features: ['Fixture Layout','WC Position','Basin & Vanity','Shower Zone','Bathtub Area','Door & Window']
                },
                {
                    name:  'Living Room wall 1',
                    image: 'project11.jpg',
                    pdf:   'LIVING ROOM WALL 1.pdf',
                    desc:  'A detailed elevation plan for the living room\'s main feature wall, showcasing the design and placement of key elements such as the TV unit, artwork, lighting fixtures, and any custom panelling or textures to create a visually striking focal point.',
                    features: ['TV Unit','Artwork Placement','Lighting Fixtures','Panelling Detail','Material Finishes','Accessory Points']
                },
                {
                    name:  'Living Room wall 2',
                    image: 'project12.jpg',
                    pdf:   'LIVING ROOM WALL 2.pdf',
                    desc:  'An elevation plan for the secondary living room wall, detailing the arrangement of furniture, shelving, lighting, and decorative elements to complement the main feature wall while enhancing the overall functionality and aesthetic of the space.',
                    features: ['Furniture Layout','Shelving Units','Lighting Fixtures','Decorative Elements','Material Finishes','Accessory Points']
                },
                {
                    name: 'TV Unit',
                    image: 'project13.jpg',
                    pdf:   'TV Unit.pdf',
                    desc:  'A focused elevation plan for the TV unit area, detailing the design and dimensions of the media console, wall-mounted TV, integrated lighting, and any surrounding cabinetry or shelving to create a cohesive and functional entertainment zone.',
                    features: ['Media Console','TV Mounting','Integrated Lighting','Cabinetry Design','Shelving Layout','Material Finishes']
                },
                {
                    name: 'Studio Apartment',
                    image: 'project14.jpg',
                    pdf:   'Studio Apartment.pdf',
                    desc:  'A comprehensive layout plan for a compact studio apartment, showcasing the efficient arrangement of living, sleeping, cooking, and dining areas within a limited footprint, while maintaining a sense of openness and functionality.',
                    features: ['Zoning Strategy','Multi-functional Furniture','Storage Solutions','Circulation Paths','Natural Light Access','Space-saving Design']
                },
                {
                    name: 'Plan and Elevation',
                    image: 'project18.jpg',
                    pdf:   'furniture 3d plan and elevation 2.pdf',
                    desc:  'A comprehensive set of plans including floor layouts, elevations, and detailed drawings for the living room, ensuring accurate representation of the design and facilitating construction.',
                    features: ['Floor Layout','Elevation Drawings','Detailed Dimensions','Material Specifications','Construction Details']
                },
                {
                    name: 'Furniture Plan and Elevation',
                    image: 'project19.jpg',
                    pdf:   'Furniture Plan and Elevation.pdf',
                    desc:  'A detailed furniture layout and elevation plan for the living room, showcasing the arrangement of key pieces, their dimensions, and the overall spatial composition to create a harmonious and functional living area.',
                    features: ['Furniture Arrangement','Dimensions','Spatial Composition','Material Finishes','Design Cohesion']
                },
                {
                    name: 'Furniture Plan and Elevation 2',
                    image: 'project20.jpg',
                    pdf:   'Furniture Plan and Elevation 2.pdf',
                    desc:  'An additional furniture layout and elevation plan for the living room, providing alternative arrangements and design options to enhance the versatility and aesthetic appeal of the space.',
                    features: ['Alternative Layout','Design Variations','Furniture Dimensions','Material Finishes','Spatial Harmony']
                },
                {
                    name: 'Fasade',
                    image: 'project10.jpg',
                    pdf:   'Fasade.pdf',
                    desc:  'A detailed facade design plan showcasing the exterior appearance of the building, including material specifications, window placements, and architectural elements.',
                    features: ['Facade Design','Material Specifications','Window Placement','Architectural Elements']
                },
                {
                    name: 'Furniture 3d Plan',
                    image: 'project21.jpg',
                    pdf:   'furniture 3d and plan and elevation.pdf',
                    desc:  'A comprehensive 3D furniture layout plan for the living room, showcasing the arrangement of key pieces, their dimensions, and the overall spatial composition to create a harmonious and functional living area.',
                    features: ['3D Visualization','Furniture Arrangement','Dimensions','Spatial Composition','Material Finishes']
                }
            ]
        },

        bathroom: {
            tag:   'Residential',
            title: '3D Plans',
            plans: [
               {
                name: 'Brainstorming Room',
                image: 'project15.jpg',
                pdf:   '',
                desc:  'A creative layout plan for a brainstorming room, designed to foster collaboration and innovation. The plan includes flexible seating arrangements, writable surfaces, and integrated technology to support dynamic group interactions.',
                features: ['Flexible Seating','Writable Surfaces','Integrated Technology','Zoning Strategy','Natural Light Access','Acoustic Solutions']
               },
               {
                name: 'Owner Room',
                image: 'project16.jpg',
                pdf:   '',
                desc:  'A serene and functional owner room design, featuring a comfortable seating area, a private workspace, and a luxurious ensuite bathroom. The plan emphasises privacy and tranquillity while maintaining an open and inviting atmosphere.',
                features: ['Seating Area','Workspace','Ensuite Bathroom','Privacy Features','Natural Light','Storage Solutions']
               },
               {
                name: 'Conference Room',
                image: 'project17.jpg',
                pdf:   '',
                desc:  'A modern conference room layout designed for effective meetings and presentations. The plan includes flexible seating arrangements, integrated audio-visual equipment, and collaborative workspaces to support various meeting formats.',
                features: ['Flexible Seating','Audio-Visual Equipment','Collaborative Workspaces','Meeting Technology','Acoustic Design','Lighting Control']
               }
            ]
        },

        // livingroom: {
        //     tag:   'Residential',
        //     title: 'Living Room Plans',
        //     plans: [
        //         {
        //             name:  'Living Room Layout Plan',
        //             image: 'images/livingroom1.jpg',
        //             pdf:   'pdfs/livingroom-layout.pdf',
        //             desc:  'A precise floor plan of the living room showing furniture placement, traffic circulation zones, focal wall positions, and area rug boundaries. Designed to balance open flow with cosy conversation groupings.',
        //             features: ['Furniture Layout','Traffic Flow','Focal Wall','Seating Groups','Rug Boundary','Entry Zone']
        //         },
        //         {
        //             name:  'Living Room Furniture Plan',
        //             image: 'images/livingroom2.jpg',
        //             pdf:   'pdfs/livingroom-furniture.pdf',
        //             desc:  'A detailed furniture specification plan showing sofa configuration, coffee table, TV unit, accent chairs, shelving, and side tables — with exact dimensions and finish notes for each piece.',
        //             features: ['Sofa Config','TV Unit','Coffee Table','Accent Chairs','Shelving','Side Tables']
        //         },
        //         {
        //             name:  'Living Room Elevation Plan',
        //             image: 'images/livingroom3.jpg',
        //             pdf:   'pdfs/livingroom-elevation.pdf',
        //             desc:  'Wall elevation drawings for all four living room faces — detailing feature wall panelling, artwork heights, curtain rod positions, light switch placements, and TV mounting details.',
        //             features: ['Feature Wall','Artwork Heights','Curtain Rails','Light Points','TV Mount','Panelling Detail']
        //         }
        //     ]
        // },

        // bedroom: {
        //     tag:   'Residential',
        //     title: 'Bedroom Plans',
        //     plans: [
        //         {
        //             name:  'Bedroom Layout Plan',
        //             image: 'images/bedroom1.jpg',
        //             pdf:   'pdfs/bedroom-layout.pdf',
        //             desc:  'A comprehensive bedroom floor plan showing bed placement, nightstand positions, dresser location, seating area, and door-window swing zones. Optimised for ease of movement and natural light access.',
        //             features: ['Bed Placement','Nightstands','Dresser Zone','Seating Area','Door Swing','Natural Light']
        //         },
        //         {
        //             name:  'Bedroom Wardrobe Plan',
        //             image: 'images/bedroom2.jpg',
        //             pdf:   'pdfs/bedroom-wardrobe.pdf',
        //             desc:  'A detailed wardrobe and storage layout plan — covering walk-in wardrobe configuration, hanging sections, shelf heights, drawer units, and accessory compartments tailored to the client\'s storage needs.',
        //             features: ['Walk-in Config','Hanging Sections','Shelf Heights','Drawer Units','Accessory Tray','Mirror Position']
        //         },
        //         {
        //             name:  'Bedroom Elevation Plan',
        //             image: 'images/bedroom3.jpg',
        //             pdf:   'pdfs/bedroom-elevation.pdf',
        //             desc:  'Elevation drawings for all bedroom walls — showcasing the headboard wall feature design, bedside lighting heights, wardrobe facade, curtain track, and ceiling coving or cornice detail.',
        //             features: ['Headboard Wall','Bedside Lighting','Wardrobe Facade','Curtain Track','Ceiling Coving','Artwork Positions']
        //         }
        //     ]
        // },

        // diningroom: {
        //     tag:   'Residential',
        //     title: 'Dining Room Plans',
        //     plans: [
        //         {
        //             name:  'Dining Room Layout Plan',
        //             image: 'images/diningroom1.jpg',
        //             pdf:   'pdfs/diningroom-layout.pdf',
        //             desc:  'A spatial layout plan of the dining area showing dining table size and position, chair clearances, sideboard placement, and circulation paths — ensuring comfort for both everyday meals and formal entertaining.',
        //             features: ['Table Position','Chair Clearance','Sideboard Zone','Circulation Path','Bar Area','Entry Flow']
        //         },
        //         {
        //             name:  'Dining Room Furniture Plan',
        //             image: 'images/diningroom2.jpg',
        //             pdf:   'pdfs/diningroom-furniture.pdf',
        //             desc:  'A furniture specification plan detailing dining table shape and dimensions, chair style and count, display cabinet, bar trolley or drinks unit, and centrepiece lighting position above the table.',
        //             features: ['Dining Table','Chair Count','Display Cabinet','Drinks Unit','Pendant Light','Rug Placement']
        //         },
        //         {
        //             name:  'Dining Room Elevation Plan',
        //             image: 'imagesdiningroom3.jpg',
        //             pdf:   'pdfs/diningroom-elevation.pdf',
        //             desc:  'Wall elevation drawings covering the feature buffet wall, wall panelling or wainscoting design, artwork arrangement, mirror positioning, and pendant drop height above the dining table.',
        //             features: ['Buffet Wall','Wainscoting','Artwork Layout','Mirror Position','Pendant Drop','Cornice Detail']
        //         }
        //     ]
        // }

        /* ← To add more collections, copy the pattern above and register below in triggers[] */
    };

    /* ── DOM refs ── */
    const overlay      = document.getElementById('generic-modal-overlay');
    const modalTag     = document.getElementById('generic-modal-tag');
    const modalTitle   = document.getElementById('generic-modal-title');
    const thumbStrip   = document.getElementById('generic-thumb-strip');
    const viewerImg    = document.getElementById('generic-viewer-img');
    const viewerName   = document.getElementById('generic-viewer-name');
    const viewerDesc   = document.getElementById('generic-viewer-desc');
    const viewerChips  = document.getElementById('generic-viewer-chips');
    const counter      = document.getElementById('generic-counter');
    const btnPrev      = document.getElementById('generic-prev');
    const btnNext      = document.getElementById('generic-next');
    const btnClose     = document.getElementById('generic-modal-close');
    const btnFull      = document.getElementById('generic-fullscreen-btn');
    const btnPdf       = document.getElementById('generic-pdf-btn');

    const lightbox     = document.getElementById('generic-lightbox');
    const lbImg        = document.getElementById('generic-lightbox-img');
    const lbCaption    = document.getElementById('generic-lightbox-caption');
    const lbClose      = document.getElementById('generic-lightbox-close');
    const lbPrev       = document.getElementById('generic-lightbox-prev');
    const lbNext       = document.getElementById('generic-lightbox-next');

    const pdfOverlay      = document.getElementById('generic-pdf-overlay');
    const pdfFrame        = document.getElementById('generic-pdf-frame');
    const pdfTitle        = document.getElementById('generic-pdf-title');
    const pdfDownload     = document.getElementById('generic-pdf-download');
    const pdfOpen         = document.getElementById('generic-pdf-open');
    const pdfClose        = document.getElementById('generic-pdf-close');
    const pdfFallback     = document.getElementById('generic-pdf-fallback');
    const pdfFallbackLink = document.getElementById('generic-pdf-fallback-link');

    let currentPlans = [];
    let currentIdx   = 0;

    /* ── Build thumbnails ── */
    function buildThumbs() {
        thumbStrip.innerHTML = currentPlans.map((p, i) => `
            <div class="office-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
                <img src="${p.image}" alt="${p.name}"/>
            </div>`).join('');
        thumbStrip.querySelectorAll('.office-thumb').forEach(t => {
            t.addEventListener('click', () => renderViewer(+t.dataset.idx));
            t.addEventListener('mouseenter', () => document.querySelector('.cursor-outline')?.classList.add('hovering'));
            t.addEventListener('mouseleave', () => document.querySelector('.cursor-outline')?.classList.remove('hovering'));
        });
    }

    /* ── Render active plan ── */
    function renderViewer(idx) {
        const p = currentPlans[idx];
        viewerImg.style.opacity = '0';
        viewerImg.src = p.image;
        viewerImg.onload = () => { viewerImg.style.opacity = '1'; };
        viewerName.textContent = p.name;
        viewerDesc.textContent = p.desc;
        viewerChips.innerHTML  = p.features.map(f => `<span>${f}</span>`).join('');
        counter.textContent    = `${idx + 1} / ${currentPlans.length}`;
        btnPrev.disabled       = idx === 0;
        btnNext.disabled       = idx === currentPlans.length - 1;
        btnPdf.style.display   = p.pdf ? 'flex' : 'none';
        thumbStrip.querySelectorAll('.office-thumb').forEach((t, i) =>
            t.classList.toggle('active', i === idx));
        currentIdx = idx;
    }

    /* ── Open modal with a specific collection ── */
    function openModal(collectionKey) {
        const col = collections[collectionKey];
        if (!col) return;
        currentPlans = col.plans;
        modalTag.textContent   = col.tag;
        modalTitle.textContent = col.title;
        buildThumbs();
        renderViewer(0);
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        refreshCursorTargets();
    }

    function closeModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    /* ── Lightbox ── */
    function openLightbox(idx) {
        lbImg.src             = currentPlans[idx].image;
        lbCaption.textContent = currentPlans[idx].name;
        lbPrev.disabled       = idx === 0;
        lbNext.disabled       = idx === currentPlans.length - 1;
        lightbox.classList.add('open');
        refreshCursorTargets();
    }
    function closeLightbox() { lightbox.classList.remove('open'); }
    function lbNavigate(dir) {
        const next = currentIdx + dir;
        if (next >= 0 && next < currentPlans.length) { currentIdx = next; openLightbox(next); }
    }

    /* ── PDF viewer ── */
    function openPdf(idx) {
        const p = currentPlans[idx];
        if (!p.pdf) return;
        pdfTitle.textContent      = p.name + ' — PDF';
        pdfDownload.href          = p.pdf;
        pdfDownload.download      = p.name + '.pdf';
        pdfOpen.href              = p.pdf;
        pdfFallbackLink.href      = p.pdf;
        pdfFrame.src              = p.pdf;
        pdfFrame.style.display    = 'block';
        pdfFallback.style.display = 'none';
        pdfFrame.onerror = () => {
            pdfFrame.style.display    = 'none';
            pdfFallback.style.display = 'flex';
        };
        pdfOverlay.classList.add('open');
        refreshCursorTargets();
    }
    function closePdf() {
        pdfOverlay.classList.remove('open');
        document.body.style.overflow = '';
        setTimeout(() => { pdfFrame.src = ''; }, 300);
    }

    /* ── Triggers: register each collection's card + overlay btn ── */
    const triggers = [
        { key: 'kitchen',    cardClass: '.kitchen-plans-card',    btnClass: '.kitchen-overlay-btn'    },
        { key: 'bathroom',   cardClass: '.bathroom-plans-card',   btnClass: '.bathroom-overlay-btn'   },
        { key: 'livingroom', cardClass: '.livingroom-plans-card', btnClass: '.livingroom-overlay-btn' },
        { key: 'bedroom',    cardClass: '.bedroom-plans-card',    btnClass: '.bedroom-overlay-btn'    },
        { key: 'diningroom', cardClass: '.diningroom-plans-card', btnClass: '.diningroom-overlay-btn' },
    ];
    triggers.forEach(({ key, cardClass, btnClass }) => {
        document.querySelectorAll(`${cardClass}, ${btnClass}`).forEach(el => {
            el.addEventListener('click', () => openModal(key));
        });
    });

    /* ── Controls ── */
    btnClose.addEventListener('click', closeModal);
    btnPrev.addEventListener('click',  () => { if (currentIdx > 0) renderViewer(currentIdx - 1); });
    btnNext.addEventListener('click',  () => { if (currentIdx < currentPlans.length - 1) renderViewer(currentIdx + 1); });
    btnFull.addEventListener('click',  () => openLightbox(currentIdx));
    btnPdf.addEventListener('click',   () => openPdf(currentIdx));
    viewerImg.addEventListener('click', () => openLightbox(currentIdx));
    viewerImg.style.cursor = 'none';

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click',  () => lbNavigate(-1));
    lbNext.addEventListener('click',  () => lbNavigate(1));

    pdfClose.addEventListener('click', closePdf);
    pdfOverlay.addEventListener('click', e => { if (e.target === pdfOverlay) closePdf(); });
    overlay.addEventListener('click',   e => { if (e.target === overlay) closeModal(); });
    lightbox.addEventListener('click',  e => { if (e.target === lightbox) closeLightbox(); });

    /* ── Keyboard ── */
    document.addEventListener('keydown', e => {
        if (pdfOverlay.classList.contains('open')) {
            if (e.key === 'Escape') closePdf(); return;
        }
        if (lightbox.classList.contains('open')) {
            if (e.key === 'Escape')     closeLightbox();
            if (e.key === 'ArrowRight') lbNavigate(1);
            if (e.key === 'ArrowLeft')  lbNavigate(-1);
            return;
        }
        if (overlay.classList.contains('open')) {
            if (e.key === 'Escape')                                              closeModal();
            if (e.key === 'ArrowRight' && currentIdx < currentPlans.length - 1) renderViewer(currentIdx + 1);
            if (e.key === 'ArrowLeft'  && currentIdx > 0)                        renderViewer(currentIdx - 1);
            if (e.key === 'Enter' || e.key === 'f')                              openLightbox(currentIdx);
            if (e.key === 'p')                                                   openPdf(currentIdx);
        }
    });

    /* ── Cursor ── */
    function refreshCursorTargets() {
        const outline = document.querySelector('.cursor-outline');
        if (!outline) return;
        document.querySelectorAll(
            '.office-modal button, .office-thumb, .office-viewer-imgwrap, ' +
            '.lightbox-arrow, .lightbox-close, .office-pdf-modal button, .pdf-action-btn'
        ).forEach(el => {
            el.addEventListener('mouseenter', () => outline.classList.add('hovering'));
            el.addEventListener('mouseleave', () => outline.classList.remove('hovering'));
        });
    }

})();
