        // 1. SPA Routing Logic
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active-link');
                if(link.getAttribute('data-page') === pageId) {
                    link.classList.add('active-link');
                }
            });
            
            // Close mobile menu if open
            document.getElementById('navLinks').classList.remove('active');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Re-trigger stats animation if home page
            if(pageId === 'home') {
                animateStats();
            }
        }

        function scrollToSection(sectionId) {
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if(element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }

        // 2. Mobile Menu Toggle
        function toggleMenu() {
            document.getElementById('navLinks').classList.toggle('active');
        }

        // 3. Before/After Slider Logic
        function updateSlider(value) {
            document.getElementById('baBefore').style.width = value + '%';
            document.getElementById('baHandle').style.left = value + '%';
        }

        // 4. FAQ Accordion Logic
        function toggleFaq(element) {
            const item = element.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.faq-item').forEach(faq => {
                faq.classList.remove('active');
            });
            
            // Open clicked if it wasn't active
            if(!isActive) {
                item.classList.add('active');
            }
        }

        // 5. Animated Statistics (Intersection Observer)
        let statsAnimated = false;
        function animateStats() {
            if(statsAnimated) return;
            
            const statsSection = document.getElementById('stats-section');
            if(!statsSection) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting) {
                        const counters = document.querySelectorAll('.stat-number');
                        counters.forEach(counter => {
                            const target = +counter.getAttribute('data-target');
                            const duration = 2000; // 2 seconds
                            const increment = target / (duration / 16); // 60fps
                            
                            let current = 0;
                            const updateCounter = () => {
                                current += increment;
                                if(current < target) {
                                    counter.innerText = Math.ceil(current) + (target > 100 ? '+' : '');
                                    requestAnimationFrame(updateCounter);
                                } else {
                                    counter.innerText = target + (target > 100 ? '+' : '');
                                }
                            };
                            updateCounter();
                        });
                        statsAnimated = true;
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(statsSection);
        }

        // Initialize stats animation on load if home is visible
        window.addEventListener('load', () => {
            animateStats();
        });

        // 6. Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if(window.scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            } else {
                header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
            }
        });
   