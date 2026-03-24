 
        // Particles
        function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 60; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                p.style.left = Math.random() * 100 + '%';
                p.style.animationDelay = Math.random() * 20 + 's';
                p.style.animationDuration = (16 + Math.random() * 12) + 's';
                container.appendChild(p);
            }
        }
        createParticles();

        // Scroll Reveal
        function revealOnScroll() {
            document.querySelectorAll('.reveal').forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 120) {
                    el.classList.add('active');
                }
            });
        }
        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();

        // Counter Animation
        function animateCounters() {
            document.querySelectorAll('.stat-number').forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                let count = 0;
                const increment = Math.ceil(target / 80);

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = count;
                    }
                }, 30);
            });
        }

        // Trigger counters when stats section is in view
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(document.querySelector('.stats'));

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Simple modal alerts
        function showModal() {
            alert("Welcome to Transform Wangige! 🚀\n\nRegistration opens soon.\n\nContact: transformwangige@gmail.com");
        }

        function showDonate() {
            alert("Thank you for wanting to support us 💚\n\nYour help will buy laptops, provide internet, and bring expert mentors.\n\nContact: transformwangige@gmail.com");
        }

        function toggleMenu() {
            alert("Mobile menu coming soon! 📱");
        }

        // Optional subtle parallax on hero
        window.addEventListener('scroll', () => {
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                const scroll = window.pageYOffset;
                heroContent.style.transform = `translateY(${scroll * 0.3}px)`;
            }
        });
