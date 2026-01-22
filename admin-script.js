// admin-script.js

// Close modal when clicking outside
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.add('hidden');
    }
});

// Close modal with close button
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('close')) {
        e.target.closest('.modal').classList.add('hidden');
    }
});

// Ensure functions are available
if (typeof getSiteData === 'undefined') {
    console.error('getSiteData function not found. Make sure script.js is loaded first.');
}

// DOM Elements for Products Management
let productsTableBody, productModal, productForm, modalTitle, specsContainer, addSpecBtn;
let searchInput, categoryFilter, statusFilter;
let currentProductId = null;

// DOM Elements for News Management  
let newsTableBody, newsModal, newsForm;
let newsSearchInput, newsTypeFilter;
let currentNewsId = null;

// DOM Elements for Team Management
let teamGrid, teamModal, teamForm;
let teamSearchInput;
let currentMemberId = null;

// DOM Elements for Media Management
let mediaGrid, mediaModal, mediaForm;
let mediaSearchInput, mediaTypeFilter;
let currentMediaId = null;

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('admin-page')) {
        if (document.getElementById('productsTableBody')) {
            initProductsPage();
        } else if (document.getElementById('newsTableBody')) {
            initNewsPage();
        } else if (document.getElementById('teamGrid')) {
            initTeamPage();
        } else if (document.getElementById('mediaGrid')) {
            initMediaPage();
        } else if (document.getElementById('heroSlidesGrid')) {
            initHeroPage();
        } else if (document.getElementById('employeesTableBody')) {
            initEmployeesPage();
        }
    }
});

// Dashboard Initialization
function initDashboard() {
    // Toggle preview site
    const previewToggle = document.getElementById('previewToggle');
    const previewContainer = document.getElementById('previewContainer');

    if (previewToggle && previewContainer) {
        previewToggle.addEventListener('change', function () {
            if (this.checked) {
                previewContainer.classList.add('active');
            } else {
                previewContainer.classList.remove('active');
            }
        });
    }

    // Logout function
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'index.html';
            }
        });
    }
}

// Products Page Initialization
function initProductsPage() {
    // Get DOM elements
    productsTableBody = document.getElementById('productsTableBody');
    productModal = document.getElementById('productModal');
    productForm = document.getElementById('productForm');
    modalTitle = document.getElementById('modalTitle');
    specsContainer = document.getElementById('specsContainer');
    addSpecBtn = document.getElementById('addSpecBtn');
    searchInput = document.getElementById('searchInput');
    categoryFilter = document.getElementById('categoryFilter');
    statusFilter = document.getElementById('statusFilter');

    if (!productsTableBody) return;

    renderProducts();

    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            currentProductId = null;
            if (modalTitle) modalTitle.textContent = 'Add New Product';
            if (productForm) productForm.reset();
            if (specsContainer) specsContainer.innerHTML = '';
            window.openModal('productModal');
        });
    }

    // Event listeners
    if (addSpecBtn) {
        addSpecBtn.addEventListener('click', () => addSpecField());
    }
    if (productForm) {
        productForm.addEventListener('submit', saveProduct);
    }

    // Filter events
    if (searchInput) searchInput.addEventListener('input', renderProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', renderProducts);
    if (statusFilter) statusFilter.addEventListener('change', renderProducts);

    setupMediaPickers();
}

// News Page Initialization  
function initNewsPage() {
    // Get DOM elements
    newsTableBody = document.getElementById('newsTableBody');
    newsModal = document.getElementById('newsModal');
    newsForm = document.getElementById('newsForm');
    newsSearchInput = document.getElementById('searchInput');
    newsTypeFilter = document.getElementById('typeFilter');

    if (!newsTableBody) return;

    renderNews();

    const addNewsBtn = document.getElementById('addNewsBtn');
    if (addNewsBtn) {
        addNewsBtn.addEventListener('click', () => {
            currentNewsId = null;
            if (modalTitle) modalTitle.textContent = 'Add New Article';
            if (newsForm) newsForm.reset();
            window.openModal('newsModal');
        });
    }

    // Event listeners
    if (newsForm) {
        newsForm.addEventListener('submit', saveNews);
    }

    // Filter events
    if (newsSearchInput) newsSearchInput.addEventListener('input', renderNews);
    if (newsTypeFilter) newsTypeFilter.addEventListener('change', renderNews);

    setupMediaPickers();
}

// Team Page Initialization
function initTeamPage() {
    // Get DOM elements
    teamGrid = document.getElementById('teamGrid');
    teamModal = document.getElementById('teamModal');
    teamForm = document.getElementById('teamForm');
    teamSearchInput = document.getElementById('searchInput');

    if (!teamGrid) return;

    renderTeam();

    const addMemberBtn = document.getElementById('addMemberBtn');
    if (addMemberBtn) {
        addMemberBtn.addEventListener('click', () => {
            currentMemberId = null;
            if (modalTitle) modalTitle.textContent = 'Add New Team Member';
            if (teamForm) teamForm.reset();
            window.openModal('teamModal');
        });
    }

    // Event listeners
    if (teamForm) {
        teamForm.addEventListener('submit', saveTeamMember);
    }

    // Filter events
    if (teamSearchInput) teamSearchInput.addEventListener('input', renderTeam);

    setupMediaPickers();
}

