// script.js - Updated with centralized data management

// Paste your config here
const firebaseConfig = {
    apiKey: "AIzaSyDByMZdU3qfyLIS8ZY_osxqTMrpfe2rdtk",
    authDomain: "eliteviewelectronic.firebaseapp.com",
    projectId: "eliteviewelectronic",
    storageBucket: "eliteviewelectronic.firebasestorage.app",
    messagingSenderId: "591910207867",
    appId: "1:591910207867:web:07d5abb13dc98e3c71bdde"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// === NEW DATA FUNCTIONS (using compat syntax) ===
async function getSiteData() {
    const docRef = db.collection("site").doc("data");
    const docSnap = await docRef.get();

    if (docSnap.exists) {
        return docSnap.data();
    } else {
        const initialData = createInitialData();
        await docRef.set(initialData);
        return initialData;
    }
}

async function saveSiteData(data) {
    const docRef = db.collection("site").doc("data");
    await docRef.set(data);
}

// Helper: Create initial data (remove hard-coded content)
function createInitialData() {
    return {
        heroSlides: [],
        products: [],
        news: [],
        team: [],
        media: [],
        reviews: [],
        about: {
            overview: "",
            mission: "",
            vision: "",
            contact: {
                address: "",
                phone: "",
                email: "",
                hours: ""
            }
        }
    };
}

// Centralized data using localStorage
// function getSiteData() {
//     // 🚑 TEMPORARY: Auto-recover from corrupted JSON
//     const raw = localStorage.getItem('eliteview_siteData');
//     if (raw) {
//         try {
//             return JSON.parse(raw);
//         } catch (e) {
//             console.warn('Corrupted data detected. Resetting to default...');
//             localStorage.removeItem('eliteview_siteData');
//             // Force reload to start fresh
//             location.reload();
//             return null; // will be replaced by default below
//         }
//     }

//     // Return initial data structure with sample data
//     return {
//         heroSlides: [
//             {
//                 id: 1,
//                 image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//                 title: "Advanced Security Solutions",
//                 subtitle: "Protect what matters most with our cutting-edge surveillance technology"
//             },
//             {
//                 id: 2,
//                 image: "https://images.unsplash.com/photo-1581093458799-ef0e5c86665f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//                 title: "Smart Home Security",
//                 subtitle: "Integrate IoT devices for comprehensive home protection"
//             },
//             {
//                 id: 3,
//                 image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//                 title: "Commercial Security Solutions",
//                 subtitle: "Enterprise-grade security systems for businesses of all sizes"
//             }
//         ],
//         products: [
//             {
//                 id: 1,
//                 name: "4K Security Camera",
//                 description: "Ultra HD surveillance camera with night vision",
//                 price: 199.99,
//                 category: "camera",
//                 status: "active",
//                 image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
//                 rating: 2.2,
//                 specs: ["Resolution: 4K UHD", "Night Vision: Yes", "Field of View: 120°"]
//             },
//             {
//                 id: 2,
//                 name: "Smart Doorbell Camera",
//                 description: "WiFi enabled doorbell with two-way audio",
//                 price: 149.99,
//                 category: "camera",
//                 status: "active",
//                 image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
//                 rating: 4.2,
//                 specs: ["Resolution: 1080p", "Two-way Audio: Yes", "Motion Detection: Yes"]
//             }
//         ],
//         news: [
//             {
//                 id: 1,
//                 title: "New Product Launch: AI Security Camera",
//                 type: "success-stories",
//                 date: "2024-03-15",
//                 excerpt: "Introducing our latest AI-powered security camera with facial recognition",
//                 content: "We're excited to announce our new AI-powered security camera...",
//                 image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//             },
//             {
//                 id: 2,
//                 title: "Security Workshop Announcement",
//                 type: "events",
//                 date: "2024-04-10",
//                 excerpt: "Join our free security workshop for home and business owners",
//                 content: "Learn about the latest security technologies and best practices...",
//                 image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//             }
//         ],
//         team: [
//             {
//                 id: 1,
//                 name: "John Smith",
//                 position: "CEO & Founder",
//                 bio: "With over 20 years of experience in security technology...",
//                 image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//             },
//             {
//                 id: 2,
//                 name: "Sarah Johnson",
//                 position: "CTO",
//                 bio: "Sarah leads our R&D team, driving innovation in AI-powered security systems...",
//                 image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//             }
//         ],
//         media: [],
//         employee: [],
//         reviews: [],
//         about: {
//             overview: "Plandhua Electronics Trading has officially evolved into Eliteview Electronics Solution Inc...",
//             overviewImage: "images/EES-officebuilding.jpg",
//             mission: "To provide innovative, reliable, and affordable security solutions...",
//             missionImage: "images/mission.jpg",
//             vision: "To be the global leader in integrated security solutions...",
//             visionImage: "images/vision.png",
//             contact: {
//                 address: "Blk 3 Lot 5 Ground Floor Titan Building Salawag, The Promenade South Dasmariñas Cavite",
//                 phone: "09658016047 - Globe Telecom / TM\n09108762854 - Smart / Talk 'N Text\n09757061088 - Globe Telecom / TM",
//                 email: "eliteviewelectronics@gmail.com",
//                 hours: "Monday-Sunday: 9AM - 5PM"
//             }
//         }
//     };
// }

// function saveSiteData(newData) {
//     try {
//         // Deep clone to avoid mutating original
//         const cleanData = JSON.parse(JSON.stringify(newData, (key, value) => {
//             // Convert any value to string and normalize newlines
//             if (typeof value === 'string') {
//                 // Replace actual newlines with \n (escaped)
//                 // And ensure no unescaped quotes break parsing
//                 return value.replace(/\n/g, '\\n').replace(/\r/g, '');
//             }
//             return value;
//         }));

//         localStorage.setItem('eliteview_siteData', JSON.stringify(cleanData));
//     } catch (e) {
//         console.error('Failed to save data:', e);
//         alert('Could not save data. Your browser may be in private mode or data is too large.');
//     }
// }

function renderStars(rating) {
    let fullStars = Math.floor(rating); // ✅ Use 'let'
    const hasHalf = rating % 1 >= 0.5;
    let stars = '';

    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star">★</span>';
    }

    // Half star (optional)
    if (hasHalf && fullStars < 5) {
        stars += '<span class="star half">★</span>';
        fullStars++; // ✅ Now allowed
    }

    // Empty stars
    for (let i = fullStars; i < 5; i++) {
        stars += '<span class="star empty">★</span>';
    }

    return `<div class="rating">${stars}</div>`;
}

