/* ===================================
   Campus Placement Portal - JavaScript
   Interactive Features & Functionality
   =================================== */

// ===================================
// Global Variables
// ===================================

const placementDrives = [
    {
        id: 1,
        company: "Google",
        role: "Software Engineer",
        package: "45 LPA",
        packageValue: 45,
        location: "Bangalore",
        deadline: "2030-02-15",
        eligibility: "7.5 CGPA",
        category: "high",
        roleType: "software",
        logo: "G"
    },
    {
        id: 2,
        company: "Microsoft",
        role: "Full Stack Developer",
        package: "38 LPA",
        packageValue: 38,
        location: "Hyderabad",
        deadline: "2024-02-20",
        eligibility: "7.0 CGPA",
        category: "high",
        roleType: "software",
        logo: "M"
    },
    {
        id: 3,
        company: "Amazon",
        role: "SDE-1",
        package: "32 LPA",
        packageValue: 32,
        location: "Bangalore",
        deadline: "2024-02-18",
        eligibility: "7.0 CGPA",
        category: "high",
        roleType: "software",
        logo: "A"
    },
    {
        id: 4,
        company: "TCS",
        role: "Software Developer",
        package: "7 LPA",
        packageValue: 7,
        location: "Multiple Locations",
        deadline: "2024-02-25",
        eligibility: "6.0 CGPA",
        category: "medium",
        roleType: "software",
        logo: "TCS"
    },
    {
        id: 5,
        company: "Infosys",
        role: "System Engineer",
        package: "6.5 LPA",
        packageValue: 6.5,
        location: "Pune",
        deadline: "2024-02-28",
        eligibility: "6.5 CGPA",
        category: "medium",
        roleType: "software",
        logo: "I"
    },
    {
        id: 6,
        company: "Wipro",
        role: "Project Engineer",
        package: "6 LPA",
        packageValue: 6,
        location: "Chennai",
        deadline: "2024-03-01",
        eligibility: "6.0 CGPA",
        category: "medium",
        roleType: "software",
        logo: "W"
    },
    {
        id: 7,
        company: "IBM",
        role: "Data Scientist",
        package: "18 LPA",
        packageValue: 18,
        location: "Bangalore",
        deadline: "2024-02-22",
        eligibility: "7.5 CGPA",
        category: "high",
        roleType: "data",
        logo: "IBM"
    },
    {
        id: 8,
        company: "Accenture",
        role: "Business Analyst",
        package: "8 LPA",
        packageValue: 8,
        location: "Gurgaon",
        deadline: "2024-02-24",
        eligibility: "6.5 CGPA",
        category: "medium",
        roleType: "analyst",
        logo: "ACC"
    },
    {
        id: 9,
        company: "Oracle",
        role: "Cloud Engineer",
        package: "22 LPA",
        packageValue: 22,
        location: "Bangalore",
        deadline: "2024-02-19",
        eligibility: "7.0 CGPA",
        category: "high",
        roleType: "software",
        logo: "O"
    },
    {
        id: 10,
        company: "Adobe",
        role: "Frontend Developer",
        package: "28 LPA",
        packageValue: 28,
        location: "Noida",
        deadline: "2024-02-21",
        eligibility: "7.5 CGPA",
        category: "high",
        roleType: "software",
        logo: "AD"
    }
];

let filteredDrives = [...placementDrives];

// ===================================
// DOM Content Loaded
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// ===================================
// Initialize Application
// ===================================

function initializeApp() {
    setupNavigation();
    setupThemeToggle();
    setupSmoothScroll();
    renderPlacementDrives();
    setupFilters();
    setupContactForm();
    setupModals();
    setupAnimations();
    createPlacementChart();
}

// ===================================
// Navigation Functions
// ===================================

function setupNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('.section, .hero');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });

        // Navbar background on scroll
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// Theme Toggle
// ===================================

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// ===================================
// Smooth Scroll
// ===================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Render Placement Drives
// ===================================