// Media Page Initialization
function initMediaPage() {
    // Get DOM elements
    mediaGrid = document.getElementById('mediaGrid');
    mediaModal = document.getElementById('mediaModal');
    mediaForm = document.getElementById('mediaForm');
    mediaSearchInput = document.getElementById('searchInput');
    mediaTypeFilter = document.getElementById('typeFilter');

    if (!mediaGrid) return;

    renderMedia();

    // Add button handler
    const addMediaBtn = document.getElementById('addMediaBtn');
    if (addMediaBtn) {
        addMediaBtn.addEventListener('click', () => {
            currentMediaId = null;
            if (document.getElementById('modalTitle')) {
                document.getElementById('modalTitle').textContent = 'Add New Media';
            }
            if (mediaForm) mediaForm.reset();
            if (document.getElementById('previewContainer')) {
                document.getElementById('previewContainer').innerHTML = '<p>Preview will appear here</p>';
            }
            window.openModal('mediaModal');
        });
    }

    // Event listeners
    if (mediaForm) {
        mediaForm.addEventListener('submit', saveMediaItem);
    }

    const mediaUrlInput = document.getElementById('mediaUrl');
    if (mediaUrlInput) {
        mediaUrlInput.addEventListener('input', updatePreview);
    }

    const mediaTypeSelect = document.getElementById('mediaType');
    if (mediaTypeSelect) {
        mediaTypeSelect.addEventListener('change', updatePreview);
    }

    // Filter events
    if (mediaSearchInput) mediaSearchInput.addEventListener('input', renderMedia);
    if (mediaTypeFilter) mediaTypeFilter.addEventListener('change', renderMedia);
}

// PRODUCTS FUNCTIONS
async function renderProducts() {
    const data = await getSiteData();
    const products = data.products;

    if (!productsTableBody) return;

    // Get filter values
    const searchTerm = searchInput?.value.toLowerCase() || '';
    const categoryValue = categoryFilter?.value || '';
    const statusValue = statusFilter?.value || '';

    // Filter products
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryValue || product.category === categoryValue;
        const matchesStatus = !statusValue || product.status === statusValue;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    // Clear table
    productsTableBody.innerHTML = '';

    // Add products to table
    filteredProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${product.image || 'https://via.placeholder.com/80x60'}" alt="${product.name}" class="product-image"></td>
            <td>${product.name}</td>
            <td>${product.category.toUpperCase()}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td><span class="status-${product.status}">${product.status === 'active' ? 'In Stock' : 'Out of Stock'}</span></td>
            <td class="actions">
                <button class="btn-edit" data-id="${product.id}" data-modal="productModal">Edit</button>
                <button class="btn-delete" data-id="${product.id}">Delete</button>
            </td>
        `;
        productsTableBody.appendChild(row);
    });

    // Add event listeners to buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => editProduct(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteProduct(parseInt(btn.dataset.id)));
    });
}

function addSpecField(label = '', value = '') {
    if (!specsContainer) return;
    const specItem = document.createElement('div');
    specItem.className = 'spec-item';
    specItem.innerHTML = `
    <input type="text" placeholder="Label" value="${label}" style="flex:1; margin-right:10px;">
    <input type="text" placeholder="Value" value="${value}" style="flex:2;">
    <button type="button" class="btn-delete-spec">✕</button>
  `;
    specsContainer.appendChild(specItem);
    specItem.querySelector('.btn-delete-spec').addEventListener('click', () => specItem.remove());
}

async function editProduct(productId) {
    const data = await getSiteData();
    const product = data.products.find(p => p.id === productId);
    if (!product || !productModal) return;

    currentProductId = productId;
    if (modalTitle) modalTitle.textContent = 'Edit Product';

    // Fill form with product data
    if (document.getElementById('productName')) document.getElementById('productName').value = product.name;
    if (document.getElementById('productCategory')) document.getElementById('productCategory').value = product.category;
    if (document.getElementById('productDescription')) document.getElementById('productDescription').value = product.description;
    if (document.getElementById('productPrice')) document.getElementById('productPrice').value = product.price;
    if (document.getElementById('productStatus')) document.getElementById('productStatus').value = product.status;
    if (document.getElementById('productImage')) document.getElementById('productImage').value = product.image || '';

    // Clear and add spec fields
    if (specsContainer) {
        specsContainer.innerHTML = '';
        // In editProduct()
        product.specs.forEach(spec => {
            const colonIndex = spec.indexOf(': ');
            if (colonIndex === -1) {
                addSpecField(spec, '');
            } else {
                const label = spec.substring(0, colonIndex);
                const value = spec.substring(colonIndex + 2);
                addSpecField(label, value);
            }
        });
    }

    // Open modal
    window.openModal('productModal');
}

async function saveProduct(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('productName')?.value;
    const category = document.getElementById('productCategory')?.value;
    const description = document.getElementById('productDescription')?.value;
    const price = parseFloat(document.getElementById('productPrice')?.value);
    const status = document.getElementById('productStatus')?.value;
    const image = document.getElementById('productImage')?.value;

    // Get specs
    const specs = specsContainer
        ? Array.from(specsContainer.querySelectorAll('.spec-item')).map(item => {
            const inputs = item.querySelectorAll('input');
            return `${inputs[0].value.trim()}: ${inputs[1].value.trim()}`;
        }).filter(spec => spec !== ': ')
        : [];

    if (!name || !category || !description || isNaN(price) || !status) {
        alert('Please fill in all required fields');
        return;
    }

    const data = await getSiteData();
    let products = [...data.products];

    if (currentProductId) {
        // Update existing product
        const productIndex = products.findIndex(p => p.id === currentProductId);
        if (productIndex !== -1) {
            products[productIndex] = {
                id: currentProductId,
                name,
                category,
                description,
                price,
                status,
                image,
                specs
            };
        }
    } else {
        // Add new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({
            id: newId,
            name,
            category,
            description,
            price,
            status,
            image,
            specs
        });
    }

    // Save updated data
    await saveSiteData({ ...data, products });

    // Close modal and refresh table
    closeModalHandler('productModal');
    renderProducts();
    alert(currentProductId ? 'Product updated successfully!' : 'Product added successfully!');
}

async function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        const data = await getSiteData();
        const products = data.products.filter(p => p.id !== productId);
        await saveSiteData({ ...data, products });
        renderProducts();
        alert('Product deleted successfully!');
    }
}

// NEWS FUNCTIONS
async function renderNews() {
    const data = await getSiteData();
    const newsItems = data.news;

    if (!newsTableBody) return;

    // Get filter values
    const searchTerm = newsSearchInput?.value.toLowerCase() || '';
    const typeValue = newsTypeFilter?.value || '';

    // Filter news items
    const filteredNews = newsItems.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm) ||
            item.excerpt.toLowerCase().includes(searchTerm) ||
            item.content.toLowerCase().includes(searchTerm);
        const matchesType = !typeValue || item.type === typeValue;

        return matchesSearch && matchesType;
    });

    // Clear table
    newsTableBody.innerHTML = '';

    // Add news items to table
    filteredNews.forEach(item => {
        const date = new Date(item.date);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        const typeLabel = item.type.split('-').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${formattedDate}</td>
            <td>${item.title}</td>
            <td>${typeLabel}</td>
            <td>${item.excerpt}</td>
            <td class="actions">
                <button class="btn-edit" data-id="${item.id}" data-modal="newsModal">Edit</button>
                <button class="btn-delete" data-id="${item.id}">Delete</button>
            </td>
        `;
        newsTableBody.appendChild(row);
    });

    // Add event listeners to buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => editNews(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteNews(parseInt(btn.dataset.id)));
    });
}

