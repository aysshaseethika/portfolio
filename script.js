// Project Data
const projectData = {
    medplus: {
        title: 'MedPlus Analytics',
        category: 'AI · HEALTHCARE',
        subtitle: 'Healthcare Data Analytics Dashboard',
        tech: 'Python, SQL, HTML, Power BI',
        description: 'Analyzed 500+ sample patient records, developed 6+ SQL database tables, and implemented 10 healthcare analytics features. Created interactive dashboards for patient trends, admissions, diagnosis and revenue.',
        features: ['Patient record analysis', 'SQL database development', 'Interactive dashboards', 'Revenue analytics'],
        links: '<a href="https://github.com/aysshaseethika/Medplus-healthcare-analytics" target="_blank" class="project-link">View on GitHub</a>',
        status: ''
    },
    nanocomposites: {
        title: 'Green Synthesis and Anticancer Evaluation of Ti–Zn–Ag Nanocomposites',
        category: 'BIOTECH · RESEARCH',
        subtitle: 'Nanoparticle Research Project',
        tech: 'Green synthesis, nanoparticle characterization, in-vitro cytotoxicity assay',
        description: 'Synthesizing trimetallic Ti–Zn–Ag nanocomposites using Calotropis gigantea leaf extract. Characterizing nanoparticles to study their structural and morphological properties. Evaluating anticancer activity against PC-3 and HL-60 cancer cell lines.',
        features: ['Green synthesis', 'Nanoparticle characterization', 'In-vitro cytotoxicity assay', 'Cancer cell line testing'],
        links: '',
        status: '<span class="status-badge ongoing">Ongoing</span>'
    },
    agridoc: {
        title: 'Agri Doc – AI-Based Crop Disease Detection',
        category: 'AI · AGRITECH',
        subtitle: 'Crop Disease Detection & Recommendation App',
        tech: 'Python, Machine Learning, Image Classification, HTML',
        description: 'Built a web-based system achieving 83.33% accuracy. Identified plant diseases from leaf images and provided natural remedies and prevention advice via an upload-to-report interface.',
        features: ['Image upload & analysis', 'Disease results screen', 'Treatment recommendations', 'Downloadable reports'],
        links: '<a href="https://github.com/aysshaseethika/Agri-Doc--app" target="_blank" class="project-link">View on GitHub</a>',
        status: '<span class="achievement-badge">🏆 3rd Place, Bio Hackathon</span>'
    },
    scp: {
        title: 'Single Cell Protein (SCP)-Based Nutritional Supplement',
        category: 'BIOTECH · NUTRITION',
        subtitle: 'Nutritional Supplement Formulation',
        tech: 'Formulation, Proximate Analysis, pH Testing, Solubility Testing',
        description: 'Formulated a supplement with spirulina, green banana flour, rosehip powder and natural sweeteners for sugar craving control and wound healing. Analyzed protein, carbohydrate, pH, moisture and solubility to evaluate nutritional quality and stability.',
        features: ['Spirulina-based SCP', 'Green banana flour', 'Rosehip powder', 'Natural sweeteners'],
        links: '',
        status: ''
    }
};

// Certification Data
const certData = {
    blockchain: {
        title: 'Blockchain Foundation Programme',
        issuer: 'Kerala Blockchain Academy · 2025'
    },
    genai: {
        title: 'Generative AI Productivity Skills',
        issuer: 'Microsoft & LinkedIn'
    },
    ai: {
        title: 'Digital Skills: Artificial Intelligence',
        issuer: 'Accenture'
    },
    envbio: {
        title: 'Environmental Biotechnology',
        issuer: 'NPTEL'
    },
    biomech: {
        title: 'Biomechanics',
        issuer: 'NPTEL'
    },
    nutrition: {
        title: 'Maternal, Infant and Young Child Nutrition',
        issuer: 'NPTEL'
    },
    foodpack: {
        title: 'Modern Food Packaging and Technology',
        issuer: 'NPTEL'
    }
};

// Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(20, 184, 166, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(20, 184, 166, 0.1)';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.skill-category, .project-card, .experience-item, .cert-card, .about-education, .activity-card, .education-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    observer.observe(el);
});

// Active navigation link based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styling for navigation
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #0d9488 !important;
    }
    .nav-link.active::before {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Typing effect for hero description
const heroDescription = document.querySelector('.hero-description');
if (heroDescription) {
    const originalText = heroDescription.textContent;
    heroDescription.textContent = '';
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroDescription.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    };
    setTimeout(typeWriter, 1200);
}

// Modal functionality
const projectModal = document.getElementById('projectModal');
const certModal = document.getElementById('certModal');
const modalCloses = document.querySelectorAll('.modal-close');

// Open project modal
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-project');
        const project = projectData[projectId];
        
        if (project) {
            let featuresHTML = '';
            if (project.features && project.features.length > 0) {
                featuresHTML = '<ul class="project-features">' + project.features.map(f => `<li>${f}</li>`).join('') + '</ul>';
            }
            
            projectModal.querySelector('.modal-title').textContent = project.title;
            projectModal.querySelector('.modal-tech').textContent = project.category + ' — ' + project.tech;
            projectModal.querySelector('.modal-description').innerHTML = project.description + featuresHTML;
            projectModal.querySelector('.modal-links').innerHTML = project.links;
            projectModal.querySelector('.modal-status').innerHTML = project.status;
            
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Open certification modal
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
        const certId = card.getAttribute('data-cert');
        const cert = certData[certId];
        
        if (cert) {
            certModal.querySelector('.modal-title').textContent = cert.title;
            certModal.querySelector('.modal-issuer').textContent = cert.issuer;
            
            certModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modals
modalCloses.forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        projectModal.classList.remove('active');
        certModal.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    if (e.target === certModal) {
        certModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        projectModal.classList.remove('active');
        certModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Prevent event propagation for links inside cards
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease-in';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 3D tilt effect for cards
document.querySelectorAll('.project-card, .cert-card, .skill-category').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Floating animation for hero image
const imageFrame = document.querySelector('.image-frame');
if (imageFrame) {
    imageFrame.addEventListener('mouseenter', () => {
        imageFrame.style.animationPlayState = 'paused';
    });
    imageFrame.addEventListener('mouseleave', () => {
        imageFrame.style.animationPlayState = 'running';
    });
}

// Counter animation for stats (if added)
const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        updateCounter();
    });
};

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

// Smooth reveal for section titles
document.querySelectorAll('.section-title').forEach(title => {
    title.style.opacity = '0';
    title.style.transform = 'translateY(30px)';
    title.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.5 });
    
    titleObserver.observe(title);
});

// Glow effect on scroll
window.addEventListener('scroll', () => {
    const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    const glowIntensity = scrollPercent * 0.3;
    document.body.style.background = `linear-gradient(180deg, #f0fdfa 0%, #ecfeff ${50 + glowIntensity * 100}%, #f0f9ff 100%)`;
});

// Magnetic button effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// Console message
console.log('🧬 Premium Biotechnology Portfolio Loaded Successfully!');
console.log('✨ Featuring: Teal, Emerald & Blue color palette with smooth animations');
