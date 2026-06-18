// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initFAQ();
    initCustomizer();
    initFloatingFlowers();
    initAnimations();
});

// Sticky Navbar Scroll Effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle hamburger icon between bars and times (close)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all active items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-content').style.maxHeight = null;
            });
            
            // If item wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

// Custom Bouquet Interactive Preview
function initCustomizer() {
    const dots = document.querySelectorAll('.option-dot');
    const previewBox = document.querySelector('.flower-box');
    const previewIcon = document.querySelector('.flower-preview-icon');
    
    const colors = {
        pink: {
            bg: 'linear-gradient(135deg, #fff5f6 0%, #ffeef1 100%)',
            border: '1px solid rgba(255, 141, 161, 0.3)',
            iconColor: '#ff8da1',
            statusText: 'Blush Pink wrapping previewed'
        },
        lavender: {
            bg: 'linear-gradient(135deg, #fbf7ff 0%, #f3ebff 100%)',
            border: '1px solid rgba(212, 187, 249, 0.4)',
            iconColor: '#d4bbf9',
            statusText: 'Lavender wrapping previewed'
        },
        cream: {
            bg: 'linear-gradient(135deg, #fcfaf7 0%, #fbf3e6 100%)',
            border: '1px solid rgba(230, 210, 180, 0.4)',
            iconColor: '#bfa88f',
            statusText: 'Textured Cream wrapping previewed'
        }
    };

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const colorName = dot.getAttribute('data-color');
            const style = colors[colorName];
            
            if (style && previewBox && previewIcon) {
                // Animate box change with GSAP
                gsap.to(previewBox, {
                    duration: 0.4,
                    background: style.bg,
                    border: style.border,
                    ease: 'power2.out'
                });
                
                gsap.to(previewIcon, {
                    duration: 0.4,
                    color: style.iconColor,
                    scale: 1.15,
                    yoyo: true,
                    repeat: 1,
                    ease: 'back.out(1.7)'
                });
                
                // Alert visual status text dynamically inside flower box helper
                const helperText = previewBox.querySelector('p');
                if (helperText) {
                    helperText.innerText = style.statusText;
                    helperText.style.color = style.iconColor;
                }
            }
        });
    });
}

// Spawning Floating Flower Particles
function initFloatingFlowers() {
    const container = document.getElementById('floating-flowers');
    if (!container) return;

    // Different SVG paths for premium handcrafted look
    const flowersSVG = [
        // simple 5-petal flower outline
        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 8c0-2.2-1.8-4-4-4S4 5.8 4 8s1.8 4 4 4m4-4c0-2.2 1.8-4 4-4s4 1.8 4 8-1.8 4-4 4m-4-8v8m-4-4h8" /></svg>`,
        // tulip-like outline
        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21a9 9 0 0 0 9-9c0-3.5-3.5-7-9-10-5.5 3-9 6.5-9 10a9 9 0 0 0 9 9Z" /><path d="M12 21V12" /></svg>`,
        // small rose petal outline
        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 14c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4Z" /></svg>`
    ];

    const colors = ['#ff8da1', '#d4bbf9', '#ffd3db', '#faf6f0'];

    // Spawn 15 flowers initially at random positions
    for (let i = 0; i < 15; i++) {
        createFlower(container, flowersSVG, colors);
    }
}

function createFlower(container, svgs, colors) {
    const flower = document.createElement('div');
    flower.className = 'floating-flower';
    
    // Pick random SVG & Color
    flower.innerHTML = svgs[Math.floor(Math.random() * svgs.length)];
    flower.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    // Random positioning & size
    const size = Math.random() * 20 + 15; // 15px to 35px
    flower.style.width = `${size}px`;
    flower.style.height = `${size}px`;
    
    // Add to container
    container.appendChild(flower);
    
    // Animate using GSAP
    resetFlowerPosition(flower);
}

function resetFlowerPosition(flower) {
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 50; // below screen
    const endX = startX + (Math.random() * 200 - 100); // drift left/right
    const endY = -100; // float above screen
    const duration = Math.random() * 25 + 15; // 15 to 40 seconds
    const delay = Math.random() * 5;
    const rotate = Math.random() * 360 + 360;

    gsap.set(flower, { x: startX, y: startY, opacity: 0, scale: Math.random() * 0.5 + 0.5 });
    
    // Floating Timeline
    gsap.to(flower, {
        x: endX,
        y: endY,
        rotation: rotate,
        opacity: Math.random() * 0.2 + 0.1, // cap visibility
        duration: duration,
        delay: delay,
        ease: 'none',
        onComplete: () => resetFlowerPosition(flower) // loop indefinitely
    });
}

// GSAP Animations
function initAnimations() {
    // Hero Entrance
    const heroTl = gsap.timeline();
    
    heroTl.from('.hero-content .hero-tag', {
        duration: 0.8,
        opacity: 0,
        y: 20,
        ease: 'power3.out'
    });
    
    heroTl.from('.hero-content h1', {
        duration: 1,
        opacity: 0,
        y: 30,
        ease: 'power4.out'
    }, '-=0.6');

    heroTl.from('.hero-content p', {
        duration: 0.8,
        opacity: 0,
        y: 20,
        ease: 'power3.out'
    }, '-=0.6');

    heroTl.from('.hero-content .hero-ctas', {
        duration: 0.8,
        opacity: 0,
        y: 20,
        ease: 'power3.out'
    }, '-=0.6');

    heroTl.from('.hero-img-container', {
        duration: 1.2,
        opacity: 0,
        scale: 0.9,
        ease: 'power4.out'
    }, '-=0.8');

    heroTl.from('.hero-badge', {
        duration: 0.8,
        opacity: 0,
        x: -30,
        ease: 'back.out(1.7)'
    }, '-=0.6');

    // ScrollReveal Animations for each section
    const revealElements = document.querySelectorAll('.gsap-reveal');
    
    revealElements.forEach(element => {
        // If element is a grid container, stagger its children
        if (element.classList.contains('why-grid') || 
            element.classList.contains('bestsellers-grid') || 
            element.classList.contains('gallery-grid') || 
            element.classList.contains('testimonials-grid') || 
            element.classList.contains('faq-list') ||
            element.classList.contains('insta-grid')) {
            
            const children = element.children;
            
            gsap.from(children, {
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out'
            });
            
        } else {
            // Standard single element reveal
            gsap.from(element, {
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
    });
}