async function editNews(newsId) {
    const data = await getSiteData();
    const item = data.news.find(n => n.id === newsId);
    if (!item || !newsModal) return;

    currentNewsId = newsId;
    if (modalTitle) modalTitle.textContent = 'Edit Article';

    // Fill form with news data
    if (document.getElementById('newsTitle')) document.getElementById('newsTitle').value = item.title;
    if (document.getElementById('newsType')) document.getElementById('newsType').value = item.type;
    if (document.getElementById('newsDate')) document.getElementById('newsDate').value = item.date;
    if (document.getElementById('newsExcerpt')) document.getElementById('newsExcerpt').value = item.excerpt;
    if (document.getElementById('newsContent')) document.getElementById('newsContent').value = item.content;

    // Open modal
    window.openModal('newsModal');
}

async function saveNews(e) {
    e.preventDefault();

    // Get form values
    const title = document.getElementById('newsTitle')?.value;
    const type = document.getElementById('newsType')?.value;
    const date = document.getElementById('newsDate')?.value;
    const excerpt = document.getElementById('newsExcerpt')?.value;
    const content = document.getElementById('newsContent')?.value;

    if (!title || !type || !date || !excerpt || !content) {
        alert('Please fill in all required fields');
        return;
    }

    const data = await getSiteData();
    let newsItems = [...data.news];

    if (currentNewsId) {
        // Update existing news item
        const newsIndex = newsItems.findIndex(n => n.id === currentNewsId);
        if (newsIndex !== -1) {
            newsItems[newsIndex] = {
                id: currentNewsId,
                title,
                type,
                date,
                excerpt,
                content
            };
        }
    } else {
        // Add new news item
        const newId = newsItems.length > 0 ? Math.max(...newsItems.map(n => n.id)) + 1 : 1;
        newsItems.push({
            id: newId,
            title,
            type,
            date,
            excerpt,
            content
        });
    }

    // Save updated data
    await saveSiteData({ ...data, news: newsItems });

    // Close modal and refresh table
    closeModalHandler('newsModal');
    renderNews();
    alert(currentNewsId ? 'Article updated successfully!' : 'Article added successfully!');
}

async function deleteNews(newsId) {
    if (confirm('Are you sure you want to delete this article?')) {
        const data = await getSiteData();
        const newsItems = data.news.filter(n => n.id !== newsId);
        await saveSiteData({ ...data, news: newsItems });
        renderNews();
        alert('Article deleted successfully!');
    }
}

