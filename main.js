 
        // Page Load Transition
        document.addEventListener('DOMContentLoaded', function() {
            const pageTransition = document.getElementById('pageTransition');
            
            setTimeout(() => {
                pageTransition.classList.add('hidden');
            }, 1000);
            
            // Initialize animations after page loads
            setTimeout(initAnimations, 1200);
            
            // Animate stats counter
            animateStats();
            
            // Create particles
            createParticles();
            
            // Animate hero title underline
            setTimeout(() => {
                document.querySelector('.hero-content h1').classList.add('animate');
            }, 1500);
        });

        // Create Particle Animation
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random properties
                const size = Math.random() * 5 + 1;
                const posX = Math.random() * 100;
                const delay = Math.random() * 15;
                const duration = Math.random() * 10 + 10;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}%`;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                
                particlesContainer.appendChild(particle);
            }
        }

        // Custom Cursor
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Hover effect for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .service-card, .portfolio-item, .form-control, .expertise-category, .tech-item, .stat-item, .process-step, .testimonial-slide, .team-member, .contact-item');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });

        // Scroll Progress Bar
        window.onscroll = function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById("progressBar").style.width = scrolled + "%";
        };

        // Navbar Scroll Effect
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Mobile Menu Toggle - FIXED
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking on a link
        const navItems = document.querySelectorAll('.nav-links a');
        
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Contact Form Submission
        const contactForm = document.getElementById('contactForm');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const projectType = document.getElementById('projectType').value;
            const message = document.getElementById('message').value;
            
            // Create mailto link
            const subject = `New Contact Form Submission - ${projectType}`;
            const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AProject Type: ${projectType}%0D%0AMessage: ${message}`;
            
            // Open email client
            window.location.href = `mailto:noxzorx@gmail.com?subject=${subject}&body=${body}`;
            
            // Show success message
            alert('Thank you! We will get back to you shortly.');
            
            // Reset form
            contactForm.reset();
        });

        // Animate Stats Counter
        function animateStats() {
            const statNumbers = document.querySelectorAll('.stat-number');
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current);
                }, 16);
            });
        }

        // GSAP Animations
        function initAnimations() {
            // Register ScrollTrigger plugin
            gsap.registerPlugin(ScrollTrigger);
            
            // Hero section animations
            gsap.to('.hero-content h1', {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            });
            
            gsap.to('.hero-content p', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.3,
                ease: 'power3.out'
            });
            
            gsap.to('.btn', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.6,
                ease: 'power3.out'
            });
            
            // Section animations with staggered effects
            gsap.utils.toArray('.section-title').forEach(title => {
                gsap.from(title, {
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    scrollTrigger: {
                        trigger: title,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Service cards animation with rotation
            gsap.utils.toArray('.service-card').forEach((card, i) => {
                gsap.from(card, {
                    opacity: 0,
                    y: 50,
                    rotationY: 90,
                    duration: 0.8,
                    delay: i * 0.2,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Expertise categories animation with scale
            gsap.utils.toArray('.expertise-category').forEach((category, i) => {
                gsap.from(category, {
                    opacity: 0,
                    y: 50,
                    scale: 0.8,
                    duration: 0.8,
                    delay: i * 0.1,
                    scrollTrigger: {
                        trigger: category,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Portfolio items animation with 3D effect
            gsap.utils.toArray('.portfolio-item').forEach((item, i) => {
                gsap.from(item, {
                    opacity: 0,
                    y: 50,
                    rotationX: 45,
                    duration: 0.8,
                    delay: i * 0.1,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Process steps animation with bounce
            gsap.utils.toArray('.process-step').forEach((step, i) => {
                gsap.from(step, {
                    opacity: 0,
                    y: 50,
                    duration: 0.8,
                    delay: i * 0.2,
                    ease: 'bounce.out',
                    scrollTrigger: {
                        trigger: step,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Team members animation with fade
            gsap.utils.toArray('.team-member').forEach((member, i) => {
                gsap.from(member, {
                    opacity: 0,
                    y: 50,
                    duration: 0.8,
                    delay: i * 0.2,
                    scrollTrigger: {
                        trigger: member,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Contact form animation
            gsap.from('.contact-form', {
                opacity: 0,
                x: -50,
                duration: 1,
                scrollTrigger: {
                    trigger: '.contact-form',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });
            
            // Contact info animation
            gsap.from('.contact-info', {
                opacity: 0,
                x: 50,
                duration: 1,
                scrollTrigger: {
                    trigger: '.contact-info',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });
            
            // Floating animation for stats
            gsap.to('.stat-item', {
                y: -10,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut'
            });
        }