document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       Preloader
       ========================================================================== */
    const preloader = document.getElementById('preloader');
    
    // Hide preloader after animation completes
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        
        // Initialize animations after preloader
        initAOS();
    }, 2200);

    /* ==========================================================================
       Custom Cursor
       ========================================================================== */
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    // Only enable custom cursor on desktop
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add slight delay for follower
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Add hover effect to interactive elements
        const hoverElements = document.querySelectorAll('a, button, .skill-tag, .project-card, .feature-box, .social-icon');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    /* ==========================================================================
       Particles.js Initialization
       ========================================================================== */
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 60,
                    "density": { "enable": true, "value_area": 800 }
                },
                "color": { "value": ["#00f0ff", "#8a2be2", "#ffffff"] },
                "shape": { "type": "circle" },
                "opacity": {
                    "value": 0.5,
                    "random": true,
                    "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": { "enable": true, "speed": 2, "size_min": 0.1, "sync": false }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#ffffff",
                    "opacity": 0.1,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": { "enable": true, "rotateX": 600, "rotateY": 1200 }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }

    /* ==========================================================================
       Typed.js Initialization
       ========================================================================== */
    if (typeof Typed !== 'undefined') {
        new Typed('.typing', {
            strings: [
                'Data Science Engineering Student.',
                'Machine Learning Enthusiast.',
                'Web Developer.',
                'Problem Solver.'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1500,
            loop: true
        });
    }

    /* ==========================================================================
       Navbar Scroll Effect & Active Link
       ========================================================================== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        // Navbar blur effect
        if (scrollY > 50) {
            header.classList.add('scrolled');
            scrollTopBtn.classList.add('active');
        } else {
            header.classList.remove('scrolled');
            scrollTopBtn.classList.remove('active');
        }

        // Active link highlighting
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       Scroll Progress Indicator
       ========================================================================== */
    const scrollBar = document.getElementById('scrollBar');
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollBar.style.width = scrolled + '%';
    });

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       Animated Skill Bars on Scroll
       ========================================================================== */
    const progressLines = document.querySelectorAll('.progress-line span');
    const skillsSection = document.getElementById('skills');
    
    let skillsAnimated = false;

    window.addEventListener('scroll', () => {
        if (!skillsSection) return;
        
        const sectionPos = skillsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;

        if (sectionPos < screenPos && !skillsAnimated) {
            progressLines.forEach(line => {
                const width = line.getAttribute('data-width');
                line.style.width = width;
                line.style.transition = "width 1.5s cubic-bezier(0.25, 1, 0.5, 1) 0.5s";
            });
            skillsAnimated = true;
        }
    });

    /* ==========================================================================
       Smooth Scrolling for Anchor Links
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll to Top functionality
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       Contact Form Submission
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Capture form input values
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const messageInput = document.getElementById('message').value.trim();
            
            // Validate empty fields
            if (!nameInput || !emailInput || !messageInput) {
                return; // Native HTML validation will handle this, but adding a fallback safeguard
            }
            
            const btn = contactForm.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            
            // Visual feedback
            btn.innerHTML = '<span>Preparing Email...</span> <i class="fas fa-spinner fa-spin"></i>';
            btn.style.opacity = '0.8';
            
            // Process and redirect
            setTimeout(() => {
                btn.innerHTML = '<span>Redirecting to Gmail</span> <i class="fas fa-envelope"></i>';
                btn.style.background = '#00f0ff';
                btn.style.color = '#000';
                
                // Format the email content
                const subject = encodeURIComponent(`Portfolio Contact Message from ${nameInput}`);
                const body = encodeURIComponent(`Name: ${nameInput}\n\nEmail: ${emailInput}\n\nMessage:\n${messageInput}`);
                
                // Construct Gmail compose link
                // morepartha@gmail.com is extracted from the user's contact information
                const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=morepartha@gmail.com&su=${subject}&body=${body}`;
                
                // Open Gmail compose automatically
                window.open(mailtoLink, '_blank');
                
                // Reset the form
                contactForm.reset();
                
                // Reset button to original state after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 600);
        });
    }

    /* ==========================================================================
       Set Current Year in Footer
       ========================================================================== */
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ==========================================================================
       AOS Initialization Function
       ========================================================================== */
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out-cubic',
                once: true,
                offset: 50,
                delay: 50
            });
        }
    }

    /* ==========================================================================
       Project Details Modal Logic
       ========================================================================== */
    const projectDetails = {
        'stock': {
            title: 'Stock Market Price Prediction',
            image: 'images/stock.png',
            description: 'Machine learning model to predict stock prices using historical financial data. Analyzes stock trends and predicts bullish/bearish market behavior with high accuracy. This project leverages advanced data science techniques to provide actionable insights for traders.',
            tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib'],
            features: [
                'Historical data analysis and preprocessing',
                'Feature engineering for stock trends',
                'Predictive modeling using regression techniques',
                'Interactive data visualization'
            ],
            github: '#',
            live: '#'
        },
        'toxic': {
            title: 'Toxic Comments Classification',
            image: 'images/toxic.png',
            description: 'Machine learning model that classifies toxic comments from social media platforms using NLP techniques and toxicity detection algorithms. Helps in moderating online communities by automatically flagging abusive, threatening, or toxic content.',
            tech: ['Python', 'NLP', 'Scikit-learn', 'NLTK', 'TensorFlow'],
            features: [
                'Text tokenization and preprocessing',
                'Multi-label text classification',
                'Deep learning sequence models',
                'High accuracy on varied toxic patterns'
            ],
            github: '#',
            live: '#'
        },
        'fetal': {
            title: 'FetalAI: Health Prediction',
            image: 'images/fetal.png',
            description: 'AI-powered healthcare solution that predicts and monitors fetal health conditions using machine learning algorithms for early risk detection. Analyzes cardiotocogram (CTG) data to classify fetal state and assist medical professionals.',
            tech: ['Python', 'Healthcare AI', 'Data Analysis', 'XGBoost', 'LightGBM'],
            features: [
                'Analysis of CTG medical data',
                'Multi-class classification (Normal, Suspect, Pathologic)',
                'Feature importance analysis for medical insights',
                'High-precision predictive modeling'
            ],
            github: '#',
            live: '#'
        },
        'green': {
            title: 'Greenclassify: Vegetable Classification',
            image: 'images/green.png',
            description: 'Deep learning-based image classification system that identifies and classifies vegetables using CNN models and computer vision techniques. Built to assist in automated checkout systems and agricultural sorting.',
            tech: ['Python', 'Deep Learning', 'CNN', 'TensorFlow', 'Keras'],
            features: [
                'Custom Convolutional Neural Network architecture',
                'Image augmentation and preprocessing',
                'Real-time vegetable detection and classification',
                'High accuracy on complex visual data'
            ],
            github: '#',
            live: '#'
        },
        'intern': {
            title: 'Internship Tracking and Mentor Platform',
            image: 'images/intern.png',
            description: 'Platform helping students track internship opportunities, connect with mentors, manage applications, and receive career guidance. Features a comprehensive dashboard for both students and industry mentors.',
            tech: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
            features: [
                'Student and Mentor user roles',
                'Application tracking system',
                'Real-time messaging and feedback',
                'Responsive and intuitive dashboard UI'
            ],
            github: '#',
            live: '#'
        }
    };

    const projectModal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const closeModalBtn = document.querySelector('.close-modal');
    const viewDetailsBtns = document.querySelectorAll('.view-details-btn');
    
    if (projectModal && viewDetailsBtns.length > 0) {
        viewDetailsBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = btn.getAttribute('data-project');
                const project = projectDetails[projectId];
                
                if (project) {
                    // Populate modal
                    modalBody.innerHTML = `
                        <div class="modal-banner">
                            <img src="${project.image}" alt="${project.title}">
                        </div>
                        <div class="modal-info">
                            <h2 class="modal-title">${project.title}</h2>
                            <p class="modal-desc">${project.description}</p>
                            
                            <div class="modal-grid">
                                <div class="modal-section">
                                    <h4>Key Features</h4>
                                    <ul>
                                        ${project.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                                    </ul>
                                </div>
                                <div class="modal-section">
                                    <h4>Technologies Used</h4>
                                    <div class="modal-tech">
                                        ${project.tech.map(t => `<span>${t}</span>`).join('')}
                                    </div>
                                </div>
                            </div>
                            
                            <div class="modal-actions">
                                <a href="${project.github}" class="btn-sm"><i class="fab fa-github"></i> View Source Code</a>
                                <a href="${project.live}" class="btn-sm" style="background: var(--primary); color: #000; border-color: var(--primary);"><i class="fas fa-external-link-alt"></i> Live Demo</a>
                            </div>
                        </div>
                    `;
                    
                    // Show modal
                    projectModal.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }
            });
        });
        
        // Close modal handlers
        const closeModal = () => {
            projectModal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        };
        
        if(closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
        
        const modalBackdrop = projectModal.querySelector('.modal-backdrop');
        if(modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && projectModal.classList.contains('active')) {
                closeModal();
            }
        });
    }
});
