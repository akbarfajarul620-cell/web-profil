// Typing Animation
const texts = ["Creative Developer", "UI/UX Designer", "Problem Solver", "Tech Enthusiast", "Web Developer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    
    document.getElementById("typing-text").textContent = letter;
    
    if (letter.length === currentText.length) {
        setTimeout(() => {
            index = 0;
            count++;
            type();
        }, 2000);
    } else {
        setTimeout(type, 100);
    }
}

type();

// Scroll Animation
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= windowHeight - 100;
}

function handleScrollAnimation() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (isElementInViewport(section)) {
            section.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimation);
handleScrollAnimation();

// Smooth Scroll for Navigation
document.querySelectorAll('.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Project Click Handler - Redirect to Project URL
function setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        // Get the URL from data-url attribute
        const projectUrl = card.getAttribute('data-url');
        
        if (projectUrl) {
            // Make entire card clickable
            card.style.cursor = 'pointer';
            
            // Click event for the card
            card.addEventListener('click', function(e) {
                // Prevent if clicking on the demo button (to avoid double trigger)
                if (e.target.classList.contains('project-demo-btn') || 
                    e.target.closest('.project-demo-btn')) {
                    return;
                }
                
                // Open project URL in new tab
                window.open(projectUrl, '_blank');
            });
            
            // Handle demo button click separately
            const demoBtn = card.querySelector('.project-demo-btn');
            if (demoBtn) {
                demoBtn.addEventListener('click', function(e) {
                    e.stopPropagation(); // Prevent card click event
                    window.open(projectUrl, '_blank');
                });
            }
        }
    });
}

// Initialize project cards
setupProjectCards();

// Form Submission with Email
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Create mailto link
        const mailtoLink = `mailto:akbarfajarul620@gmail.com?subject=Pesan dari ${encodeURIComponent(name)}&body=${encodeURIComponent(`Nama: ${name}%0AEmail: ${email}%0A%0APesan:%0A${message}`)}`;
        
        // Add loading effect
        const btn = form.querySelector('.btn');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.7';
        btn.disabled = true;
        
        // Open email client
        setTimeout(() => {
            window.location.href = mailtoLink;
            alert('📧 Terima kasih! Form akan membuka aplikasi email Anda.');
            form.reset();
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        }, 500);
    });
}

// Dynamic year in footer
const yearElement = document.querySelector('footer p');
if (yearElement) {
    yearElement.innerHTML = `&copy; ${new Date().getFullYear()} Fajarul Akbar. All rights reserved.`;
}

// Add animation on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
    
    // Add loading screen removal (optional)
    setTimeout(() => {
        const loading = document.querySelector('.loading');
        if (loading) {
            loading.classList.add('hide');
            setTimeout(() => loading.remove(), 500);
        }
    }, 500);
});

// Add hover sound effect (optional - just for fun)
const socialLinks = document.querySelectorAll('.social-links a');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        // Optional: Add subtle vibration or effect
        link.style.transform = 'translateY(-5px) scale(1.2)';
    });
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0) scale(1)';
    });
});

// Skill cards animation
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('click', () => {
        const skillName = card.querySelector('.skill-name').textContent;
        console.log(`Skill clicked: ${skillName}`);
        // Optional: Add toast notification
    });
});

// Parallax effect for header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const scrolled = window.pageYOffset;
    if (header && scrolled < 300) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
        header.style.opacity = 1 - scrolled / 500;
    }
});

// Add tooltip for project cards
const projects = document.querySelectorAll('.project-card');
projects.forEach(project => {
    project.addEventListener('mouseenter', (e) => {
        // Optional: Add custom tooltip
    });
});

// Prevent double click on form
let isSubmitting = false;
if (form) {
    form.addEventListener('submit', (e) => {
        if (isSubmitting) {
            e.preventDefault();
            return false;
        }
        isSubmitting = true;
        setTimeout(() => {
            isSubmitting = false;
        }, 3000);
    });
}

// Smooth reveal for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll, .project-card, .skill-card, .stat-card').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
});

// Console greeting
console.log("%c🚀 Portfolio Fajarul Akbar | Creative Developer", "color: #9b6b9e; font-size: 16px; font-weight: bold;");
console.log("%c✨ Website portfolio dengan fitur klik proyek langsung membuka website", "color: #c4c4c4; font-size: 12px;");