// DOM Elements
const backToTopBtn = document.getElementById('backToTop');
const mobileToggle = document.querySelector('.mobile-toggle');
const navbar = document.querySelector('.navbar ul');
const inquiryForm = document.getElementById('inquiryForm');
const contentModal = document.getElementById('contentModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close');

let keySequence = '';
const DAHUA_SEQUENCE = 'DAHUA';

// Initialize carousel
function initCarousel() {
    const slides = window.carouselSlides || [];
    if (slides.length === 0) return;

    // Reset state
    let currentSlide = window.currentSlide || 0;
    const slideCount = slides.length;

    // Set first slide active (only if not already set)
    if (!slides[0].classList.contains('active')) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[0].classList.add('active');
        dots[0]?.classList.add('active');
        window.currentSlide = 0;
    }

    // Auto slide every 5 seconds
    if (window.carouselAutoInterval) clearInterval(window.carouselAutoInterval);
    window.carouselAutoInterval = setInterval(() => {
        const nextIndex = (window.currentSlide + 1) % slideCount;
        goToSlide(nextIndex);
    }, 5000);

    // Attach event listeners
    if (window.prevBtn) window.prevBtn.onclick = prevSlide;
    if (window.nextBtn) window.nextBtn.onclick = nextSlide;

    window.dots?.forEach(dot => {
        dot.onclick = (e) => {
            const idx = parseInt(e.target.dataset.slide);
            goToSlide(idx);
        };
    });
}

// Go to specific slide
function goToSlide(slideIndex) {
    const slides = window.carouselSlides || [];
    const dots = window.dots || [];
    if (slides.length === 0) return;

    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    slides[slideIndex]?.classList.add('active');
    dots[slideIndex]?.classList.add('active');

    window.currentSlide = slideIndex;
}

