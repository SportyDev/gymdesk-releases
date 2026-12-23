document.addEventListener('DOMContentLoaded', () => {
    /* 1. Scroll Reveal Bidireccional (aparece al entrar, desaparece al salir) */
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));

    /* 2. Píldora deslizante en Navbar (ScrollSpy) */
    const navTrack = document.getElementById('nav-pill-track');
    const navIndicator = document.getElementById('nav-indicator');
    const navLinks = navTrack ? Array.from(navTrack.querySelectorAll('a')) : [];

    function moveIndicator(activeLink) {
        if (!activeLink || !navIndicator) return;
        navLinks.forEach(l => l.classList.remove('active'));
        activeLink.classList.add('active');
        navIndicator.style.width = `${activeLink.offsetWidth}px`;
        navIndicator.style.transform = `translateX(${activeLink.offsetLeft - 5}px)`;
    }

    if (navLinks.length > 0) {
        moveIndicator(navLinks[0]);

        const sections = navLinks
            .map(link => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        const spyObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const match = navLinks.find(l => l.getAttribute('href') === `#${entry.target.id}`);
                        if (match) moveIndicator(match);
                    }
                });
            },
            { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
        );

        sections.forEach(sec => spyObserver.observe(sec));
        window.addEventListener('resize', () => {
            const current = navTrack.querySelector('a.active') || navLinks[0];
            moveIndicator(current);
        });
    }

    /* 3. Efecto Flashlight en tarjetas */
    document.querySelectorAll('.glass-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    /* 4. Inclinación 3D sutil en el visor */
    const frame = document.getElementById('window-frame');
    if (frame && window.matchMedia('(pointer: fine)').matches) {
        frame.addEventListener('mousemove', e => {
            const rect = frame.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            frame.style.transform = `rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
        });
        frame.addEventListener('mouseleave', () => {
            frame.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }

    /* 5. Visor interactivo de capturas (Tabs) */
    const screens = {
        recepcion: { src: 'assets/recepcion.png', title: 'GYMDESK · RECEPCIÓN EN VIVO' },
        miembros: { src: 'assets/miembros.png', title: 'GYMDESK · DIRECTORIO DE MIEMBROS' },
        pos: { src: 'assets/pos.png', title: 'GYMDESK · CAJA Y PUNTO DE VENTA' },
        admin: { src: 'assets/admin.png', title: 'GYMDESK · RESUMEN EJECUTIVO Y ANALÍTICA' }
    };


    const imgEl = document.getElementById('app-screenshot');
    const fallbackEl = document.getElementById('screen-fallback');
    const fallbackPathEl = document.getElementById('fallback-path');
    const windowLabelEl = document.getElementById('window-label');

    if (imgEl) {
        const loadScreen = key => {
            const item = screens[key];
            if (!item) return;
            windowLabelEl.textContent = item.title;
            fallbackPathEl.textContent = item.src;
            imgEl.style.opacity = '0.25';
            imgEl.style.display = 'block';
            fallbackEl.style.display = 'none';
            imgEl.src = item.src;
        };

        imgEl.addEventListener('load', () => {
            imgEl.style.opacity = '1';
            fallbackEl.style.display = 'none';
        });

        imgEl.addEventListener('error', () => {
            imgEl.style.display = 'none';
            fallbackEl.style.display = 'flex';
        });

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                loadScreen(btn.dataset.screen);
            });
        });
    }

    /* 6. Partículas más dinámicas y densas */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const particles = [];
        const COUNT = 90;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < COUNT; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 2.1 + 0.5,
                vy: Math.random() * 0.75 + 0.25,
                vx: (Math.random() - 0.5) * 0.45,
                a: Math.random() * 0.55 + 0.15
            });
        }

        const loop = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const glow = getComputedStyle(document.documentElement).getPropertyValue('--glow-rgb').trim() || '255,255,255';
            for (const p of particles) {
                p.y -= p.vy; // Suben suavemente como chispas/humo en la luz
                p.x += p.vx;
                if (p.y < -6) { p.y = canvas.height + 6; p.x = Math.random() * canvas.width; }
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${glow}, ${p.a})`;
                ctx.fill();
            }
            requestAnimationFrame(loop);
        };
        loop();
    }
});
