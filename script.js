// Utility Functions
const formatIndianCurrency = (amount) => {
    const numStr = amount.toString();
    const lastThree = numStr.substring(numStr.length - 3);
    const otherNumbers = numStr.substring(0, numStr.length - 3);
    const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + (otherNumbers ? ',' : '') + lastThree;
    return '₹' + formatted;
};

const calculateSavings = (mrp, price) => {
    const savings = mrp - price;
    const percentage = Math.round((savings / mrp) * 100);
    return { savings, percentage };
};

// Sort by Priority (HIGH priority first)
const sortByPriority = (devices) => {
    return devices.sort((a, b) => {
        if (a.priority === 'high' && b.priority !== 'high') return -1;
        if (a.priority !== 'high' && b.priority === 'high') return 1;
        return 0;
    });
};

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });
});

// Carousel Functionality
let currentSlide = 0;
let carouselInterval;

const initCarousel = () => {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    
    if (!collateralImages || collateralImages.length === 0) return;
    
    // Create slides
    collateralImages.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.innerHTML = `<img src="${image}" alt="Slide ${index + 1}">`;
        track.appendChild(slide);
        
        // Create dots
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    startCarousel();
};

const goToSlide = (index) => {
    const track = document.getElementById('carouselTrack');
    const dots = document.querySelectorAll('.carousel-dot');
    
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
};

const nextSlide = () => {
    currentSlide = (currentSlide + 1) % collateralImages.length;
    goToSlide(currentSlide);
};

const prevSlide = () => {
    currentSlide = (currentSlide - 1 + collateralImages.length) % collateralImages.length;
    goToSlide(currentSlide);
};

const startCarousel = () => {
    carouselInterval = setInterval(nextSlide, 4000);
};

const stopCarousel = () => {
    clearInterval(carouselInterval);
};

document.getElementById('carouselNext').addEventListener('click', () => {
    stopCarousel();
    nextSlide();
    startCarousel();
});

document.getElementById('carouselPrev').addEventListener('click', () => {
    stopCarousel();
    prevSlide();
    startCarousel();
});

// Universal Search
const searchInput = document.getElementById('universalSearch');
const searchResults = document.getElementById('searchResults');

let searchTimeout;
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length < 2) {
        searchResults.classList.remove('active');
        return;
    }
    
    searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 300);
});

const performSearch = (query) => {
    const allDevices = [...brandNewDevices, ...refurbishedDevices];
    const results = allDevices.filter(device => 
        device.name.toLowerCase().includes(query) ||
        device.brand.toLowerCase().includes(query) ||
        device.specs.toLowerCase().includes(query)
    ).slice(0, 8);
    
    displaySearchResults(results);
};

const displaySearchResults = (results) => {
    if (results.length === 0) {
        searchResults.innerHTML = '<div style="padding: 16px; text-align: center; color: #666;">No results found</div>';
        searchResults.classList.add('active');
        return;
    }
    
    searchResults.innerHTML = results.map(device => `
        <div class="search-result-item" onclick="openProductModal('${device.id}', '${device.category}')">
            <img src="${device.image}" alt="${device.name}" class="search-result-img">
            <div class="search-result-info">
                <div class="search-result-name">${device.name}</div>
                <div class="search-result-details">${device.brand} • ${device.specs}</div>
            </div>
            <div class="search-result-price">${formatIndianCurrency(device.ecsPrice)}</div>
        </div>
    `).join('');
    
    searchResults.classList.add('active');
};

// Close search results when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
        searchResults.classList.remove('active');
    }
});

// Category Tabs (Only Brand New and Refurbished)
const tabs = document.querySelectorAll('.tab');
const sections = {
    'brand-new': document.getElementById('brand-new'),
    'refurbished': document.getElementById('refurbished')
};

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const category = tab.dataset.category;
        
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show corresponding section
        Object.keys(sections).forEach(key => {
            sections[key].classList.add('hidden');
        });
        
        if (sections[category]) {
            sections[category].classList.remove('hidden');
        }
    });
});

// Brand Filters - Brand New
const brandFilters = document.querySelectorAll('[data-brand]');
let activeBrand = 'all';

brandFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        brandFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        activeBrand = filter.dataset.brand;
        renderBrandNewProducts();
    });
});

// Price Filter
let minPrice = null;
let maxPrice = null;