// TEAM FUNCTIONS
async function renderTeam() {
    const data = await getSiteData();
    const teamMembers = data.team;

    if (!teamGrid) return;

    // Get search term
    const searchTerm = teamSearchInput?.value.toLowerCase() || '';

    // Filter team members
    const filteredMembers = teamMembers.filter(member => {
        return member.name.toLowerCase().includes(searchTerm) ||
            member.position.toLowerCase().includes(searchTerm) ||
            member.bio.toLowerCase().includes(searchTerm);
    });

    // Clear grid
    teamGrid.innerHTML = '';

    // Add team members to grid
    filteredMembers.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'team-member';
        memberCard.innerHTML = `
            <div class="member-image">
                <img src="${member.image || 'https://via.placeholder.com/600x600'}" alt="${member.name}">
            </div>
            <div class="member-info">
                <h3>${member.name}</h3>
                <p class="position">${member.position}</p>
                <p>${member.bio}</p>
                <div class="member-actions">
                    <button class="btn-edit" data-id="${member.id}" data-modal="teamModal">Edit</button>
                    <button class="btn-delete" data-id="${member.id}">Delete</button>
                </div>
            </div>
        `;
        teamGrid.appendChild(memberCard);
    });

    // Add event listeners to buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => editTeamMember(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteTeamMember(parseInt(btn.dataset.id)));
    });
}

async function editTeamMember(memberId) {
    const data = await getSiteData();
    const member = data.team.find(m => m.id === memberId);
    if (!member || !teamModal) return;

    currentMemberId = memberId;
    if (modalTitle) modalTitle.textContent = 'Edit Team Member';

    // Fill form with member data
    if (document.getElementById('memberName')) document.getElementById('memberName').value = member.name;
    if (document.getElementById('memberPosition')) document.getElementById('memberPosition').value = member.position;
    if (document.getElementById('memberBio')) document.getElementById('memberBio').value = member.bio;
    if (document.getElementById('memberImage')) document.getElementById('memberImage').value = member.image || '';

    // Open modal
    window.openModal('teamModal');
}

async function saveTeamMember(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('memberName')?.value;
    const position = document.getElementById('memberPosition')?.value;
    const bio = document.getElementById('memberBio')?.value;
    const image = document.getElementById('memberImage')?.value;

    if (!name || !position || !bio) {
        alert('Please fill in all required fields');
        return;
    }

    const data = await getSiteData();
    let teamMembers = [...data.team];

    if (currentMemberId) {
        // Update existing team member
        const memberIndex = teamMembers.findIndex(m => m.id === currentMemberId);
        if (memberIndex !== -1) {
            teamMembers[memberIndex] = {
                id: currentMemberId,
                name,
                position,
                bio,
                image
            };
        }
    } else {
        // Add new team member
        const newId = teamMembers.length > 0 ? Math.max(...teamMembers.map(m => m.id)) + 1 : 1;
        teamMembers.push({
            id: newId,
            name,
            position,
            bio,
            image
        });
    }

    // Save updated data
    await saveSiteData({ ...data, team: teamMembers });

    // Close modal and refresh grid
    closeModalHandler('teamModal');
    renderTeam();
    alert(currentMemberId ? 'Team member updated successfully!' : 'Team member added successfully!');
}

async function deleteTeamMember(memberId) {
    if (confirm('Are you sure you want to delete this team member?')) {
        const data = await getSiteData();
        const teamMembers = data.team.filter(m => m.id !== memberId);
        await saveSiteData({ ...data, team: teamMembers });
        renderTeam();
        alert('Team member deleted successfully!');
    }
}

// MEDIA FUNCTIONS
async function renderMedia() {
    const data = await getSiteData();
    const mediaItems = data.media;

    if (!mediaGrid) return;

    // Get filter values
    const searchTerm = mediaSearchInput?.value.toLowerCase() || '';
    const typeValue = mediaTypeFilter?.value || '';

    // Filter media items
    const filteredMedia = mediaItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm) ||
            (item.alt && item.alt.toLowerCase().includes(searchTerm));
        const matchesType = !typeValue || item.type === typeValue;

        return matchesSearch && matchesType;
    });

    // Clear grid
    mediaGrid.innerHTML = '';

    // Add media items to grid
    filteredMedia.forEach(item => {
        let previewContent = '';
        if (item.type === 'image') {
            previewContent = `<img src="${item.url}" alt="${item.alt || item.name}">`;
        } else if (item.type === 'video') {
            previewContent = `<video src="${item.url}" muted></video>`;
        }

        const mediaCard = document.createElement('div');
        mediaCard.className = 'media-item';
        mediaCard.innerHTML = `
            <div class="media-preview">
                ${previewContent}
                <span class="media-type">${item.type.toUpperCase()}</span>
            </div>
            <div class="media-info">
                <h3>${item.name}</h3>
                <p>${item.alt || 'No description'}</p>
                <div class="media-actions">
                    <button class="btn-edit" data-id="${item.id}" data-modal="mediaModal">Edit</button>
                    <button class="btn-delete" data-id="${item.id}">Delete</button>
                </div>
            </div>
        `;
        mediaGrid.appendChild(mediaCard);
    });

    // Add event listeners to buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => editMediaItem(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteMediaItem(parseInt(btn.dataset.id)));
    });
}

