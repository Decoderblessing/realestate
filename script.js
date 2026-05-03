// ============================
// PROPERTY DATA
// ============================

const properties = [
    {
        id: 1,
        title: "Luxury Apartment Complex",
        location: "Lekki",
        type: "apartment",
        price: 85000000,
        image: "https://images.unsplash.com/photo-1512917774080-9a485dc1a049?w=500&h=400&fit=crop",
        beds: 3,
        baths: 2,
        size: "250 sq.m"
    },
    {
        id: 2,
        title: "Investment Land Plot",
        location: "ajah",
        type: "land",
        price: 12500000,
        image: "https://images.unsplash.com/photo-1518780664697-55e149319993?w=500&h=400&fit=crop",
        beds: 0,
        baths: 0,
        size: "500 sq.m"
    },
    {
        id: 3,
        title: "Executive Duplex",
        location: "ikoyi",
        type: "duplex",
        price: 150000000,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop",
        beds: 4,
        baths: 3,
        size: "400 sq.m"
    },
    {
        id: 4,
        title: "Commercial Office Space",
        location: "lekki",
        type: "commercial",
        price: 45000000,
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=400&fit=crop",
        beds: 0,
        baths: 2,
        size: "300 sq.m"
    },
    {
        id: 5,
        title: "Prime Estate Land",
        location: "ibeju-lekki",
        type: "land",
        price: 28000000,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop",
        beds: 0,
        baths: 0,
        size: "1000 sq.m"
    },
    {
        id: 6,
        title: "Modern Residential Apartment",
        location: "ajah",
        type: "apartment",
        price: 65000000,
        image: "https://images.unsplash.com/photo-1499918694646-1f795587974d?w=500&h=400&fit=crop",
        beds: 2,
        baths: 2,
        size: "180 sq.m"
    },
    {
        id: 7,
        title: "Investment Plots Bundle",
        location: "abuja",
        type: "land",
        price: 35000000,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=400&fit=crop",
        beds: 0,
        baths: 0,
        size: "1500 sq.m"
    },
    {
        id: 8,
        title: "Luxury Villa",
        location: "ikoyi",
        type: "duplex",
        price: 200000000,
        image: "https://images.unsplash.com/photo-1491144128285-7d71bcdd2f5b?w=500&h=400&fit=crop",
        beds: 5,
        baths: 4,
        size: "600 sq.m"
    }
];

// ============================
// DOM ELEMENTS
// ============================

const propertiesGrid = document.getElementById('propertiesGrid');
const locationFilter = document.getElementById('locationFilter');
const typeFilter = document.getElementById('typeFilter');
const priceFilter = document.getElementById('priceFilter');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const sliderDots = document.getElementById('sliderDots');

// ============================
// INITIALIZATION
// ============================

document.addEventListener('DOMContentLoaded', () => {
    renderProperties(properties);
    initializeTestimonialSlider();
    setupEventListeners();
    initializeMap();
    setupStaggeredAnimations();
});

// ============================
// PROPERTY RENDERING
// ============================

function renderProperties(propertiesToRender) {
    propertiesGrid.innerHTML = '';

    propertiesToRender.forEach((property, index) => {
        const propertyCard = createPropertyCard(property, index);
        propertiesGrid.appendChild(propertyCard);
    });
}

function createPropertyCard(property, index) {
    const card = document.createElement('div');
    card.className = 'property-card fade-in-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const priceFormatted = formatPrice(property.price);
    const bedInfo = property.beds > 0 ? `${property.beds} Bed` : 'Land';
    const bathInfo = property.baths > 0 ? `${property.baths} Bath` : '';

    card.innerHTML = `
        <div class="property-image">
            <img src="${property.image}" alt="${property.title}" loading="lazy">
            <span class="property-badge">${property.type.toUpperCase()}</span>
        </div>
        <div class="property-content">
            <div class="property-price">₦${priceFormatted}</div>
            <h3 class="property-title">${property.title}</h3>
            <div class="property-location">
                📍 ${property.location.charAt(0).toUpperCase() + property.location.slice(1)}
            </div>
            <div class="property-details">
                ${property.beds > 0 ? `<span class="property-detail-item">🛏️ ${bedInfo}</span>` : ''}
                ${property.baths > 0 ? `<span class="property-detail-item">🚿 ${bathInfo}</span>` : ''}
                <span class="property-detail-item">📐 ${property.size}</span>
            </div>
            <div class="property-footer">
                <button class="property-footer button btn-view" onclick="viewPropertyDetails(${property.id})">View Details</button>
                <button class="property-footer button btn-whatsapp" onclick="openWhatsApp('I am interested in: ${property.title}')">WhatsApp</button>
            </div>
        </div>
    `;

    return card;
}

function formatPrice(price) {
    if (price >= 1000000) {
        return (price / 1000000).toFixed(0) + 'M';
    }
    return price.toLocaleString();
}

// ============================
// FILTERING SYSTEM
// ============================

function setupEventListeners() {
    locationFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);

    // Hamburger menu
    hamburger.addEventListener('click', toggleMobileMenu);

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

function applyFilters() {
    const location = locationFilter.value.toLowerCase();
    const type = typeFilter.value.toLowerCase();
    const priceRange = priceFilter.value;

    const filtered = properties.filter(property => {
        const locationMatch = !location || property.location === location;
        const typeMatch = !type || property.type === type;
        const priceMatch = !priceRange || checkPriceRange(property.price, priceRange);

        return locationMatch && typeMatch && priceMatch;
    });

    renderProperties(filtered);
}