document.getElementById('applyPriceFilter').addEventListener('click', () => {
    minPrice = parseInt(document.getElementById('minPrice').value) || null;
    maxPrice = parseInt(document.getElementById('maxPrice').value) || null;
    renderBrandNewProducts();
});

document.getElementById('clearPriceFilter').addEventListener('click', () => {
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    minPrice = null;
    maxPrice = null;
    renderBrandNewProducts();
});

// Get Badge Class
const getBadgeClass = (badge) => {
    if (!badge) return '';
    const badgeLower = badge.toLowerCase().replace(/\s+/g, '-');
    return badgeLower;
};

// Render Brand New Products
const renderBrandNewProducts = () => {
    const grid = document.getElementById('brandNewGrid');
    let filteredDevices = [...brandNewDevices];
    
    // Filter by brand
    if (activeBrand !== 'all') {
        filteredDevices = filteredDevices.filter(d => d.brand.toLowerCase() === activeBrand);
    }
    
    // Filter by price
    if (minPrice !== null || maxPrice !== null) {
        filteredDevices = filteredDevices.filter(d => {
            if (minPrice !== null && d.ecsPrice < minPrice) return false;
            if (maxPrice !== null && d.ecsPrice > maxPrice) return false;
            return true;
        });
    }
    
    // Sort by priority
    filteredDevices = sortByPriority(filteredDevices);
    
    if (filteredDevices.length === 0) {
        grid.innerHTML = '<div class="no-results">No products found matching your filters</div>';
        return;
    }
    
    grid.innerHTML = filteredDevices.map(device => {
        const savings = calculateSavings(device.mrp, device.ecsPrice);
        return `
            <div class="product-card" onclick="openProductModal('${device.id}', 'brandNew')">
                <div class="product-img-wrapper">
                    <img src="${device.image}" alt="${device.name}" class="product-img">
                    ${device.badge ? `<span class="product-badge ${getBadgeClass(device.badge)}">${device.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <div class="product-brand">${device.brand}</div>
                    <h3 class="product-name">${device.name}</h3>
                    <p class="product-specs">${device.specs}</p>
                    <div class="product-pricing">
                        <div class="product-mrp">MRP: ${formatIndianCurrency(device.mrp)}</div>
                        <div class="product-price">${formatIndianCurrency(device.ecsPrice)}</div>
                        <span class="product-ecs-label">ECS SPECIAL</span>
                        <div class="product-savings">Save ${formatIndianCurrency(savings.savings)} (${savings.percentage}% OFF)</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
};

// Refurbished Filters
const conditionFilters = document.querySelectorAll('[data-condition]');
const brandFiltersRefurbished = document.querySelectorAll('[data-brand-rf]');
let activeCondition = 'all';
let activeBrandRefurbished = 'all';

conditionFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        conditionFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        activeCondition = filter.dataset.condition;
        renderRefurbishedProducts();
    });
});

brandFiltersRefurbished.forEach(filter => {
    filter.addEventListener('click', () => {
        brandFiltersRefurbished.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        activeBrandRefurbished = filter.dataset.brandRf;
        renderRefurbishedProducts();
    });
});

// Render Refurbished Products
const renderRefurbishedProducts = () => {
    const grid = document.getElementById('refurbishedGrid');
    let filteredDevices = [...refurbishedDevices];
    
    // Filter by condition
    if (activeCondition !== 'all') {
        filteredDevices = filteredDevices.filter(d => d.condition.toLowerCase() === activeCondition);
    }
    
    // Filter by brand
    if (activeBrandRefurbished !== 'all') {
        filteredDevices = filteredDevices.filter(d => d.brand.toLowerCase() === activeBrandRefurbished);
    }
    
    // Sort by priority
    filteredDevices = sortByPriority(filteredDevices);
    
    if (filteredDevices.length === 0) {
        grid.innerHTML = '<div class="no-results">No products found matching your filters</div>';
        return;
    }
    
    grid.innerHTML = filteredDevices.map(device => {
        const savings = calculateSavings(device.mrp, device.ecsPrice);
        return `
            <div class="product-card" onclick="openProductModal('${device.id}', 'refurbished')">
                <div class="product-img-wrapper">
                    <img src="${device.image}" alt="${device.name}" class="product-img">
                    <span class="product-condition-badge">${device.condition}</span>
                    ${device.badge ? `<span class="product-badge ${getBadgeClass(device.badge)}">${device.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <div class="product-brand">${device.brand}</div>
                    <h3 class="product-name">${device.name}</h3>
                    <p class="product-specs">${device.specs}</p>
                    <div class="product-pricing">
                        <div class="product-mrp">Original: ${formatIndianCurrency(device.mrp)}</div>
                        <div class="product-price">${formatIndianCurrency(device.ecsPrice)}</div>
                        <span class="product-ecs-label">ECS SPECIAL</span>
                        <div class="product-savings">Save ${formatIndianCurrency(savings.savings)} (${savings.percentage}% OFF)</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
};

// Repair Filters
const repairBrandFilters = document.querySelectorAll('[data-repair-brand]');
let activeRepairBrand = 'all';

repairBrandFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        repairBrandFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        activeRepairBrand = filter.dataset.repairBrand;
        renderRepairServices();
    });
});

