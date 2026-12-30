// Project Data
const projectData = {
    medplus: {
        icon: 'fa-heartbeat',
        title: 'MedPlus Analytics',
        tech: 'Python, SQL, HTML, Power BI',
        description: 'Analyzed 500+ sample patient records, developed 6+ SQL database tables, and implemented 10 healthcare analytics features. Created interactive dashboards for patient trends, admissions, diagnosis and revenue.',
        links: '<a href="https://github.com/aysshaseethika/Medplus-healthcare-analytics" target="_blank" class="project-link"><i class="fab fa-github"></i> View on GitHub</a>',
        status: ''
    },
    nanocomposites: {
        icon: 'fa-atom',
        title: 'Green Synthesis and Anticancer Evaluation of Ti–Zn–Ag Nanocomposites',
        tech: 'Green synthesis, nanoparticle characterization, in-vitro cytotoxicity assay',
        description: 'Synthesizing trimetallic Ti–Zn–Ag nanocomposites using Calotropis gigantea leaf extract. Characterizing nanoparticles to study their structural and morphological properties. Evaluating anticancer activity against PC-3 and HL-60 cancer cell lines.',
        links: '',
        status: '<span class="status-badge ongoing">Ongoing</span>'
    },
    agridoc: {
        icon: 'fa-leaf',
        title: 'Agri Doc – AI-Based Crop Disease Detection',
        tech: 'Python (ML image classification), HTML',
        description: 'Built a web-based system achieving 83.33% accuracy. Identified plant diseases from leaf images and provided natural remedies and prevention advice via an upload-to-report interface.',
        links: '<a href="https://github.com/aysshaseethika/Agri-Doc--app" target="_blank" class="project-link"><i class="fab fa-github"></i> View on GitHub</a>',
        status: '<span class="achievement-badge"><i class="fas fa-trophy"></i> 3rd Place, Bio Hackathon</span>'
    },
    scp: {
        icon: 'fa-seedling',
        title: 'Single Cell Protein (SCP)-Based Nutritional Supplement',
        tech: 'Mini Project',
        description: 'Formulated a supplement with spirulina, green banana flour, rosehip powder and natural sweeteners for sugar craving control and wound healing. Analyzed protein, carbohydrate, pH, moisture and solubility to evaluate nutritional quality and stability.',
        links: '',
        status: ''
    }
};

// Certification Data
const certData = {
    genai: {
        icon: 'fa-certificate',
        title: 'Generative AI Productivity Skills',
        issuer: 'Microsoft & LinkedIn'
    },
    ai: {
        icon: 'fa-brain',
        title: 'Digital Skills: Artificial Intelligence',
        issuer: 'Accenture'
    },
    envbio: {
        icon: 'fa-leaf',
        title: 'Environmental Biotechnology',
        issuer: 'NPTEL'
    },
    biomech: {
        icon: 'fa-bone',
        title: 'Biomechanics',
        issuer: 'NPTEL'
    },
    nutrition: {
        icon: 'fa-baby',
        title: 'Maternal, Infant and Young Child Nutrition',
        issuer: 'NPTEL'
    },
    foodpack: {
        icon: 'fa-box',
        title: 'Modern Food Packaging and Technology',
        issuer: 'NPTEL'
    },
    blockchain: {
        icon: 'fa-link',
        title: 'Blockchain Foundation Programme',
        issuer: 'Kerala Blockchain Academy (2025)'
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
        navbar.style.boxShadow = '0 4px 16px rgba(54, 69, 79, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(54, 69, 79, 0.08)';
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
document.querySelectorAll('.skill-category, .project-card, .experience-content, .cert-card, .about-education, .activity-card').forEach(el => {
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
        color: #6B8E5E !important;
    }
    .nav-link.active::before {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Typing effect for hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 60);
        }
    };
    setTimeout(typeWriter, 1200);
}

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
    }
});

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
            projectModal.querySelector('.modal-icon').innerHTML = `<i class="fas ${project.icon}"></i>`;
            projectModal.querySelector('.modal-title').textContent = project.title;
            projectModal.querySelector('.modal-tech').textContent = project.tech;
            projectModal.querySelector('.modal-description').textContent = project.description;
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
            certModal.querySelector('.modal-icon').innerHTML = `<i class="fas ${cert.icon}"></i>`;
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

// 3D tilt effect for cards
document.querySelectorAll('.skill-category, .project-card, .cert-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Floating elements animation
const floatingElements = document.querySelectorAll('.image-frame');
floatingElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.animationPlayState = 'paused';
    });
    el.addEventListener('mouseleave', () => {
        el.style.animationPlayState = 'running';
    });
});

// Skill items pop animation
document.querySelectorAll('.skill-list li').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
});

// Experience items stagger animation
document.querySelectorAll('.experience-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
});

// Smooth reveal on scroll for navigation items
document.querySelectorAll('.nav-link').forEach((link, index) => {
    link.style.opacity = '0';
    link.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`;
});

const navStyle = document.createElement('style');
navStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(navStyle);

// Console message
console.log('Premium Portfolio Website Loaded Successfully!');
console.log('Designed with elegant colors: Ivory, Sage Green, Charcoal, and Gold');