// Next slide
function nextSlide() {
    const count = (window.carouselSlides || []).length;
    if (count === 0) return;
    const next = (window.currentSlide + 1) % count;
    goToSlide(next);
}

// Previous slide
function prevSlide() {
    const count = (window.carouselSlides || []).length;
    if (count === 0) return;
    const prev = (window.currentSlide - 1 + count) % count;
    goToSlide(prev);
}

// Dot click handler
function dotClick(e) {
    if (carouselSlides.length === 0) return;

    const slideIndex = parseInt(e.target.getAttribute('data-slide'));
    goToSlide(slideIndex);
}

// Back to top button functionality
function handleScroll() {
    if (backToTopBtn && window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else if (backToTopBtn) {
        backToTopBtn.classList.remove('show');
    }
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    navbar.classList.toggle('active');

    // Toggle icon
    const icon = mobileToggle.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// Admin login functionality
async function handleAdminLogin() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginMessage = document.getElementById('loginMessage');

    // Safety check
    if (!usernameInput || !passwordInput || !loginMessage) {
        console.warn('Admin login form not found');
        return;
    }

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Helper: safely play sound if element exists
    function playSound(id) {
        const sound = document.getElementById(id);
        if (sound) {
            sound.play().catch(e => console.warn('Audio play failed:', e));
        }
    }

    // Check for admin login (full access)
    if (username === 'dahua' && password === 'dahua123') {
        loginMessage.textContent = 'Admin login successful!';
        loginMessage.className = 'success';
        playSound('successSound');

        // Store admin session
        localStorage.setItem('eliteview_admin', JSON.stringify({
            username: username,
            role: 'admin',
            timestamp: new Date().getTime()
        }));

        // Redirect after success
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1000);
    } else {
        // Check for employee login (restricted access)
        const data = await getSiteData();
        const employees = data.employees || [];
        const employee = employees.find(e =>
            e.username === username &&
            e.password === password &&
            e.status !== 'terminated'
        );

        if (employee) {
            loginMessage.textContent = 'Employee login successful!';
            loginMessage.className = 'success';
            playSound('successSound');

            // Store employee session
            localStorage.setItem('eliteview_admin', JSON.stringify({
                username: username,
                role: 'employee',
                name: employee.name,
                employeeId: employee.id,
                timestamp: new Date().getTime()
            }));

            // Redirect after success
            setTimeout(() => {
                window.location.href = 'admin-dashboard.html';
            }, 1000);
        } else {
            loginMessage.textContent = 'Invalid credentials. Please try again.';
            loginMessage.className = 'error';
            playSound('errorSound');

            // Clear inputs
            usernameInput.value = '';
            passwordInput.value = '';
        }
    }
}

function checkAuth() {
    const authData = JSON.parse(localStorage.getItem('eliteview_admin'));

    // If no auth data, redirect to home
    if (!authData) {
        if (window.location.pathname.includes('admin-') ||
            window.location.pathname.includes('manage-')) {
            window.location.href = 'index.html';
        }
        return null;
    }

    // Check if session is expired (24 hours)
    const sessionAge = new Date().getTime() - authData.timestamp;
    const maxSessionAge = 24 * 60 * 60 * 1000; // 24 hours

    if (sessionAge > maxSessionAge) {
        localStorage.removeItem('eliteview_admin');
        if (window.location.pathname.includes('admin-') ||
            window.location.pathname.includes('manage-')) {
            window.location.href = 'index.html';
        }
        return null;
    }

    return authData;
}

// Apply restrictions based on role
function applyRoleRestrictions() {
    const authData = checkAuth();
    if (!authData) return;

    if (authData.role === 'employee') {
        // Hide by ID (reliable)
        const employeesCard = document.getElementById('employeesCard');
        if (employeesCard) employeesCard.style.display = 'none';

        // Update welcome message
        const welcomeMsg = document.querySelector('.dashboard-header p');
        if (welcomeMsg) {
            welcomeMsg.textContent = `Welcome back, ${authData.name || authData.username}! (Employee Access)`;
        }

        // Block direct access
        if (window.location.pathname.includes('manage-employees.html')) {
            alert('Access denied.');
            window.location.href = 'admin-dashboard.html';
        }
    } else if (authData.role === 'admin') {
        const welcomeMsg = document.querySelector('.dashboard-header p');
        if (welcomeMsg) welcomeMsg.textContent = 'Welcome back, Admin! (Full Access)';
    }
}