function updatePreview() {
    const previewContainer = document.getElementById('previewContainer');
    const mediaUrlInput = document.getElementById('mediaUrl');
    const mediaTypeSelect = document.getElementById('mediaType');

    if (!previewContainer || !mediaUrlInput || !mediaTypeSelect) return;

    const url = mediaUrlInput.value;
    const type = mediaTypeSelect.value;

    if (!url) {
        previewContainer.innerHTML = '<p>Preview will appear here</p>';
        return;
    }

    if (type === 'image') {
        previewContainer.innerHTML = `<img src="${url}" alt="Preview">`;
    } else if (type === 'video') {
        previewContainer.innerHTML = `<video src="${url}" controls muted></video>`;
    } else {
        previewContainer.innerHTML = '<p>Please select a media type</p>';
    }
}

async function editMediaItem(mediaId) {
    const data = await getSiteData();
    const item = data.media.find(m => m.id === mediaId);
    if (!item || !mediaModal) return;

    currentMediaId = mediaId;
    if (modalTitle) modalTitle.textContent = 'Edit Media';

    // Fill form with media data
    if (document.getElementById('mediaName')) document.getElementById('mediaName').value = item.name;
    if (document.getElementById('mediaType')) document.getElementById('mediaType').value = item.type;
    if (document.getElementById('mediaUrl')) document.getElementById('mediaUrl').value = item.url;
    if (document.getElementById('mediaAlt')) document.getElementById('mediaAlt').value = item.alt || '';

    // Update preview
    updatePreview();

    // Open modal
    window.openModal('mediaModal');
}

async function saveMediaItem(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('mediaName')?.value;
    const type = document.getElementById('mediaType')?.value;
    const url = document.getElementById('mediaUrl')?.value;
    const alt = document.getElementById('mediaAlt')?.value;

    if (!name || !type || !url) {
        alert('Please fill in all required fields');
        return;
    }

    const data = await getSiteData();
    let mediaItems = [...data.media];

    if (currentMediaId) {
        // Update existing media item
        const mediaIndex = mediaItems.findIndex(m => m.id === currentMediaId);
        if (mediaIndex !== -1) {
            mediaItems[mediaIndex] = {
                id: currentMediaId,
                name,
                type,
                url,
                alt
            };
        }
    } else {
        // Add new media item
        const newId = mediaItems.length > 0 ? Math.max(...mediaItems.map(m => m.id)) + 1 : 1;
        mediaItems.push({
            id: newId,
            name,
            type,
            url,
            alt
        });
    }

    // Save updated data
    await saveSiteData({ ...data, media: mediaItems });

    // Close modal and refresh grid
    closeModalHandler('mediaModal');
    renderMedia();
    alert(currentMediaId ? 'Media updated successfully!' : 'Media added successfully!');
}

async function deleteMediaItem(mediaId) {
    if (confirm('Are you sure you want to delete this media item?')) {
        const data = await getSiteData();
        const mediaItems = data.media.filter(m => m.id !== mediaId);
        await saveSiteData({ ...data, media: mediaItems });
        renderMedia();
        alert('Media item deleted successfully!');
    }
}

// === HERO MANAGEMENT ===
let currentHeroId = null;
let heroSlidesGrid, heroForm;

function initHeroPage() {
    heroSlidesGrid = document.getElementById('heroSlidesGrid');
    heroForm = document.getElementById('heroForm');

    if (!heroSlidesGrid) return;

    renderHeroSlides();

    const addHeroBtn = document.getElementById('addHeroSlideBtn');
    if (addHeroBtn) {
        addHeroBtn.addEventListener('click', () => {
            currentHeroId = null;
            document.getElementById('heroModalTitle').textContent = 'Add New Slide';
            if (heroForm) {
                heroForm.reset();
                heroForm.dataset.mode = 'add';
            }
            window.openModal('heroModal');
        });
    }

    if (heroForm) {
        heroForm.addEventListener('submit', function (e) {
            e.preventDefault();
            saveHeroSlide();
        });
    }

    setupMediaPickers();
}

async function renderHeroSlides() {
    const data = await getSiteData();
    const slides = data.heroSlides || [];
    if (!heroSlidesGrid) return;

    heroSlidesGrid.innerHTML = slides.map(slide => `
        <div class="hero-slide-card">
            <img src="${slide.image || 'https://via.placeholder.com/600x400'}" alt="${slide.title}">
            <div class="slide-content">
                <h3>${slide.title}</h3>
                <p>${slide.subtitle}</p>
            </div>
            <div class="slide-actions">
                <button class="btn-edit" data-id="${slide.id}">Edit</button>
                <button class="btn-delete" data-id="${slide.id}">Delete</button>
            </div>
        </div>
    `).join('');

    // Add event listeners
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => editHeroSlide(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteHeroSlide(parseInt(btn.dataset.id)));
    });
}

