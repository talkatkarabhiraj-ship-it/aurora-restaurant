/* ==========================================================================
   AURORA FINE DINING - INTERACTIVE LOGIC & ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. HERO VIDEO PLAYBACK & SLIDESHOW SYSTEM
    // ==========================================================================
    const loader = document.getElementById('loader');
    const heroVideo = document.getElementById('hero-video');
    const loaderProgress = document.getElementById('loader-progress');
    const loaderText = document.getElementById('loader-text');

    // Simulate page assets and video loading progress
    let loadPercentage = 0;
    const progressInterval = setInterval(() => {
        loadPercentage += Math.floor(Math.random() * 15) + 5;
        if (loadPercentage >= 100) {
            loadPercentage = 100;
            clearInterval(progressInterval);
            hideLoader();
        }
        if (loaderProgress) loaderProgress.style.width = `${loadPercentage}%`;
        if (loaderText) loaderText.innerText = `Loading Experience ${loadPercentage}%`;
    }, 80);

    function hideLoader() {
        if (loader) {
            loader.classList.add('hidden');
        }
        // Force play video on user interactive state if needed
        if (heroVideo) {
            heroVideo.play().catch(() => {
                // Autoplay block handler
                console.log("Autoplay was prevented. Video will play upon interaction.");
            });
        }
    }

    // Hero Text Slideshow
    const title1 = document.getElementById('hero-title-1');
    const title2 = document.getElementById('hero-title-2');
    const scrollInd = document.querySelector('.scroll-indicator');
    let currentSlide = 1;

    function switchHeroSlides() {
        if (!title1 || !title2) return;
        if (currentSlide === 1) {
            title1.classList.remove('active');
            title2.classList.add('active');
            currentSlide = 2;
        } else {
            title2.classList.remove('active');
            title1.classList.add('active');
            currentSlide = 1;
        }
    }

    // Switch slides every 6 seconds
    const slideInterval = setInterval(switchHeroSlides, 6000);

    // Scroll Down Indicator fade-out
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            if (scrollInd) scrollInd.classList.add('fade-out');
        } else {
            if (scrollInd) scrollInd.classList.remove('fade-out');
        }
    });

    // ==========================================================================
    // 2. STICKY GLASSMORPHIC NAVBAR SCROLL EVENT
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 3. MOBILE HAMBURGER MENU DRAW
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link, .nav-cta-mobile');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinkItems.forEach(item => {
            item.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 4. INTERSECTION OBSERVER FOR SCROLL REVEALS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-up-delay, .reveal-left, .reveal-right');
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    observer.unobserve(entry.target); // Unobserve once played
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // ==========================================================================
    // 5. MENU PREVIEW TABS SYSTEM
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.menu-tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');
            
            // Remove active status from other buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Crossfade tab contents
            tabContents.forEach(content => {
                if (content.id === category) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });

    // ==========================================================================
    // 6. GALLERY LIGHTBOX MODAL SYSTEM
    // ==========================================================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentImgIndex = 0;
    const galleryImagesData = [];

    if (galleryItems.length > 0 && lightbox) {
        // Cache gallery attributes
        galleryItems.forEach((item, index) => {
            const img = item.querySelector('.gallery-img');
            const hoverText = item.querySelector('.gallery-hover span');
            const caption = hoverText ? hoverText.innerText : 'Aurora Plating';
            
            galleryImagesData.push({
                src: img.src,
                alt: img.alt,
                title: caption
            });
            
            item.addEventListener('click', () => {
                currentImgIndex = index;
                openLightbox(currentImgIndex);
            });
        });

        function openLightbox(index) {
            const data = galleryImagesData[index];
            if (lightboxImg) {
                lightboxImg.src = data.src;
                lightboxImg.alt = data.alt;
            }
            if (lightboxCaption) {
                lightboxCaption.innerText = data.title;
            }
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrapper')) {
                closeLightbox();
            }
        });

        const updateLightboxImage = (index) => {
            const data = galleryImagesData[index];
            if (lightboxImg) {
                lightboxImg.style.opacity = '0';
                setTimeout(() => {
                    lightboxImg.src = data.src;
                    lightboxImg.alt = data.alt;
                    if (lightboxCaption) {
                        lightboxCaption.innerText = data.title;
                    }
                    lightboxImg.style.opacity = '1';
                }, 200);
            }
        };

        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                currentImgIndex = (currentImgIndex - 1 + galleryImagesData.length) % galleryImagesData.length;
                updateLightboxImage(currentImgIndex);
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                currentImgIndex = (currentImgIndex + 1) % galleryImagesData.length;
                updateLightboxImage(currentImgIndex);
            });
        }

        // Key bindings
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
            if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
        });
    }

    // ==========================================================================
    // 7. RESERVATION FORM VALIDATION & CONFIRMATION OVERLAY
    // ==========================================================================
    const form = document.getElementById('booking-form');
    const successOverlay = document.getElementById('booking-success');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');

    if (form) {
        // Set min date of reservation to today's date
        const dateInput = document.getElementById('booking-date');
        if (dateInput) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            dateInput.min = `${yyyy}-${mm}-${dd}`;
        }

        // Email validation regex
        const isValidEmail = (email) => {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        };
        
        // Phone validation regex
        const isValidPhone = (phone) => {
            return /^\+?[\d\s\-()]{7,}$/.test(phone);
        };

        // Real-time clearance of error styling on input
        const formInputs = form.querySelectorAll('.form-input');
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                if (group) group.classList.remove('invalid');
            });
            input.addEventListener('change', () => {
                const group = input.closest('.form-group');
                if (group) group.classList.remove('invalid');
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            // Name validation
            const name = document.getElementById('booking-name');
            if (name && name.value.trim().length < 2) {
                name.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            // Phone validation
            const phone = document.getElementById('booking-phone');
            if (phone && !isValidPhone(phone.value.trim())) {
                phone.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            // Email validation
            const email = document.getElementById('booking-email');
            if (email && !isValidEmail(email.value.trim())) {
                email.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            // Guests validation
            const guests = document.getElementById('booking-guests');
            if (guests && !guests.value) {
                guests.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            // Date validation
            const date = document.getElementById('booking-date');
            if (date && !date.value) {
                date.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            // Time validation
            const time = document.getElementById('booking-time');
            if (time && !time.value) {
                time.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            if (isFormValid) {
                // Show loading spinner
                if (submitBtn) submitBtn.disabled = true;
                if (btnText) btnText.style.opacity = '0.5';
                if (btnSpinner) btnSpinner.classList.remove('hidden');

                // Simulate fine-dining reservation processing delay (1.8s)
                setTimeout(() => {
                    // Inject values into success summary
                    const summaryName = document.getElementById('summary-name');
                    const summaryGuests = document.getElementById('summary-guests');
                    const summaryDate = document.getElementById('summary-date');
                    const summaryTime = document.getElementById('summary-time');
                    
                    if (summaryName && name) summaryName.innerText = name.value.trim();
                    if (summaryGuests && guests) summaryGuests.innerText = guests.value;
                    
                    if (summaryDate && date) {
                        const dateObj = new Date(date.value);
                        const formattedDate = dateObj.toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        });
                        summaryDate.innerText = formattedDate;
                    }
                    
                    if (summaryTime && time) {
                        summaryTime.innerText = time.options[time.selectedIndex].text;
                    }

                    // Reset button states
                    if (submitBtn) submitBtn.disabled = false;
                    if (btnText) btnText.style.opacity = '1';
                    if (btnSpinner) btnSpinner.classList.add('hidden');

                    // Activate the gorgeous success overlay
                    if (successOverlay) successOverlay.classList.add('active');
                }, 1800);
            }
        });

        if (closeSuccessBtn && successOverlay) {
            closeSuccessBtn.addEventListener('click', () => {
                successOverlay.classList.remove('active');
                form.reset();
            });
        }
    }
});