// Key sequence detection for admin login
function handleKeyDown(e) {
    // Ignore non-printable or special keys
    if (!e.key || e.key.length !== 1 || !/^[a-zA-Z]$/.test(e.key)) {
        return;
    }

    // Ignore if not typing "DAHUA"
    keySequence += e.key.toUpperCase();
    if (keySequence.length > DAHUA_SEQUENCE.length) {
        keySequence = keySequence.slice(-DAHUA_SEQUENCE.length);
    }
    if (keySequence === DAHUA_SEQUENCE) {
        keySequence = '';
        // Create login modal if missing (dynamic)
        let loginModal = document.getElementById('adminLogin');
        if (!loginModal) {
            createAdminLoginModal(); // ← you already have this function
            loginModal = document.getElementById('adminLogin');
        }
        if (loginModal) {
            loginModal.classList.remove('hidden');
        }
    }
}

function createAdminLoginModal() {
    const modal = document.createElement('div');
    modal.id = 'adminLogin';
    modal.className = 'admin-login hidden';
    modal.innerHTML = `
    <div class="login-form">
      <h2>Admin Login</h2>
      <div class="input-group">
        <label for="username">Username</label>
        <input type="text" id="username" placeholder="Enter username">
      </div>
      <div class="input-group">
        <label for="password">Password</label>
        <input type="password" id="password" placeholder="Enter password">
      </div>
      <button id="loginBtn">Login</button>
      <p id="loginMessage"></p>
    </div>
  `;
    document.body.appendChild(modal);

    // Attach event listeners to newly created elements
    const loginBtn = modal.querySelector('#loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', handleAdminLogin);
    }

    const passwordInput = modal.querySelector('#password');
    if (passwordInput) {
        passwordInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleAdminLogin();
            }
        });
    }

    // Close when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.classList.add('hidden');
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
            document.getElementById('loginMessage').textContent = '';
        }
    });
}

// Close modal when clicking outside
function closeAdminLogin(e) {
    const adminLogin = document.getElementById('adminLogin');
    if (!adminLogin || e.target !== adminLogin) return;

    adminLogin.classList.add('hidden');

    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginMessage = document.getElementById('loginMessage');

    if (usernameInput) usernameInput.value = '';
    if (passwordInput) passwordInput.value = '';
    if (loginMessage) loginMessage.textContent = '';
}

// Handle inquiry form submission
function handleInquirySubmit(e) {
    e.preventDefault();
    const email = document.getElementById('senderEmail').value;
    const message = document.getElementById('inquiryContent').value;

    // In a real application, this would send to a server
    alert(`Thank you for your inquiry! We'll contact you at ${email} shortly.`);
    inquiryForm.reset();
}

// Open content modal
async function openContentModal(contentType, id) {
    let contentHTML = '';
    const data = await getSiteData();

    if (contentType === 'product') {
        const product = data.products.find(p => p.id == id);
        if (product) {
            contentHTML = `
                <div class="modal-product">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-details">
                        <h2>${product.name}</h2>
                        <p>${product.description}</p>
                        <h3>Specifications:</h3>
                        <ul>
                            ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
                        </ul>
                        <button class="btn-primary" style="margin-top: 15px;" onclick="openReviewModal(${product.id})">
                            Leave a Review
                        </button>
                    </div>
                </div>
                <div style="margin-top: 20px; border-top: 1px solid #eee; padding-top: 20px;">
                <h3>Reviews</h3>
                <div style="margin: 10px 0;">
                <label>Filter by stars:</label>
                <select id="reviewStarFilter" onchange="filterProductReviews(${product.id})">
                    <option value="all">All Ratings</option>
                    <option value="5">5 ⭐⭐⭐⭐⭐</option>
                    <option value="4">4 ⭐⭐⭐⭐</option>
                    <option value="3">3 ⭐⭐⭐</option>
                    <option value="2">2 ⭐⭐</option>
                    <option value="1">1 ⭐</option>
                </select>
                </div>
                <div id="productReviewsList" style="margin-top: 15px;"></div>
                
            </div>
            `;
        }
    } else if (contentType === 'news') {
        const news = data.news.find(n => n.id == id);
        if (news) {
            contentHTML = `
                <div class="modal-news">
                    <h2>${news.title}</h2>
                    <div class="news-date">${new Date(news.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                    <div class="news-content">
                        ${news.content.split('\n\n').map(paragraph => `<p>${paragraph}</p>`).join('')}
                    </div>
                </div>
            `;
        }
    } else if (contentType === 'news') {
        const news = data.news.find(n => n.id == id);
        if (news) {
            let imageHTML = '';
            if (news.image) {
                imageHTML = `<img src="${news.image}" alt="${news.title}" style="max-width:100%; height:auto; margin: 15px 0;">`;
            }
            contentHTML = `
            <div class="modal-news">
                ${imageHTML}
                <h2>${news.title}</h2>
                <div class="news-date">${new Date(news.date).toLocaleDateString()}</div>
                <div class="news-content">
                ${news.content.split('\n').map(p => `<p>${p}</p>`).join('')}
                </div>
            </div>
            `;
        }
    }

    if (contentHTML) {
        modalContent.innerHTML = contentHTML;
        contentModal.classList.remove('hidden');
        if (contentType === 'product') {
            const product = data.products.find(p => p.id == id);
            if (product) {
                loadProductReviews(product.id);
            }
        }
    }
}