// Render Repair Services
const renderRepairServices = () => {
    const grid = document.getElementById('repairServicesGrid');
    let filteredServices = [...repairServices];
    
    // Filter by brand
    if (activeRepairBrand !== 'all') {
        filteredServices = filteredServices.filter(s => 
            s.brands.includes(activeRepairBrand) || activeRepairBrand === 'others' && s.brands.includes('others')
        );
    }
    
    // Sort by priority
    filteredServices = sortByPriority(filteredServices);
    
    if (filteredServices.length === 0) {
        grid.innerHTML = '<div class="no-results">No repair services found</div>';
        return;
    }
    
    grid.innerHTML = filteredServices.map(service => `
        <div class="repair-card">
            ${service.badge ? `<span class="repair-badge">${service.badge}</span>` : ''}
            <div class="repair-icon">
                ${service.icon}
            </div>
            <h3 class="repair-title">${service.title}</h3>
            <p class="repair-time">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                ${service.time}
            </p>
            <div class="repair-price">${formatIndianCurrency(service.startingPrice)}+</div>
        </div>
    `).join('');
};

// Product Modal
const openProductModal = (id, category) => {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    const deviceList = category === 'brandNew' ? brandNewDevices : refurbishedDevices;
    const device = deviceList.find(d => d.id === id);
    
    if (!device) return;
    
    const savings = calculateSavings(device.mrp, device.ecsPrice);
    
    modalBody.innerHTML = `
        <div class="modal-product-grid">
            <div class="modal-img-wrapper">
                <img src="${device.image}" alt="${device.name}" class="modal-product-img">
            </div>
            <div class="modal-info">
                <div class="product-brand">${device.brand}</div>
                <h2>${device.name}</h2>
                <p class="product-specs">${device.specs}</p>
                
                ${device.detailedSpecs ? `
                    <ul class="modal-specs-list">
                        ${device.detailedSpecs.map(spec => `
                            <li><strong>${spec.label}:</strong> <span>${spec.value}</span></li>
                        `).join('')}
                    </ul>
                ` : ''}
                
                ${category === 'refurbished' ? `
                    <div style="margin: 20px 0; padding: 16px; background-color: #f0f8f4; border-radius: 6px;">
                        <strong>Condition:</strong> ${device.condition}<br>
                        ${device.conditionDetails ? `<small style="color: #666;">${device.conditionDetails}</small>` : ''}
                    </div>
                ` : ''}
                
                <div class="modal-pricing">
                    <div class="product-mrp">MRP: ${formatIndianCurrency(device.mrp)}</div>
                    <div class="product-price">${formatIndianCurrency(device.ecsPrice)}</div>
                    <span class="product-ecs-label">ELECTRON CELL SPECIAL</span>
                    <div class="product-savings">You Save: ${formatIndianCurrency(savings.savings)} (${savings.percentage}% OFF)</div>
                </div>
                
                <a href="tel:+918879706046" class="modal-contact-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    Call to Order
                </a>
                <a href="https://wa.me/918879706046?text=Hi, I'm interested in ${encodeURIComponent(device.name)}" 
                   class="modal-contact-btn" style="background-color: #25D366;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                    WhatsApp
                </a>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

const closeProductModal = () => {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

document.getElementById('modalClose').addEventListener('click', closeProductModal);
document.getElementById('modalOverlay').addEventListener('click', closeProductModal);

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    renderBrandNewProducts();
    renderRefurbishedProducts();
    renderRepairServices();
    
    // Register Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed:', err));
    }
});