function checkPriceRange(price, range) {
    const ranges = {
        '0-10': { min: 0, max: 10000000 },
        '10-25': { min: 10000000, max: 25000000 },
        '25-50': { min: 25000000, max: 50000000 },
        '50-100': { min: 50000000, max: 100000000 },
        '100+': { min: 100000000, max: Infinity }
    };

    const selectedRange = ranges[range];
    return price >= selectedRange.min && price <= selectedRange.max;
}

function resetFilters() {
    locationFilter.value = '';
    typeFilter.value = '';
    priceFilter.value = '';
    renderProperties(properties);
}

// ============================
// MOBILE MENU
// ============================

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// ============================
// TESTIMONIAL SLIDER
// ============================

let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;

function initializeTestimonialSlider() {
    // Create dots
    for (let i = 0; i < totalTestimonials; i++) {
        const dot = document.createElement('div');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToTestimonial(i);
        sliderDots.appendChild(dot);
    }

    // Auto-slide
    setInterval(autoSlideTestimonials, 5000);
}

function slideTestimonials(direction) {
    currentTestimonial += direction;

    if (currentTestimonial >= totalTestimonials) {
        currentTestimonial = 0;
    } else if (currentTestimonial < 0) {
        currentTestimonial = totalTestimonials - 1;
    }

    updateTestimonialSlider();
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonialSlider();
}

function autoSlideTestimonials() {
    slideTestimonials(1);
}

function updateTestimonialSlider() {
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialCards[currentTestimonial].classList.add('active');

    document.querySelectorAll('.slider-dot').forEach(dot => dot.classList.remove('active'));
    document.querySelectorAll('.slider-dot')[currentTestimonial].classList.add('active');
}

// ============================
// MORTGAGE CALCULATOR
// ============================

function calculateMortgage() {
    const propertyPrice = parseFloat(document.getElementById('propertyPrice').value);
    const downPaymentPercent = parseFloat(document.getElementById('downPayment').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);

    if (!propertyPrice || !interestRate || !loanTerm) {
        alert('Please fill in all fields');
        return;
    }

    const downPayment = propertyPrice * (downPaymentPercent / 100);
    const loanAmount = propertyPrice - downPayment;

    // Monthly interest rate
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    // Monthly payment formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
    let monthlyPayment = 0;
    if (monthlyRate !== 0) {
        monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
        monthlyPayment = loanAmount / numberOfPayments;
    }

    const totalPayable = monthlyPayment * numberOfPayments;

    // Display results
    document.getElementById('loanAmount').textContent = '₦' + loanAmount.toLocaleString('en-NG', { maximumFractionDigits: 0 });
    document.getElementById('downPaymentAmount').textContent = '₦' + downPayment.toLocaleString('en-NG', { maximumFractionDigits: 0 });
    document.getElementById('monthlyPayment').textContent = '₦' + monthlyPayment.toLocaleString('en-NG', { maximumFractionDigits: 0 });
    document.getElementById('totalPayable').textContent = '₦' + totalPayable.toLocaleString('en-NG', { maximumFractionDigits: 0 });
}

// ============================
// CONTACT FORM
// ============================

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Validation
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const interest = document.getElementById('interest').value;
    const message = document.getElementById('message').value.trim();

    let isValid = true;

    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
    });

    // Validate
    if (!fullName) {
        showError('nameError', 'Name is required');
        isValid = false;
    }

    if (!email || !isValidEmail(email)) {
        showError('emailError', 'Valid email is required');
        isValid = false;
    }

    if (!phone) {
        showError('phoneError', 'Phone number is required');
        isValid = false;
    }

    if (!isValid) return;

    // Prepare WhatsApp message
    const whatsappMessage = `Hi SOAAK 103 Homes,

Name: ${fullName}
Email: ${email}
Phone: ${phone}
Interest: ${interest}
Message: ${message}

Looking forward to hearing from you!`;

    // Redirect to WhatsApp
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/2347047085448?text=${encodedMessage}`, '_blank');

    // Reset form
    contactForm.reset();

    alert('Your message has been sent to our WhatsApp! We will respond within 2 hours.');
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================
// WHATSAPP INTEGRATION
// ============================

function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/2347047085448?text=${encodedMessage}`, '_blank');
}

// ============================
// PROPERTY DETAILS (Mock)
// ============================

function viewPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property) {
        openWhatsApp(`I would like more details about: ${property.title} in ${property.location}`);
    }
}

// ============================
// MAP INTEGRATION
// ============================

function initializeMap() {
    const mapContainer = document.getElementById('map');

    if (!mapContainer) return;

    // Simple map using Google Maps embed
    mapContainer.innerHTML = `
        <iframe 
            width="100%" 
            height="500" 
            style="border:0; border-radius: 15px;" 
            loading="lazy" 
            allowfullscreen="" 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.0700573849426!2d3.4364789!3d6.444203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b5b5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sHarmony%20Estate%2C%20Ajah%2C%20Lagos!5e0!3m2!1sen!2sng!4v1234567890">
        </iframe>
    `;
}

// ============================
// SCROLL TO FUNCTIONS
// ============================

function scrollToForm() {
    document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' });
}

// ============================
// STAGGERED ANIMATIONS
// ============================

function setupStaggeredAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right, .fade-in-card').forEach((element) => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ============================
// SMOOTH SCROLL
// ============================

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

// ============================
// LAZY LOADING IMAGES
// ============================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================
// PERFORMANCE: DEBOUNCE
// ============================

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Debounce filter changes for better performance
const debouncedApplyFilters = debounce(applyFilters, 300);

locationFilter.addEventListener('change', debouncedApplyFilters);
typeFilter.addEventListener('change', debouncedApplyFilters);
priceFilter.addEventListener('change', debouncedApplyFilters);