// Close content modal
function closeContentModal() {
    if (contentModal) {
        contentModal.classList.add('hidden');
    }
}

// Universal modal opener for admin pages
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    }
}

// Universal modal closer
function closeModalHandler(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Close modal when clicking outside
function closeAnyModal(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.add('hidden');
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Add this near the top of DOMContentLoaded
    document.body.classList.add('loaded');
    initCarousel();

    // Back to top
    window.addEventListener('scroll', handleScroll);
    if (backToTopBtn) {
        window.addEventListener('scroll', handleScroll);
        backToTopBtn.addEventListener('click', scrollToTop);
    }

    // Disable logo link on all admin-related pages
    const logoLink = document.querySelector('.logo-link');

    if (document.body.classList.contains('admin-page') && logoLink) {
        logoLink.addEventListener('click', e => e.preventDefault());
    }

    // Mobile menu
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking a link
    if (navbar) {
        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', () => {
                if (navbar.classList.contains('active')) {
                    navbar.classList.remove('active');
                    const icon = document.querySelector('.mobile-toggle i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    }

    // Admin login
    const loginBtn = document.getElementById('loginBtn');
    const adminLogin = document.getElementById('adminLogin');
    if (loginBtn && adminLogin) {
        loginBtn.addEventListener('click', handleAdminLogin);
        adminLogin.addEventListener('click', closeAdminLogin);
    }

    // Key sequence detection
    document.addEventListener('keydown', handleKeyDown);

    // Inquiry form
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', handleInquirySubmit);
    }

    // Read more buttons
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('read-more-btn')) {
            const parent = e.target.closest('.product-card, .news-card');
            if (!parent) return;
            const id = parent.dataset.productId || parent.dataset.newsId;
            const type = parent.classList.contains('product-card') ? 'product' : 'news';
            openContentModal(type, id);
        }
    });

    // Universal modal handlers
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function () {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.add('hidden');
            }
        });
    });

    window.addEventListener('click', closeAnyModal);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Expose for admin-script.js
window.getSiteData = getSiteData;
window.saveSiteData = saveSiteData;

// Make sure modals work everywhere
window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    } else {
        console.warn(`Modal "${modalId}" not found.`);
    }
};

window.closeModalHandler = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
};

// Add this function
function toggleLike(productId) {
    const liked = JSON.parse(localStorage.getItem('likedProducts') || '[]');
    const index = liked.indexOf(productId);
    if (index > -1) {
        liked.splice(index, 1);
    } else {
        liked.push(productId);
    }
    localStorage.setItem('likedProducts', JSON.stringify(liked));
    updateLikeUI(productId);
}

