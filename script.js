/* ==========================================================================
   VEDA SPICES & TRADE - INTERACTIVE BEHAVIOR CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* --------------------------------------------------------------------------
       1. STICKY HEADER & SCROLL TRANSFORMATIONS
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const scrollThreshold = 50;

    const checkHeaderScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', checkHeaderScroll);
    checkHeaderScroll(); // Init on page load

    /* --------------------------------------------------------------------------
       2. MOBILE MENU NAVIGATION
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpen = navMenu.classList.contains('open');
        navMenu.classList.toggle('open');
        mobileToggle.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', !isOpen);
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* --------------------------------------------------------------------------
       3. ACTIVE SCROLLSPY (HIGHLIGHT ACTIVE NAV LINKS)
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    
    const scrollspyHandler = () => {
        const scrollPosition = window.scrollY + 200; // Offset for sticky header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}` || 
                       (sectionId === 'home' && link.getAttribute('href') === '#')) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollspyHandler);

    /* --------------------------------------------------------------------------
       4. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       -------------------------------------------------------------------------- */
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                animationObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => animationObserver.observe(el));

    /* --------------------------------------------------------------------------
       5. SPICE GRADING SPECIFICATIONS DATA
       -------------------------------------------------------------------------- */
    const spiceDatabase = {
        'turmeric': {
            name: 'Turmeric (Haldi)',
            scientific: 'Curcuma longa',
            description: 'Sourced from the premium farming belts of India. Our turmeric is highly valued for its high curcumin concentration, strong natural yellow pigmentation, and warm, woody aroma.',
            grades: 'Nizam Bold, Alleppey Finger, Erode, Ground Powder (Curcumin 2.5% - 5.5%)',
            moisture: '9.0% Maximum',
            admixture: '1.0% Maximum',
            oil: '3.0% to 4.5% Volatile Oil content',
            packing: '25 kg / 50 kg PP Bags or Double Jute Bags',
            load: '18 Metric Tons per 20ft FCL container',
            image: 'assets/images/turmeric.png'
        },
        'red-chilli': {
            name: 'Red Chilli (Mirch)',
            scientific: 'Capsicum annuum',
            description: 'Exported whole or ground. We offer stemless and with-stem chillies ranging from high heat levels (Teja S17) to mild vibrant coloring grades (Kashmiri Chilli).',
            grades: 'Sanam S4, Guntur S17, Byadgi, Kashmiri (Stem / Stemless / Crushed Flakes)',
            moisture: '11.0% Maximum',
            admixture: '1.0% Maximum',
            oil: 'ASTA Color Value 60 - 120 Capsaicin 0.2% - 0.75%',
            packing: '10 kg / 15 kg / 25 kg Gunny Bags or PP Bags',
            load: '14 Metric Tons per 40ft HC FCL container',
            image: 'assets/images/red_chilli.png'
        },
        'black-pepper': {
            name: 'Black Pepper (Kali Mirch)',
            scientific: 'Piper nigrum',
            description: 'Known as the King of Spices. Sourced from the Malabar coast, our pepper features bold sizes, wrinkled textures, and a strong, hot flavor profile.',
            grades: 'Tellicherry Garbled Extra Bold (TGEB), MG-1, Ground Powder (500g/l - 600g/l density)',
            moisture: '12.0% Maximum',
            admixture: '0.5% Maximum',
            oil: '2.0% to 3.5% Minimum Volatile Oil',
            packing: '25 kg / 50 kg Multi-wall Paper Bags or PP Bags',
            load: '15 Metric Tons per 20ft FCL container',
            image: 'assets/images/black_pepper.png'
        },
        'cumin': {
            name: 'Cumin Seeds (Jeera)',
            scientific: 'Cuminum cyminum',
            description: 'Highly aromatic seeds with robust quality grading. Cleaned via modern machinery to remove any dust or stalks, meeting Singapore and European purity benchmarks.',
            grades: 'Singapore Quality 99% Purity, Europe Quality 99.5% Purity, Fine Ground Cumin',
            moisture: '9.0% Maximum',
            admixture: '0.5% Maximum',
            oil: '2.2% to 3.0% Minimum Volatile Oil',
            packing: '25 kg PP Bags or Multi-wall Paper Bags',
            load: '13 Metric Tons per 20ft FCL container',
            image: 'assets/images/cumin.png'
        },
        'coriander': {
            name: 'Coriander Seeds (Dhania)',
            scientific: 'Coriandrum sativum',
            description: 'Aromatic split and whole coriander seeds. Cleaned and dried under controlled circumstances to retain the delicate citrusy volatile oils.',
            grades: 'Badami, Double Parrot, Split Coriander, Ground Coriander Powder',
            moisture: '9.0% Maximum',
            admixture: '1.5% Maximum',
            oil: '0.3% to 1.0% Minimum Volatile Oil',
            packing: '20 kg / 25 kg PP Bags or Jute Bags',
            load: '10 Tons in 20ft FCL / 20 Tons in 40ft FCL',
            image: 'assets/images/coriander.png'
        },
        'cardamom': {
            name: 'Green Cardamom (Elaichi)',
            scientific: 'Elettaria cardamomum',
            description: 'Premium Queen of Spices. Handpicked pods sorted based on size and deep green coloration. Free from thrips and split pods.',
            grades: 'AGEB (Extra Bold 8mm+), AGB (Bold 7-8mm), AGS (Medium 6-7mm)',
            moisture: '12.0% Maximum',
            admixture: '0.5% Maximum',
            oil: '4.0% to 6.0% Minimum Volatile Oil',
            packing: '10 kg Poly-lined Corrugated Carton Boxes',
            load: '11 Metric Tons per 20ft FCL container',
            image: 'assets/images/cardamom.png'
        },
        'cloves': {
            name: 'Cloves (Laung)',
            scientific: 'Syzygium aromaticum',
            description: 'Rich reddish-brown cloves sorted for flower head completeness. Free from woody stalks, offering high eugenol values for essential oil distilleries and flavorings.',
            grades: 'Lal Pari (Hand-Selected Premium), Grade 1 Standard CG3',
            moisture: '12.0% Maximum',
            admixture: '1.0% Maximum',
            oil: '15.0% to 18.0% Minimum (High Eugenol)',
            packing: '10 kg / 25 kg Carton Boxes or PP Bags',
            load: '12 Metric Tons per 20ft FCL container',
            image: 'assets/images/cloves.png'
        },
        'cinnamon': {
            name: 'Ceylon Cinnamon (Dalchini)',
            scientific: 'Cinnamomum verum',
            description: 'Authentic Ceylon cinnamon quills. Extremely low coumarin content, sweet woody flavor, and fragile, layered quills rolled carefully by local craftsmen.',
            grades: 'Alba, Continental (C5 Special, C5, C4), Mexican (M5, M4)',
            moisture: '14.0% Maximum',
            admixture: '0.5% Maximum',
            oil: '1.5% to 2.5% Minimum Volatile Oil',
            packing: '25 kg Bundle Packs or Custom Brand Cartons',
            load: '9 Metric Tons per 20ft FCL container',
            image: 'assets/images/cinnamon.png'
        }
    };

    /* --------------------------------------------------------------------------
       6. INTERACTIVE SPECIFICATIONS MODAL
       -------------------------------------------------------------------------- */
    const modal = document.getElementById('spec-modal');
    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalClose = modal.querySelector('.modal-close');
    
    // Elements to populate in the modal
    const modalImg = document.getElementById('modal-spice-img');
    const modalName = document.getElementById('modal-spice-name');
    const modalSci = document.getElementById('modal-spice-sci');
    const modalDesc = document.getElementById('modal-spice-desc');
    const specGrades = document.getElementById('spec-grades');
    const specMoisture = document.getElementById('spec-moisture');
    const specAdmixture = document.getElementById('spec-admixture');
    const specOil = document.getElementById('spec-oil');
    const specPacking = document.getElementById('spec-packing');
    const specLoad = document.getElementById('spec-load');
    const modalInquireBtn = document.getElementById('modal-inquire-btn');
    
    let activeSpiceKey = '';

    const openModal = (spiceKey) => {
        const data = spiceDatabase[spiceKey];
        if (!data) return;
        
        activeSpiceKey = spiceKey;
        
        // Populate modal data
        modalImg.src = data.image;
        modalImg.alt = data.name;
        modalName.textContent = data.name;
        modalSci.textContent = data.scientific;
        modalDesc.textContent = data.description;
        specGrades.textContent = data.grades;
        specMoisture.textContent = data.moisture;
        specAdmixture.textContent = data.admixture;
        specOil.textContent = data.oil;
        specPacking.textContent = data.packing;
        specLoad.textContent = data.load;
        
        // Show modal with accessibility
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock background scroll
        modalClose.focus();
    };

    const closeModal = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scroll
    };

    // Attach listeners to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const spiceKey = card.getAttribute('data-spice');
            openModal(spiceKey);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // Close on Escape keypress
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // In-modal CTA redirecting to form
    modalInquireBtn.addEventListener('click', () => {
        closeModal();
        
        // Select product in dropdown
        const productSelect = document.getElementById('form-product');
        const dbData = spiceDatabase[activeSpiceKey];
        
        if (productSelect && dbData) {
            // Find option matching the spice name
            for (let i = 0; i < productSelect.options.length; i++) {
                if (productSelect.options[i].value.toLowerCase().includes(activeSpiceKey.replace('-', ' '))) {
                    productSelect.selectedIndex = i;
                    break;
                }
            }
        }
        
        // Scroll to form with slight delay to look natural
        setTimeout(() => {
            document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
            document.getElementById('form-name').focus();
        }, 300);
    });

    /* --------------------------------------------------------------------------
       7. PROFESSIONAL INQUIRY FORM VALIDATION & REDIRECTS
       -------------------------------------------------------------------------- */
    const inquiryForm = document.getElementById('spice-inquiry-form');
    const successBanner = document.getElementById('success-banner');
    const errorBanner = document.getElementById('error-banner');
    const submitBtn = document.getElementById('submit-inquiry-btn');
    const whatsappDirectBtn = document.getElementById('whatsapp-direct-btn');

    // Helper: validate fields
    const validateField = (inputEl) => {
        const group = inputEl.closest('.form-group');
        let isValid = true;

        if (inputEl.hasAttribute('required')) {
            if (inputEl.tagName === 'SELECT') {
                isValid = inputEl.value !== '';
            } else if (inputEl.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(inputEl.value.trim());
            } else if (inputEl.type === 'number') {
                isValid = inputEl.value !== '' && parseFloat(inputEl.value) >= parseFloat(inputEl.min || 1);
            } else {
                isValid = inputEl.value.trim() !== '';
            }
        }

        if (isValid) {
            group.classList.remove('invalid');
        } else {
            group.classList.add('invalid');
        }
        return isValid;
    };

    // Live validation checks
    inquiryForm.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('change', () => validateField(input));
    });

    // Submit handler
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        inquiryForm.querySelectorAll('input, select, textarea').forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            errorBanner.style.display = 'flex';
            successBanner.style.display = 'none';
            errorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            return;
        }

        // Form is valid: simulate server sending
        submitBtn.classList.add('loading');
        submitBtn.setAttribute('disabled', 'true');
        errorBanner.style.display = 'none';
        successBanner.style.display = 'none';

        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.removeAttribute('disabled');
            successBanner.style.display = 'flex';
            inquiryForm.reset(); // Reset form fields
            successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1800);
    });

    /* --------------------------------------------------------------------------
       8. DYNAMIC WHATSAPP LINK COMPILER
       -------------------------------------------------------------------------- */
    // Helper to generate text from inputs
    const getWhatsAppMessageText = () => {
        const name = document.getElementById('form-name').value.trim();
        const company = document.getElementById('form-company').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const country = document.getElementById('form-country').value.trim();
        const product = document.getElementById('form-product').value;
        const qty = document.getElementById('form-quantity').value;
        const msg = document.getElementById('form-message').value.trim();

        let baseMsg = "Hello Veda Spices & Trade, I would like to submit an import inquiry.";
        
        if (name) baseMsg += `\n\n*Name:* ${name}`;
        if (company) baseMsg += `\n*Company:* ${company}`;
        if (email) baseMsg += `\n*Email:* ${email}`;
        if (country) baseMsg += `\n*Country:* ${country}`;
        if (product) baseMsg += `\n*Spice Required:* ${product}`;
        if (qty) baseMsg += `\n*Quantity:* ${qty} Tons`;
        if (msg) baseMsg += `\n\n*Additional Details:* ${msg}`;

        return encodeURIComponent(baseMsg);
    };

    // Update WhatsApp link when user clicks it
    whatsappDirectBtn.addEventListener('click', (e) => {
        const phone = "919876543210"; // Corporate phone number
        const messageText = getWhatsAppMessageText();
        whatsappDirectBtn.href = `https://wa.me/${phone}?text=${messageText}`;
    });

});
