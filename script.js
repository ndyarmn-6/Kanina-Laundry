/**
 * Kanina Laundry - Core Landing Page Script
 * Author: UI/UX & Frontend Development Expert
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // --- Sticky Navbar Color Transition Trigger ---
    const mainNavbar = document.getElementById('mainNavbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            mainNavbar.classList.add('scrolled');
        } else {
            mainNavbar.classList.remove('scrolled');
        }
    });

    // --- Dynamic Active Navbar Link Handling on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    window.addEventListener('scroll', function() {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });

    // --- Smooth Anchor Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            
            if (targetElement) {
                // Collapse responsive navbar menu menu if open on mobile devices
                const navbarCollapse = document.getElementById('navbarNav');
                if(navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if(bsCollapse) bsCollapse.hide();
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Lightbox Gallery Modal Handler ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModalEl = document.getElementById('lightboxModal');
    
    if (galleryItems.length > 0 && lightboxModalEl) {
        const lightboxModal = new bootstrap.Modal(lightboxModalEl);
        const lightboxImg = document.getElementById('lightboxImage');

        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const imgSource = this.querySelector('img').getAttribute('src');
                const imgAlt = this.querySelector('img').getAttribute('alt');
                
                if (lightboxImg && imgSource) {
                    lightboxImg.setAttribute('src', imgSource);
                    lightboxImg.setAttribute('alt', imgAlt || 'Kanina Laundry Preview');
                    lightboxModal.show();
                }
            });
        });
    }

});