function updateLikeUI(productId) {
    const liked = JSON.parse(localStorage.getItem('likedProducts') || '[]');
    const btn = document.querySelector(`.product-card[data-product-id="${productId}"] .like-btn`);
    const countEl = document.querySelector(`.product-card[data-product-id="${productId}"] .like-count`);

    if (btn) {
        btn.innerHTML = liked.includes(productId) ? '❤️ Liked' : '🤍 Like';
    }
    if (countEl) {
        // Note: This is per-device count. For global count, you'd need server storage.
        countEl.textContent = liked.includes(productId) ? ' (You liked)' : '';
    }
}

// Add this function
async function submitReview() {
    const productId = window.currentReviewProductId;
    const name = document.getElementById('reviewName')?.value.trim();
    const email = document.getElementById('reviewEmail')?.value.trim();
    const comment = document.getElementById('reviewComment')?.value.trim();
    const rating = window.currentReviewRating || 0;

    if (!name || !email || !comment || !rating) {
        alert('All fields are required.');
        return;
    }

    const data = await getSiteData();
    const newReview = {
        id: Date.now(),
        productId,
        name,
        email,
        rating,
        comment,
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
    };

    data.reviews = [...(data.reviews || []), newReview];
    await saveSiteData(data);

    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px; text-align: center;">
            <h2>Thank You!</h2>
            <p>Your review has been submitted and is pending approval.</p>
            <button class="btn-save" onclick="this.closest('.modal').remove()">Close</button>
        </div>
        `;
    }
}

// Add this function
function openReviewModal(productId) {
    window.currentReviewProductId = productId;
    window.currentReviewRating = 0;

    const modal = document.createElement('div');
    modal.id = 'reviewModal';
    modal.className = 'modal';
    modal.innerHTML = `
    <div class="modal-content" style="max-width: 500px;">
      <span class="close">&times;</span>
      <h2>Leave a Review</h2>
      <div class="form-group">
        <label>Name *</label>
        <input type="text" id="reviewName" required>
      </div>
      <div class="form-group">
        <label>Email *</label>
        <input type="email" id="reviewEmail" required>
      </div>
      <div class="form-group">
        <label>Rating *</label>
        <div id="reviewStars" style="font-size: 28px; cursor: pointer; color: #ddd;">☆☆☆☆☆</div>
      </div>
      <div class="form-group">
        <label>Comment *</label>
        <textarea id="reviewComment" rows="4" required></textarea>
      </div>
      <button class="btn-save" onclick="submitReview()">Submit Review</button>
    </div>
  `;
    document.body.appendChild(modal);
    modal.classList.remove('hidden');

    // Make stars interactive
    const stars = modal.querySelector('#reviewStars');
    stars.addEventListener('click', (e) => {
        const rect = stars.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const rating = Math.min(5, Math.ceil((clickX / rect.width) * 5));
        window.currentReviewRating = rating;
        stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
        stars.style.color = '#ffc107';
    });

    // Close
    modal.querySelector('.close').onclick = () => modal.remove();
    window.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

async function loadProductReviews(productId) {
    const data = await getSiteData();
    const approvedReviews = (data.reviews || [])
        .filter(r => r.productId == productId && r.status === 'approved')
        .slice(0, 2); // Show only 2

    const container = document.getElementById('productReviewsList');
    if (!container) return;

    container.innerHTML = approvedReviews.length
        ? approvedReviews.map(r => `
        <div style="border-bottom: 1px solid #eee; padding: 10px 0;">
          <div><strong>${r.name}</strong> • ${renderStars(r.rating)}</div>
          <p>${r.comment}</p>
          <small>${r.date}</small>
        </div>
      `).join('')
        : '<p>No reviews yet.</p>';
}

async function filterProductReviews(productId) {
    const filter = document.getElementById('reviewStarFilter').value;
    const data = await getSiteData();
    let reviews = (data.reviews || [])
        .filter(r => r.productId == productId && r.status === 'approved');

    if (filter !== 'all') {
        reviews = reviews.filter(r => r.rating == parseInt(filter));
    }

    const container = document.getElementById('productReviewsList');
    container.innerHTML = reviews.slice(0, 2).map(r => `
    <div style="border-bottom: 1px solid #eee; padding: 10px 0;">
      <div><strong>${r.name}</strong> • ${renderStars(r.rating)}</div>
      <p>${r.comment}</p>
      <small>${r.date}</small>
    </div>
  `).join('') || '<p>No reviews match this filter.</p>';
}