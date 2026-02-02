/* ===========================
   Paletti Ristopub - Script
   Mobile-optimized build
   =========================== */

document.addEventListener('DOMContentLoaded', function () {

    // ---- Page Loader ----
    var loader = document.getElementById('pageLoader');
    window.addEventListener('load', function () {
        setTimeout(function () { loader.classList.add('loaded'); }, 600);
    });
    setTimeout(function () { loader.classList.add('loaded'); }, 3000);

    // ---- Device detection ----
    var isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    var isMobile = window.innerWidth <= 968;

    window.addEventListener('resize', function () {
        isMobile = window.innerWidth <= 968;
    });

    // ---- Custom Cursor (desktop only) ----
    var cursor = document.getElementById('cursor');

    if (!isTouch && cursor) {
        var mouseX = 0, mouseY = 0;
        var cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        var hoverTargets = document.querySelectorAll('a, button, .menu-card, .contact-card');
        hoverTargets.forEach(function (el) {
            el.addEventListener('mouseenter', function () { cursor.classList.add('hovering'); });
            el.addEventListener('mouseleave', function () { cursor.classList.remove('hovering'); });
        });
    } else if (cursor) {
        cursor.style.display = 'none';
    }

    // ---- Navigation ----
    var nav = document.getElementById('nav');
    var mobileToggle = document.getElementById('mobileToggle');
    var navLinks = document.getElementById('navLinks');
    var navLinkItems = document.querySelectorAll('.nav-link');

    // Scroll: nav background + active link
    var scrollTicking = false;
    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            requestAnimationFrame(function () {
                onScroll();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });

    function onScroll() {
        var scrollY = window.scrollY;

        // Nav style
        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active link
        updateActiveLink(scrollY);

        // Hero parallax (desktop only)
        if (!isMobile) {
            var heroContent = document.querySelector('.hero-content');
            var windowH = window.innerHeight;
            if (heroContent && scrollY < windowH) {
                var progress = scrollY / windowH;
                heroContent.style.transform = 'translateY(' + (scrollY * 0.3) + 'px)';
                heroContent.style.opacity = Math.max(0, 1 - progress * 1.5);
            }
        }

        // Scroll indicator fade
        var scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.style.opacity = scrollY > 100 ? '0' : '';
        }

        // Mobile sticky CTA
        var mobileCta = document.getElementById('mobileCta');
        if (mobileCta) {
            if (scrollY > window.innerHeight * 0.5) {
                mobileCta.classList.add('visible');
            } else {
                mobileCta.classList.remove('visible');
            }
        }
    }

    function updateActiveLink(scrollY) {
        var sections = document.querySelectorAll('section[id]');
        var adjusted = scrollY + 120;
        sections.forEach(function (section) {
            var top = section.offsetTop - 120;
            var bottom = top + section.offsetHeight;
            var id = section.getAttribute('id');
            if (adjusted >= top && adjusted < bottom) {
                navLinkItems.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Mobile menu toggle
    mobileToggle.addEventListener('click', function () {
        var isOpen = navLinks.classList.contains('open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    function openMenu() {
        mobileToggle.classList.add('active');
        navLinks.classList.add('open');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.classList.remove('menu-open');
    }

    // Close menu on link click
    navLinkItems.forEach(function (link) {
        link.addEventListener('click', function () {
            closeMenu();
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
            closeMenu();
        }
    });

    // ---- Hero Title Split Text ----
    var splitElements = document.querySelectorAll('[data-split]');
    splitElements.forEach(function (el) {
        var text = el.textContent;
        el.textContent = '';
        text.split('').forEach(function (char, i) {
            var span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = (0.4 + i * 0.05) + 's';
            el.appendChild(span);
        });
    });

    // ---- Section Title Word Reveal ----
    var revealTitles = document.querySelectorAll('[data-reveal]');
    revealTitles.forEach(function (title) {
        var text = title.textContent.trim();
        title.textContent = '';
        text.split(/\s+/).forEach(function (word, i) {
            var wordWrap = document.createElement('span');
            wordWrap.className = 'word';
            var wordInner = document.createElement('span');
            wordInner.className = 'word-inner';
            wordInner.textContent = word;
            wordInner.style.transitionDelay = (i * 0.12) + 's';
            wordWrap.appendChild(wordInner);
            title.appendChild(wordWrap);
        });
    });

    // ---- Hero Slider ----
    var slides = document.querySelectorAll('.hero-slide');
    var dots = document.querySelectorAll('.slider-dot');
    var currentSlide = 0;
    var slideInterval;

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    function startSlider() { slideInterval = setInterval(nextSlide, 5000); }
    function resetSlider() { clearInterval(slideInterval); startSlider(); }

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            goToSlide(parseInt(this.getAttribute('data-slide')));
            resetSlider();
        });
    });

    if (slides.length > 1) startSlider();

    // Touch swipe for hero slider
    var heroEl = document.querySelector('.hero');
    var touchStartX = 0;
    var touchEndX = 0;

    if (heroEl) {
        heroEl.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        heroEl.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    goToSlide((currentSlide + 1) % slides.length);
                } else {
                    goToSlide((currentSlide - 1 + slides.length) % slides.length);
                }
                resetSlider();
            }
        }, { passive: true });
    }

    // ---- Intersection Observer ----
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    // Fade-in elements
    var animateEls = document.querySelectorAll('.animate-on-scroll, .animate-left, .animate-right');
    var animObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animObs.unobserve(entry.target);
            }
        });
    }, observerOptions);
    animateEls.forEach(function (el) { animObs.observe(el); });

    // Stagger children
    var staggerGroups = document.querySelectorAll('.stagger-children');
    var staggerObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                staggerObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    staggerGroups.forEach(function (el) { staggerObs.observe(el); });

    // Title word reveal
    var titleObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Reveal sibling divider
                var next = entry.target.nextElementSibling;
                if (next && next.classList.contains('section-divider')) {
                    setTimeout(function () { next.classList.add('revealed'); }, 400);
                }
                // Reveal divider inside parent
                var parentDiv = entry.target.parentElement.querySelector('.section-divider');
                if (parentDiv && parentDiv !== next) {
                    setTimeout(function () { parentDiv.classList.add('revealed'); }, 400);
                }
                titleObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    revealTitles.forEach(function (el) { titleObs.observe(el); });

    // Image reveal
    var imageReveals = document.querySelectorAll('.image-reveal');
    var imgObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                imgObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    imageReveals.forEach(function (el) { imgObs.observe(el); });

    // ---- Smooth Scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var offset = isMobile ? 60 : 70;
                var top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    // ---- Desktop-only interactions ----
    if (!isTouch) {
        // Menu card 3D tilt
        var menuCards = document.querySelectorAll('.menu-card');
        menuCards.forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var rotateX = (y - rect.height / 2) / (rect.height / 2) * -5;
                var rotateY = (x - rect.width / 2) / (rect.width / 2) * 5;
                card.style.transform = 'translateY(-15px) perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
            });
            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });

        // Magnetic buttons
        var buttons = document.querySelectorAll('.btn');
        buttons.forEach(function (btn) {
            btn.addEventListener('mousemove', function (e) {
                var rect = btn.getBoundingClientRect();
                var x = e.clientX - rect.left - rect.width / 2;
                var y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = 'translate(' + (x * 0.12) + 'px, ' + (y * 0.12) + 'px)';
            });
            btn.addEventListener('mouseleave', function () {
                btn.style.transform = '';
            });
        });
    }

    // ---- Initial scroll check ----
    onScroll();

});
