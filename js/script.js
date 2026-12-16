/* ===========================================
   SAVORY — Restaurant Homepage
   Interactive Behaviors
   =========================================== */

(function () {
    'use strict';

    /* ===== NAVBAR SCROLL EFFECT ===== */
    const navbar = document.querySelector('.custom-navbar');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);

    /* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
    const navLinks = document.querySelectorAll('.nav-link, .btn[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();

            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu on link click
            const navCollapse = document.querySelector('.navbar-collapse');
            if (navCollapse.classList.contains('show')) {
                const toggler = document.querySelector('.navbar-toggler');
                toggler.click();
            }
        });
    });

    /* ===== SCROLL REVEAL ANIMATIONS ===== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                revealOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.feature-card, .testimonial-card, .section-header, .hero-content, .hero-image'
    );

    animatedElements.forEach(el => revealOnScroll.observe(el));

    /* ===== RESERVE BUTTON HANDLER ===== */
    const reserveButtons = document.querySelectorAll('.btn-reserve, .btn-reserve-lg');
    reserveButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showReservationModal();
        });
    });

    function showReservationModal() {
        const modal = document.createElement('div');
        modal.className = 'reservation-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <button class="modal-close" aria-label="Close">&times;</button>
                    <h3>Reserve Your Table</h3>
                    <p>Tell us a bit about your visit and we'll confirm shortly.</p>
                    <form class="reservation-form">
                        <div class="form-row">
                            <input type="text" placeholder="Full Name" required>
                            <input type="email" placeholder="Email" required>
                        </div>
                        <div class="form-row">
                            <input type="tel" placeholder="Phone Number" required>
                            <input type="number" placeholder="Number of Guests" min="1" max="20" required>
                        </div>
                        <div class="form-row">
                            <input type="date" required>
                            <input type="time" required>
                        </div>
                        <button type="submit" class="btn-submit">Confirm Reservation</button>
                    </form>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Trigger animation
        requestAnimationFrame(() => modal.classList.add('active'));

        // Close modal handlers
        const closeModal = () => {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
            }, 300);
        };

        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeModal();
        });

        // Form submit
        modal.querySelector('.reservation-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = e.target.querySelector('.btn-submit');
            submitBtn.textContent = '✓ Reservation Confirmed!';
            submitBtn.style.backgroundColor = '#8b9d77';
            setTimeout(closeModal, 2000);
        });
    }

    /* ===== AUTO-CLOSE MOBILE NAVBAR ON RESIZE ===== */
    window.addEventListener('resize', () => {
        const navCollapse = document.querySelector('.navbar-collapse');
        if (window.innerWidth >= 992 && navCollapse.classList.contains('show')) {
            const toggler = document.querySelector('.navbar-toggler');
            toggler.click();
        }
    });

    /* ===== INITIAL CALL ===== */
    handleScroll();
})();