async function editHeroSlide(id) {
    const data = await getSiteData();
    const slide = data.heroSlides.find(s => s.id === id);
    if (!slide) return;
    currentHeroId = id;
    document.getElementById('heroModalTitle').textContent = 'Edit Slide';
    document.getElementById('heroImage').value = slide.image;
    document.getElementById('heroTitle').value = slide.title;
    document.getElementById('heroSubtitle').value = slide.subtitle;
    window.openModal('heroModal');
}

async function saveHeroSlide(e) {
    const image = document.getElementById('heroImage')?.value;
    const title = document.getElementById('heroTitle')?.value;
    const subtitle = document.getElementById('heroSubtitle')?.value;

    if (!image || !title || !subtitle) {
        alert('All fields are required.');
        return;
    }

    const data = await getSiteData();
    let slides = data.heroSlides || [];

    if (currentHeroId) {
        // Update existing slide
        const idx = slides.findIndex(s => s.id === currentHeroId);
        if (idx !== -1) {
            slides[idx] = {
                id: currentHeroId,
                image,
                title,
                subtitle
            };
        }
    } else {
        // Add new slide - FIXED: Generate proper ID
        const newId = slides.length > 0 ? Math.max(...slides.map(s => s.id)) + 1 : 1;
        slides.push({
            id: newId,
            image,
            title,
            subtitle
        });
    }

    // Save with proper structure
    await saveSiteData({
        ...data,
        heroSlides: slides
    });

    closeModalHandler('heroModal');
    renderHeroSlides();
    alert(currentHeroId ? 'Slide updated successfully!' : 'Slide added successfully!');

    // Clear form
    document.getElementById('heroImage').value = '';
    document.getElementById('heroTitle').value = '';
    document.getElementById('heroSubtitle').value = '';
}

async function deleteHeroSlide(id) {
    if (confirm('Delete this slide?')) {
        const data = await getSiteData();
        const slides = data.heroSlides.filter(s => s.id !== id);
        await saveSiteData({ ...data, heroSlides: slides });
        renderHeroSlides();
        alert('Slide deleted!');
    }
}

// EMPLOYEE MANAGEMENT (Admin-only)
let currentEmpId = null;
let employeesTableBody;

function initEmployeesPage() {
    employeesTableBody = document.getElementById('employeesTableBody');
    if (!employeesTableBody) return;

    renderEmployees();

    // Add button handler
    const addBtn = document.getElementById('addEmployeeBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            currentEmpId = null;
            document.getElementById('employeeModalTitle').textContent = 'Add New Employee';
            document.getElementById('employeeForm')?.reset();
            document.getElementById('empUsername').disabled = false;
            window.openModal('employeeModal');
        });
    }

    document.getElementById('employeeForm')?.addEventListener('submit', saveEmployee);
}