function renderPlacementDrives() {
    const drivesGrid = document.getElementById('drivesGrid');
    if (!drivesGrid) return;

    drivesGrid.innerHTML = '';

    if (filteredDrives.length === 0) {
        drivesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem;"></i>
                <h3>No placement drives found</h3>
                <p style="color: var(--text-secondary);">Try adjusting your filters</p>
            </div>
        `;
        return;
    }

    filteredDrives.forEach(drive => {
        const driveCard = createDriveCard(drive);
        drivesGrid.appendChild(driveCard);
    });
}

function createDriveCard(drive) {
    const card = document.createElement('div');
    card.className = 'drive-card';
    card.style.animation = 'fadeInUp 0.5s ease';
    
    const badgeClass = drive.category === 'high' ? 'badge-high' : 'badge-medium';
    const deadline = new Date(drive.deadline);
    const today = new Date();
    const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    
    card.innerHTML = `
        <div class="drive-header">
            <div class="company-logo">${drive.logo}</div>
            <span class="badge ${badgeClass}">${drive.package}</span>
        </div>
        <div class="drive-info">
            <h3>${drive.company}</h3>
            <p>${drive.role}</p>
        </div>
        <div class="drive-details">
            <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${drive.location}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-calendar-alt"></i>
                <span>Deadline: ${formatDate(drive.deadline)}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-graduation-cap"></i>
                <span>Eligibility: ${drive.eligibility}</span>
            </div>
        </div>
        <div class="drive-footer">
            <span style="color: var(--text-secondary); font-size: 0.9rem;">
                <i class="fas fa-clock"></i> ${daysLeft} days left
            </span>
            <button class="btn btn-primary" onclick="applyToDrive(${drive.id})">
                Apply Now
            </button>
        </div>
    `;
    
    return card;
}

// ===================================
// Filter Functions
// ===================================

function setupFilters() {
    const searchInput = document.getElementById('searchDrives');
    const packageFilter = document.getElementById('filterPackage');
    const roleFilter = document.getElementById('filterRole');

    if (searchInput) {
        searchInput.addEventListener('input', filterDrives);
    }
    if (packageFilter) {
        packageFilter.addEventListener('change', filterDrives);
    }
    if (roleFilter) {
        roleFilter.addEventListener('change', filterDrives);
    }
}

function filterDrives() {
    const searchTerm = document.getElementById('searchDrives')?.value.toLowerCase() || '';
    const packageFilter = document.getElementById('filterPackage')?.value || 'all';
    const roleFilter = document.getElementById('filterRole')?.value || 'all';

    filteredDrives = placementDrives.filter(drive => {
        const matchesSearch = drive.company.toLowerCase().includes(searchTerm) || 
                            drive.role.toLowerCase().includes(searchTerm);
        
        let matchesPackage = true;
        if (packageFilter === 'high') {
            matchesPackage = drive.packageValue >= 10;
        } else if (packageFilter === 'medium') {
            matchesPackage = drive.packageValue >= 5 && drive.packageValue < 10;
        } else if (packageFilter === 'entry') {
            matchesPackage = drive.packageValue < 5;
        }

        const matchesRole = roleFilter === 'all' || drive.roleType === roleFilter;

        return matchesSearch && matchesPackage && matchesRole;
    });

    renderPlacementDrives();
}

// ===================================
// Apply to Drive
// ===================================

function applyToDrive(driveId) {
    const drive = placementDrives.find(d => d.id === driveId);
    if (drive) {
        showNotification(`Application submitted for ${drive.company}!`, 'success');
        // Here you would typically send data to a backend
        console.log('Applied to:', drive);
    }
}

// ===================================
// Contact Form
// ===================================

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            console.log('Form submitted:', data);
        });
    }

    // Newsletter form
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Successfully subscribed to newsletter!', 'success');
            form.reset();
        });
    });
}

// ===================================
// Modals
// ===================================

function setupModals() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            showNotification('Login functionality coming soon!', 'info');
        });
    }

    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            showNotification('Registration functionality coming soon!', 'info');
        });
    }
}

// ===================================
// Notifications
// ===================================

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===================================
// Animations on Scroll
// ===================================

function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animatedElements = document.querySelectorAll('.resource-card, .stat-item, .highlight-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ===================================
// Placement Statistics Chart
// ===================================

function createPlacementChart() {
    const canvas = document.getElementById('placementChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Sample data
    const data = {
        labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
        values: [320, 380, 450, 480, 520, 580]
    };

    // Simple bar chart implementation
    const chartWidth = canvas.width = canvas.offsetWidth;
    const chartHeight = canvas.height = 300;
    const barWidth = chartWidth / data.labels.length - 20;
    const maxValue = Math.max(...data.values);
    const padding = 40;

    // Clear canvas
    ctx.clearRect(0, 0, chartWidth, chartHeight);

    // Draw bars
    data.values.forEach((value, index) => {
        const barHeight = (value / maxValue) * (chartHeight - padding * 2);
        const x = index * (barWidth + 20) + 20;
        const y = chartHeight - barHeight - padding;

        // Gradient
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');

        // Draw bar
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Draw value
        ctx.fillStyle = '#6b7280';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(value, x + barWidth / 2, y - 5);

        // Draw label
        ctx.fillText(data.labels[index], x + barWidth / 2, chartHeight - 10);
    });

    // Draw title
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 16px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('Students Placed Per Year', 10, 25);
}

// ===================================
// Utility Functions
// ===================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===================================
// Counter Animation
// ===================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate stats on scroll
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElements = entry.target.querySelectorAll('.stat-item h3');
            statElements.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number) {
                    stat.textContent = '0';
                    setTimeout(() => {
                        animateCounter(stat, number);
                    }, 200);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================================
// Add CSS for notifications
// ===================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
console.log('PlacementHub loaded successfully.');