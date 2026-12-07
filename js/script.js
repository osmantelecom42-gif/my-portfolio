/* ============================================================
   MD Marufur Rahman - Personal Portfolio
   2nd Evaluation Practical | JavaScript interactivity
   1. Mobile menu toggle
   2. Skill bars animate when scrolled into view
   3. Active navigation link on scroll
   4. Header shadow on scroll + back-to-top button
   5. Contact form validation + success message
   6. Footer year
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- 1. Mobile menu toggle ---------- */
    var menuToggle = document.getElementById('menuToggle');
    var navMenu = document.getElementById('navMenu');
    menuToggle.addEventListener('click', function () {
        navMenu.classList.toggle('open');
        menuToggle.innerHTML = navMenu.classList.contains('open') ? '&times;' : '&#9776;';
    });
    // Close the menu after a link is tapped (mobile)
    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navMenu.classList.remove('open');
            menuToggle.innerHTML = '&#9776;';
        });
    });

    /* ---------- 2. Skill bars animate on scroll ---------- */
    var skillFills = document.querySelectorAll('.skill-bar-fill');
    var skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var fill = entry.target;
                fill.style.width = fill.getAttribute('data-progress') + '%';
                skillObserver.unobserve(fill);
            }
        });
    }, { threshold: 0.5 });
    skillFills.forEach(function (fill) { skillObserver.observe(fill); });

    /* ---------- 3. Active navigation link on scroll ---------- */
    var sections = document.querySelectorAll('header[id], section[id]');
    var navLinks = document.querySelectorAll('.nav-menu a');
    function setActiveLink() {
        var current = 'home';
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    /* ---------- 4. Header shadow + back-to-top button ---------- */
    var nav = document.querySelector('.nav');
    var backToTop = document.getElementById('backToTop');
    function onScroll() {
        nav.classList.toggle('scrolled', window.scrollY > 10);
        backToTop.classList.toggle('show', window.scrollY > 400);
        setActiveLink();
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- 5. Contact form validation + success message ---------- */
    var form = document.getElementById('contactForm');
    var successMsg = document.getElementById('formSuccess');
    form.addEventListener('submit', function (event) {
        var valid = true;
        form.querySelectorAll('[required]').forEach(function (field) {
            if (!field.value.trim()) {
                field.classList.add('error');
                valid = false;
            } else {
                field.classList.remove('error');
            }
        });
        var email = document.getElementById('email');
        if (email.value && email.value.indexOf('@') === -1) {
            email.classList.add('error');
            valid = false;
        }
        if (!valid) {
            event.preventDefault();
            alert('Please fill in all fields correctly before sending.');
            return;
        }
        successMsg.style.display = 'block';
    });

    /* ---------- 6. Footer year ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();
});
