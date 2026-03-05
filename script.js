document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Header ---
    const stickyHeader = document.getElementById('sticky-header');
    const mainHeader = document.getElementById('main-header');
    const heroSection = document.getElementById('hero');

    window.addEventListener('scroll', () => {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        if (window.scrollY > 50) { // Show sticky header sooner for better UX
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
    });

    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Button Click Handlers ---
    const contactButtons = document.querySelectorAll('.btn-primary:not(.btn-large), .btn-navy');
    const quoteButtons = document.querySelectorAll('.btn-large.btn-primary, .btn-navy');
    const specsButtons = document.querySelectorAll('.btn-outline.btn-large');

    contactButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Thank you for your interest! Our team will contact you shortly.');
            // Alternatively, scroll to a contact section if it existed
        });
    });

    quoteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const email = 'sales@mangalamhdpe.com';
            const subject = 'Custom Quote Request';
            window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
        });
    });

    specsButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const specsSection = document.getElementById('technical-specs');
            if (specsSection) {
                window.scrollTo({
                    top: specsSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Image Carousel ---
    const images = [
        'images/pipe1.png',
        'images/pipe2.png',
        'images/pipe3.png'
    ];

    let currentIndex = 0;
    const mainImg = document.getElementById('main-carousel-image');
    const thumbContainer = document.getElementById('carousel-thumbnails');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const nextBtn = document.querySelector('.carousel-nav.next');

    function updateCarousel(index) {
        currentIndex = index;
        mainImg.src = images[currentIndex];

        // Update thumbnails
        const thumbnails = document.querySelectorAll('.thumbnail');
        thumbnails.forEach((thumb, i) => {
            if (i === currentIndex) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });

        // Update zoom result background
        resetZoom();
    }

    // Initialize thumbnails
    images.forEach((src, index) => {
        const thumb = document.createElement('div');
        thumb.className = `thumbnail ${index === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${src}" alt="Thumb ${index + 1}">`;
        thumb.addEventListener('click', () => updateCarousel(index));
        thumbContainer.appendChild(thumb);
    });

    updateCarousel(0);

    prevBtn.addEventListener('click', () => {
        let index = currentIndex - 1;
        if (index < 0) index = images.length - 1;
        updateCarousel(index);
    });

    nextBtn.addEventListener('click', () => {
        let index = currentIndex + 1;
        if (index >= images.length) index = 0;
        updateCarousel(index);
    });

    // --- Image Zoom Effect ---
    const zoomContainer = document.getElementById('zoom-container');
    const zoomLens = document.getElementById('zoom-lens');
    const zoomResult = document.getElementById('zoom-result');

    function resetZoom() {
        zoomResult.style.backgroundImage = `url('${images[currentIndex]}')`;
    }

    zoomContainer.addEventListener('mousemove', (e) => {
        zoomLens.style.visibility = 'visible';
        zoomResult.style.visibility = 'visible';

        const rect = zoomContainer.getBoundingClientRect();
        let x = e.pageX - rect.left - window.scrollX;
        let y = e.pageY - rect.top - window.scrollY;

        // Constraint lens within image
        const lensWidth = zoomLens.offsetWidth;
        const lensHeight = zoomLens.offsetHeight;

        if (x < lensWidth / 2) x = lensWidth / 2;
        if (x > rect.width - lensWidth / 2) x = rect.width - lensWidth / 2;
        if (y < lensHeight / 2) y = lensHeight / 2;
        if (y > rect.height - lensHeight / 2) y = rect.height - lensHeight / 2;

        zoomLens.style.left = (x - lensWidth / 2) + 'px';
        zoomLens.style.top = (y - lensHeight / 2) + 'px';

        // Calculate zoom ratio
        const cx = zoomResult.offsetWidth / zoomLens.offsetWidth;
        const cy = zoomResult.offsetHeight / zoomLens.offsetHeight;

        zoomResult.style.backgroundSize = (rect.width * cx) + 'px ' + (rect.height * cy) + 'px';
        zoomResult.style.backgroundPosition = `-${(x - lensWidth / 2) * cx}px -${(y - lensHeight / 2) * cy}px`;
    });

    zoomContainer.addEventListener('mouseleave', () => {
        zoomLens.style.visibility = 'hidden';
        zoomResult.style.visibility = 'hidden';
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle current if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