async function renderEmployees() {
    const data = await getSiteData();
    const employees = data.employees || [];

    employeesTableBody.innerHTML = employees.map(emp => `
        <tr>
            <td>${emp.name}</td>
            <td>${emp.username}</td>
            <td>${emp.phone}</td>
            <td>${new Date(emp.dateHired).toLocaleDateString()}</td>
            <td><span class="status-${emp.status || 'active'}">${emp.status === 'terminated' ? 'Terminated' : 'Active'}</span></td>
            <td class="actions">
                <button class="btn-edit" data-id="${emp.id}">Edit</button>
                <button class="btn-${emp.status === 'terminated' ? 'restore' : 'terminate'}" data-id="${emp.id}">
                    ${emp.status === 'terminated' ? 'Restore' : 'Terminate'}
                </button>
                <button class="btn-delete" data-id="${emp.id}">Delete</button>
            </td>
        </tr>
    `).join('');

    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => editEmployee(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-terminate').forEach(btn => {
        btn.addEventListener('click', () => terminateEmployee(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-restore').forEach(btn => {
        btn.addEventListener('click', () => restoreEmployee(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteEmployee(parseInt(btn.dataset.id)));
    });
}

async function editEmployee(id) {
    const data = await getSiteData();
    const employee = data.employees?.find(e => e.id === id);
    if (!employee) return;

    currentEmpId = id;
    document.getElementById('employeeModalTitle').textContent = 'Edit Employee';
    document.getElementById('empName').value = employee.name;
    document.getElementById('empUsername').value = employee.username;
    document.getElementById('empUsername').disabled = true;
    document.getElementById('empBirthday').value = employee.birthday;
    document.getElementById('empPhone').value = employee.phone;
    document.getElementById('empAddress').value = employee.address;
    document.getElementById('empDateHired').value = employee.dateHired;
    document.getElementById('empPassword').value = employee.password || '';
    window.openModal('employeeModal');
}

async function saveEmployee(e) {
    e.preventDefault();

    const name = document.getElementById('empName').value.trim();
    const username = document.getElementById('empUsername').value.trim();
    const password = document.getElementById('empPassword').value;
    const birthday = document.getElementById('empBirthday').value;
    const phone = document.getElementById('empPhone').value.trim();
    const address = document.getElementById('empAddress').value.trim();
    const dateHired = document.getElementById('empDateHired').value;

    if (!name || !username || !password || !birthday || !phone || !address || !dateHired) {
        alert('All fields are required.');
        return;
    }

    const data = await getSiteData();
    let employees = data.employees || [];

    if (currentEmpId) {
        // Update existing employee
        const empIndex = employees.findIndex(e => e.id === currentEmpId);
        if (empIndex !== -1) {
            employees[empIndex] = {
                ...employees[empIndex],
                name: name,
                password: password,
                birthday: birthday,
                phone: phone,
                address: address,
                dateHired: dateHired
            };
        }
    } else {
        // Add new employee
        const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
        employees.push({
            id: newId,
            name: name,
            username: username,
            password: password,
            birthday: birthday,
            phone: phone,
            address: address,
            dateHired: dateHired,
            status: 'active',
            dateCreated: new Date().toISOString().split('T')[0]
        });
    }

    await saveSiteData({ ...data, employees: employees });
    closeModalHandler('employeeModal');
    renderEmployees();
    alert(currentEmpId ? 'Employee updated!' : 'Employee added successfully!');
}

async function terminateEmployee(id) {
    if (confirm('Are you sure you want to terminate this employee?')) {
        const data = await getSiteData();
        const employees = data.employees || [];
        const empIndex = employees.findIndex(e => e.id === id);

        if (empIndex !== -1) {
            employees[empIndex] = {
                ...employees[empIndex],
                status: 'terminated',
                dateTerminated: new Date().toISOString().split('T')[0]
            };

            await saveSiteData({ ...data, employees: employees });
            renderEmployees();
            alert('Employee terminated!');
        }
    }
}

async function restoreEmployee(id) {
    const data = await getSiteData();
    const employees = data.employees || [];
    const empIndex = employees.findIndex(e => e.id === id);

    if (empIndex !== -1) {
        employees[empIndex] = {
            ...employees[empIndex],
            status: 'active',
            dateTerminated: null
        };

        await saveSiteData({ ...data, employees: employees });
        renderEmployees();
        alert('Employee restored!');
    }
}

async function deleteEmployee(id) {
    if (confirm('Permanently delete this employee record? This cannot be undone.')) {
        const data = await getSiteData();
        const employees = (data.employees || []).filter(e => e.id !== id);
        await saveSiteData({ ...data, employees: employees });
        renderEmployees();
        alert('Employee permanently deleted!');
    }
}

// Add this function in admin-script.js after the other media functions

function setupMediaPickers() {
    document.querySelectorAll('.btn-select-media').forEach(btn => {
        btn.addEventListener('click',async function () {
            const targetInputId = this.dataset.target;
            const data = await getSiteData();
            const media = data.media.filter(m => m.type === 'image');

            if (media.length === 0) {
                alert('No images in media library. Upload images first via Manage Media page!');
                return;
            }

            // Check if picker already exists
            const existingPicker = document.getElementById('mediaPickerModal');
            if (existingPicker) {
                existingPicker.remove();
            }

            // Create media picker modal
            const picker = document.createElement('div');
            picker.id = 'mediaPickerModal';
            picker.className = 'modal';
            picker.style.zIndex = '9999'; // Ensure highest z-index

            picker.innerHTML = `
                <div class="modal-content" style="max-width: 900px; width: 95%; max-height: 85vh; overflow-y: auto; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);">
                    <span class="close" style="position: absolute; right: 15px; top: 10px; font-size: 28px; cursor: pointer; z-index: 10; color: #333;">&times;</span>
                    <h2 style="margin-bottom: 20px;">Select Image from Media Library</h2>
                    
                    <div id="mediaGridContainer" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; margin: 20px 0; padding: 10px;">
                        ${media.map(m => `
                            <div class="media-picker-item" data-url="${m.url}" data-name="${m.name}"
                                 style="cursor: pointer; border: 3px solid #ddd; border-radius: 10px; overflow: hidden; transition: all 0.3s; position: relative;">
                                <div style="position: relative; height: 150px; overflow: hidden;">
                                    <img src="${m.url}" alt="${m.name}" 
                                         style="width: 100%; height: 100%; object-fit: cover; display: block;">
                                    <div class="selection-indicator" 
                                         style="position: absolute; top: 10px; right: 10px; width: 24px; height: 24px; background: rgba(255,255,255,0.8); border-radius: 50%; display: none; align-items: center; justify-content: center;">
                                        <i class="fas fa-check" style="color: #1a73e8; font-size: 14px;"></i>
                                    </div>
                                </div>
                                <div style="padding: 10px; background: #f8f9fa; text-align: center; border-top: 1px solid #eee;">
                                    <div style="font-size: 13px; font-weight: 600; margin-bottom: 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        ${m.name}
                                    </div>
                                    <div style="font-size: 11px; color: #666; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        ${m.url.substring(0, 40)}${m.url.length > 40 ? '...' : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div style="text-align: center; padding: 20px; border-top: 1px solid #eee; background: #f8f9fa; border-radius: 0 0 10px 10px;">
                        <div style="margin-bottom: 15px; font-size: 14px; color: #666;">
                            <span id="selectedImageInfo">No image selected</span>
                        </div>
                        <div>
                            <button id="confirmSelectionBtn" 
                                    style="padding: 12px 30px; background: #1a73e8; color: white; border: none; border-radius: 5px; font-weight: 600; cursor: pointer; margin-right: 10px; display: none;">
                                <i class="fas fa-check"></i> Use Selected Image
                            </button>
                            <button id="cancelPickerBtn" 
                                    style="padding: 12px 30px; background: #6c757d; color: white; border: none; border-radius: 5px; font-weight: 600; cursor: pointer;">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        </div>
                    </div>
                </div>
            `;

            document.body.appendChild(picker);

            let selectedUrl = '';
            let selectedName = '';

            // Close functions
            const closePicker = () => {
                const picker = document.getElementById('mediaPickerModal');
                if (picker) {
                    picker.remove();
                }
            };

            // Close on X button
            picker.querySelector('.close').addEventListener('click', closePicker);

            // Close on Cancel button
            picker.querySelector('#cancelPickerBtn').addEventListener('click', closePicker);

            // Close on outside click
            picker.addEventListener('click', (e) => {
                if (e.target === picker) {
                    closePicker();
                }
            });

            // Select image functionality
            picker.querySelectorAll('.media-picker-item').forEach(item => {
                item.addEventListener('click', function () {
                    // Remove selection from all items
                    picker.querySelectorAll('.media-picker-item').forEach(i => {
                        i.style.borderColor = '#ddd';
                        i.querySelector('.selection-indicator').style.display = 'none';
                    });

                    // Select this item
                    this.style.borderColor = '#1a73e8';
                    this.querySelector('.selection-indicator').style.display = 'flex';

                    // Store selection
                    selectedUrl = this.dataset.url;
                    selectedName = this.dataset.name;

                    // Update info text
                    document.getElementById('selectedImageInfo').innerHTML =
                        `<strong>Selected:</strong> ${selectedName}`;

                    // Show confirm button
                    document.getElementById('confirmSelectionBtn').style.display = 'inline-block';
                });
            });

            // Confirm selection button
            document.getElementById('confirmSelectionBtn').addEventListener('click', function () {
                if (!selectedUrl) {
                    alert('Please select an image first.');
                    return;
                }

                const targetInput = document.getElementById(targetInputId);
                if (targetInput) {
                    targetInput.value = selectedUrl;

                    // Trigger input event to update previews
                    const inputEvent = new Event('input', { bubbles: true });
                    targetInput.dispatchEvent(inputEvent);

                    // Also trigger change event
                    const changeEvent = new Event('change', { bubbles: true });
                    targetInput.dispatchEvent(changeEvent);
                }

                closePicker();
            });
        });
    });
}

// === REVIEW MANAGEMENT ===
async function approveReview(reviewId) {
    const data = await getSiteData();
    const reviews = data.reviews || [];
    const reviewIndex = reviews.findIndex(r => r.id == reviewId);
    if (reviewIndex !== -1) {
        reviews[reviewIndex].status = 'approved';
        // Recalculate average rating for product
        recalculateProductRating(reviews[reviewIndex].productId);
        await saveSiteData({ ...data, reviews });
        renderReviewsTable();
        alert('Review approved!');
    }
}

async function deleteReview(reviewId) {
    if (confirm('Delete this review permanently?')) {
        const data = getSiteData();
        const reviews = data.reviews.filter(r => r.id != reviewId);
        await saveSiteData({ ...data, reviews });
        if (typeof renderReviewsTable === 'function') {
            renderReviewsTable();
        }
        alert('Review deleted.');
    }
}

// Helper: Recalculate average rating for a product
async function recalculateProductRating(productId) {
    // Get FRESH data (includes the just-approved review)
    const data = await getSiteData();
    const approvedReviews = (data.reviews || []).filter(r =>
        r.productId == productId && r.status === 'approved'
    );

    let avgRating = 0;
    if (approvedReviews.length > 0) {
        const total = approvedReviews.reduce((sum, r) => sum + r.rating, 0);
        avgRating = parseFloat((total / approvedReviews.length).toFixed(1));
    }

    // Update ONLY the product's averageRating
    const updatedProducts = data.products.map(p =>
        p.id == productId ? { ...p, rating: avgRating } : p
    );

    // Save FULL updated data
    await saveSiteData({
        ...data,
        products: updatedProducts
    });
}

async function approveReview(reviewId) {
    const data = await getSiteData();
    const reviews = data.reviews || [];
    const reviewIndex = reviews.findIndex(r => r.id == reviewId);

    if (reviewIndex !== -1) {
        // ✅ Step 1: Approve the review
        reviews[reviewIndex].status = 'approved';

        // ✅ Step 2: Save the updated reviews list FIRST
        await saveSiteData({ ...data, reviews });

        // ✅ Step 3: NOW recalculate rating using the fresh data
        recalculateProductRating(reviews[reviewIndex].productId);

        // Re-render table
        if (typeof renderReviewsTable === 'function') {
            renderReviewsTable();
        }

        alert('Review approved!');
    }
}