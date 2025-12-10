const paintings = [
    {
        id: 1,
        title: "Golden Sunset Over Mountains",
        artist: "Emily Chen",
        price: 2450,
        startingPrice: 1200,
        currentBid: 1850,
        bids: 12,
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "landscape",
        year: 2023,
        medium: "Oil on Canvas",
        dimensions: "36\" x 48\"",
        style: "Impressionist",
        auctionEnd: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        isLive: true,
        bidHistory: [
            { bidder: "ArtCollector88", amount: 1850, time: "10 minutes ago" },
            { bidder: "GalleryPro", amount: 1800, time: "25 minutes ago" },
            { bidder: "InvestorX", amount: 1750, time: "1 hour ago" }
        ]
    },
    {
        id: 2,
        title: "Abstract Emotions in Blue",
        artist: "Marcus Johnson",
        price: 3200,
        startingPrice: 1800,
        currentBid: 2650,
        bids: 18,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "abstract",
        year: 2023,
        medium: "Acrylic on Canvas",
        dimensions: "48\" x 36\"",
        style: "Contemporary Abstract",
        auctionEnd: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000),
        isLive: true,
        bidHistory: [
            { bidder: "ModernArtFan", amount: 2650, time: "15 minutes ago" },
            { bidder: "CityCollector", amount: 2500, time: "45 minutes ago" }
        ]
    },
    {
        id: 3,
        title: "Portrait of Renaissance Woman",
        artist: "Sophia Rodriguez",
        price: 4200,
        startingPrice: 2500,
        currentBid: 3850,
        bids: 24,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "portrait",
        year: 2022,
        medium: "Oil on Linen",
        dimensions: "30\" x 40\"",
        style: "Classical Realism",
        auctionEnd: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        isLive: true,
        bidHistory: [
            { bidder: "ClassicCollector", amount: 3850, time: "5 minutes ago" },
            { bidder: "ArtInvestor", amount: 3750, time: "30 minutes ago" }
        ]
    },
    {
        id: 4,
        title: "Famine sketch ",
        artist: "Zainul Abidin ",
        price: 1800,
        startingPrice: 900,
        currentBid: 1450,
        bids: 9,
        image: "images/Zainul-Abidin-1.jpg",
        category: "Famine Sketch",
        year: 1943,
        medium: "Mixed Media",
        dimensions: "24\" x 36\"",
        style: "Urban Contemporary",
        auctionEnd: new Date(Date.now() + 12 * 60 * 60 * 1000),
        isLive: true,
        bidHistory: [
            { bidder: "UrbanArtFan", amount: 1450, time: "20 minutes ago" },
            { bidder: "CityLover", amount: 1400, time: "1 hour ago" }
        ]
    },
    {
        id: 5,
        title: "Mona Lisa ",
        artist: "Leonardo da Vinci",
        price: 950,
        startingPrice: 500,
        currentBid: 750,
        bids: 6,
        image: "images/Mona-Lisa-1.jpg",
        category: "Mona Lisa",
        year: 1503,
        medium: "Watercolor",
        dimensions: "18\" x 24\"",
        style: "Botanical Illustration",
        auctionEnd: new Date(Date.now() + 6 * 60 * 60 * 1000),
        isLive: true,
        bidHistory: [
            { bidder: "NatureLover", amount: 750, time: "30 minutes ago" },
            { bidder: "FlowerCollector", amount: 700, time: "2 hours ago" }
        ]
    },
    {
        id: 6,
        title: "Coastal Morning",
        artist: "Robert Wilson",
        price: 1650,
        startingPrice: 850,
        currentBid: 1250,
        bids: 8,
        image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "seascape",
        year: 2023,
        medium: "Oil on Canvas",
        dimensions: "30\" x 40\"",
        style: "Realism",
        auctionEnd: new Date(Date.now() + 18 * 60 * 60 * 1000),
        isLive: true,
        bidHistory: [
            { bidder: "SeasideFan", amount: 1250, time: "45 minutes ago" },
            { bidder: "OceanCollector", amount: 1200, time: "3 hours ago" }
        ]
    }
];

// Buy Now Paintings Collection
const buyNowPaintings = [
    {
        id: 7,
        title: "Mountain Lake Reflection",
        artist: "Thomas Anderson",
        price: 1200,
        image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Landscape",
        medium: "Acrylic on Canvas",
        description: "A serene mountain lake scene capturing the perfect reflection of peaks in calm waters.",
        year: 2022,
        dimensions: "24\" x 36\"",
        style: "Realism"
    },
   
    {
        id: 9,
        title: "Desert Sunrise",
        artist: "Ahmed Hassan",
        price: 950,
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Landscape",
        medium: "Watercolor",
        description: "Vibrant desert sunrise with warm tones and dramatic shadows.",
        year: 2022,
        dimensions: "18\" x 24\"",
        style: "Impressionist"
    },
    {
        id: 10,
        title: "Vintage Portrait",
        artist: "Maria Lopez",
        price: 2200,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Portrait",
        medium: "Oil",
        description: "Classic portrait with detailed brushwork and emotional depth.",
        year: 2021,
        dimensions: "30\" x 40\"",
        style: "Classical Realism"
    },
    {
        id: 11,
        title: "Abstract Harmony",
        artist: "James Wilson",
        price: 1500,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Abstract",
        medium: "Mixed Media",
        description: "Colorful abstract composition exploring balance and movement.",
        year: 2023,
        dimensions: "30\" x 30\"",
        style: "Abstract Expressionism"
    },
   
];

// Initialize Swiper
function initializeSwiper() {
    // Testimonials Slider
    const testimonialsSwiper = new Swiper('.testimonials-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });
}

// Format time remaining
function formatTimeRemaining(endTime) {
    const now = new Date();
    const diff = endTime - now;
    
    if (diff <= 0) return "Auction Ended";
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    if (days > 0) {
        return `${days}d ${hours}h`;
    } else if (hours > 0) {
        return `${hours}h ${minutes}m`;
    } else {
        return `${minutes}m ${seconds}s`;
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Create auction card HTML
function createAuctionCard(painting) {
    const timeRemaining = formatTimeRemaining(painting.auctionEnd);
    const currentBid = formatCurrency(painting.currentBid);
    const startingPrice = formatCurrency(painting.startingPrice);
    
    return `
        <div class="auction-card ${painting.isLive ? 'live' : ''}" data-id="${painting.id}">
            <div class="auction-image">
                <img src="${painting.image}" alt="${painting.title}">
                <div class="auction-badge">${painting.isLive ? 'LIVE' : 'UPCOMING'}</div>
                <div class="time-left">
                    <span>Time Left:</span>
                    <span class="timer-value" data-end="${painting.auctionEnd.getTime()}">${timeRemaining}</span>
                </div>
            </div>
            <div class="auction-content">
                <h3 class="auction-title">${painting.title}</h3>
                <p class="auction-artist">By ${painting.artist}</p>
                <div class="auction-price">
                    <div class="current-bid">${currentBid}</div>
                    <div class="starting-bid">Starting: ${startingPrice}</div>
                </div>
                <div class="bid-info">
                    <span class="bid-count">${painting.bids} bids</span>
                    <span class="next-bid">Next bid: ${formatCurrency(painting.currentBid + 50)}</span>
                </div>
                <div class="auction-actions">
                    <button class="bid-btn" data-id="${painting.id}">
                        <i class="fas fa-gavel"></i> Place Bid
                    </button>
                    <button class="watch-btn" data-id="${painting.id}">
                        <i class="far fa-eye"></i> Watch
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Create Buy Now painting card HTML
function createBuyNowCard(painting) {
    const price = formatCurrency(painting.price);
    
    return `
        <div class="painting-card" data-id="${painting.id}">
            <div class="painting-image">
                <img src="${painting.image}" alt="${painting.title}">
            </div>
            <div class="painting-content">
                <h3 class="painting-title">${painting.title}</h3>
                <p class="painting-artist">By ${painting.artist}</p>
                <div class="painting-info">
                    <span class="painting-medium">${painting.medium}</span>
                    <span class="painting-category">${painting.category}</span>
                </div>
                <div class="painting-price">${price}</div>
                <div class="painting-actions">
                    <button class="add-to-cart" data-id="${painting.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="quick-view-btn" data-id="${painting.id}">
                        <i class="fas fa-search"></i> Quick View
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Render auctions
function renderAuctions() {
    const container = document.getElementById('auctionsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    paintings.forEach(painting => {
        container.innerHTML += createAuctionCard(painting);
    });
}

// Render Buy Now paintings
function renderBuyNowPaintings() {
    const container = document.getElementById('buyNowContainer');
    if (!container) return;
    
    container.innerHTML = '';
    buyNowPaintings.forEach(painting => {
        container.innerHTML += createBuyNowCard(painting);
    });
}

// Update countdown timers
function updateCountdownTimers() {
    const timerElements = document.querySelectorAll('.timer-value');
    const countdownUnits = ['days', 'hours', 'minutes', 'seconds'];
    
    // Update main countdown
    countdownUnits.forEach(unit => {
        const element = document.getElementById(unit);
        if (element) {
            element.textContent = element.textContent.padStart(2, '0');
        }
    });
    
    // Update auction card timers
    timerElements.forEach(element => {
        const endTime = parseInt(element.getAttribute('data-end'));
        if (endTime) {
            const timeRemaining = formatTimeRemaining(new Date(endTime));
            element.textContent = timeRemaining;
            
            // If auction ended, update badge
            if (timeRemaining === "Auction Ended") {
                const card = element.closest('.auction-card');
                if (card) {
                    const badge = card.querySelector('.auction-badge');
                    if (badge) {
                        badge.textContent = 'ENDED';
                        badge.style.backgroundColor = '#666';
                    }
                }
            }
        }
    });
}

// Open auction modal
function openAuctionModal(paintingId) {
    const painting = paintings.find(p => p.id === paintingId) || 
                     buyNowPaintings.find(p => p.id === paintingId);
    
    if (!painting) return;
    
    const modal = document.getElementById('auctionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalArtist = document.getElementById('modalArtist');
    const modalYear = document.getElementById('modalYear');
    const modalMedium = document.getElementById('modalMedium');
    const modalDimensions = document.getElementById('modalDimensions');
    const modalStyle = document.getElementById('modalStyle');
    const modalCurrentBid = document.getElementById('modalCurrentBid');
    const modalStartingBid = document.getElementById('modalStartingBid');
    const modalBidCount = document.getElementById('modalBidCount');
    const bidHistoryList = document.getElementById('bidHistoryList');
    const modalTimer = document.getElementById('modalTimer').querySelector('span');
    const placeBidSection = document.querySelector('.place-bid-section');
    const bidBtn = document.getElementById('placeBidBtn');
    
    // Populate modal data
    modalTitle.textContent = painting.title;
    modalImage.src = painting.image;
    modalImage.alt = painting.title;
    modalArtist.textContent = painting.artist;
    modalYear.textContent = painting.year || '2023';
    modalMedium.textContent = painting.medium;
    modalDimensions.textContent = painting.dimensions || '24" x 36"';
    modalStyle.textContent = painting.style || 'Contemporary';
    
    if (painting.auctionEnd) {
        // Auction painting
        modalCurrentBid.textContent = formatCurrency(painting.currentBid);
        modalStartingBid.textContent = formatCurrency(painting.startingPrice);
        modalBidCount.textContent = painting.bids;
        modalTimer.textContent = formatTimeRemaining(painting.auctionEnd);
        
        // Show auction features
        if (placeBidSection) placeBidSection.style.display = 'block';
        if (bidBtn) bidBtn.textContent = 'Place Bid';
        
        // Populate bid history
        if (painting.bidHistory && bidHistoryList) {
            bidHistoryList.innerHTML = '';
            painting.bidHistory.forEach(bid => {
                const li = document.createElement('li');
                li.className = 'history-item';
                li.innerHTML = `
                    <div>
                        <span class="bidder-name">${bid.bidder}</span>
                        <br>
                        <span class="bid-time">${bid.time}</span>
                    </div>
                    <div class="bid-amount">${formatCurrency(bid.amount)}</div>
                `;
                bidHistoryList.appendChild(li);
            });
        }
    } else {
        // Buy Now painting
        modalCurrentBid.textContent = formatCurrency(painting.price);
        modalStartingBid.textContent = formatCurrency(Math.floor(painting.price * 0.6));
        modalBidCount.textContent = '0';
        modalTimer.textContent = 'Buy Now';
        
        // Hide auction features for Buy Now items
        if (placeBidSection) placeBidSection.style.display = 'none';
        if (bidBtn) {
            bidBtn.textContent = 'Buy Now';
            bidBtn.onclick = () => {
                showNotification(`Added "${painting.title}" to cart!`, 'success');
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            };
        }
        
        // Clear bid history for Buy Now items
        if (bidHistoryList) {
            bidHistoryList.innerHTML = '<p class="no-bids">No bids yet. Be the first to purchase this artwork!</p>';
        }
    }
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Place bid function
function placeBid(paintingId, bidAmount) {
    const painting = paintings.find(p => p.id === paintingId);
    if (!painting) return;
    
    if (bidAmount <= painting.currentBid) {
        alert(`Bid must be higher than current bid of ${formatCurrency(painting.currentBid)}`);
        return;
    }
    
    // In a real app, this would be an API call
    painting.currentBid = bidAmount;
    painting.bids++;
    
    // Add to bid history
    painting.bidHistory.unshift({
        bidder: "You",
        amount: bidAmount,
        time: "Just now"
    });
    
    // Update UI
    const auctionCard = document.querySelector(`.auction-card[data-id="${paintingId}"]`);
    if (auctionCard) {
        const currentBidEl = auctionCard.querySelector('.current-bid');
        const bidCountEl = auctionCard.querySelector('.bid-count');
        const nextBidEl = auctionCard.querySelector('.next-bid');
        
        if (currentBidEl) currentBidEl.textContent = formatCurrency(painting.currentBid);
        if (bidCountEl) bidCountEl.textContent = `${painting.bids} bids`;
        if (nextBidEl) nextBidEl.textContent = `Next bid: ${formatCurrency(painting.currentBid + 50)}`;
    }
    
    // Update modal if open
    const modal = document.getElementById('auctionModal');
    if (modal.style.display === 'block') {
        const modalCurrentBid = document.getElementById('modalCurrentBid');
        const modalBidCount = document.getElementById('modalBidCount');
        const bidHistoryList = document.getElementById('bidHistoryList');
        
        if (modalCurrentBid) modalCurrentBid.textContent = formatCurrency(painting.currentBid);
        if (modalBidCount) modalBidCount.textContent = painting.bids;
        
        // Add new bid to history list
        if (bidHistoryList) {
            const li = document.createElement('li');
            li.className = 'history-item';
            li.innerHTML = `
                <div>
                    <span class="bidder-name">You</span>
                    <br>
                    <span class="bid-time">Just now</span>
                </div>
                <div class="bid-amount">${formatCurrency(bidAmount)}</div>
            `;
            bidHistoryList.insertBefore(li, bidHistoryList.firstChild);
        }
    }
    
    // Show success message
    showNotification(`Bid placed successfully! Your bid: ${formatCurrency(bidAmount)}`, 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .no-bids {
        text-align: center;
        color: var(--text-light);
        font-style: italic;
        padding: 20px;
    }
`;
document.head.appendChild(style);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Swiper
    initializeSwiper();
    
    // Render content
    renderAuctions();
    renderBuyNowPaintings();
    
    // Update timers immediately and then every second
    updateCountdownTimers();
    setInterval(updateCountdownTimers, 1000);
    
    // Event Listeners
    
    // Place bid buttons in auctions
    document.addEventListener('click', function(e) {
        if (e.target.closest('.bid-btn')) {
            const paintingId = parseInt(e.target.closest('.bid-btn').getAttribute('data-id'));
            openAuctionModal(paintingId);
        }
        
        // Quick view buttons in Buy Now
        if (e.target.closest('.quick-view-btn')) {
            const paintingId = parseInt(e.target.closest('.quick-view-btn').getAttribute('data-id'));
            openAuctionModal(paintingId);
        }
        
        // Watch buttons
        if (e.target.closest('.watch-btn')) {
            const button = e.target.closest('.watch-btn');
            const paintingId = button.getAttribute('data-id');
            button.classList.toggle('active');
            button.innerHTML = button.classList.contains('active') 
                ? '<i class="fas fa-eye"></i> Watching' 
                : '<i class="far fa-eye"></i> Watch';
            
            showNotification(
                button.classList.contains('active') 
                    ? 'Added to watchlist' 
                    : 'Removed from watchlist'
            );
        }
        
        // Add to cart buttons in Buy Now section
        if (e.target.closest('.add-to-cart')) {
            const paintingId = parseInt(e.target.closest('.add-to-cart').getAttribute('data-id'));
            const painting = buyNowPaintings.find(p => p.id === paintingId);
            if (painting) {
                showNotification(`Added "${painting.title}" to cart!`, 'success');
                
                // Update cart badge
                const cartBadge = document.querySelector('.header-actions .action-item:nth-child(3) .badge');
                if (cartBadge) {
                    let currentCount = parseInt(cartBadge.textContent) || 0;
                    cartBadge.textContent = currentCount + 1;
                }
            }
        }
        
        // Quick bid buttons in modal
        if (e.target.closest('.quick-bid')) {
            const amount = parseInt(e.target.closest('.quick-bid').getAttribute('data-amount'));
            const bidInput = document.getElementById('bidAmount');
            if (bidInput) {
                const currentValue = parseInt(bidInput.value) || 0;
                bidInput.value = currentValue + amount;
            }
        }
        
        // Place bid button in modal
        if (e.target.closest('#placeBidBtn')) {
            const bidInput = document.getElementById('bidAmount');
            const paintingId = paintings[0].id; // Get current painting ID
            
            // Check if it's auction or buy now
            const painting = paintings.find(p => p.id === paintingId);
            if (painting && painting.auctionEnd) {
                // Auction item
                if (bidInput && bidInput.value) {
                    const bidAmount = parseInt(bidInput.value);
                    placeBid(paintingId, bidAmount);
                    bidInput.value = '';
                } else {
                    alert('Please enter a bid amount');
                }
            } else {
                // Buy Now item
                const buyNowPainting = buyNowPaintings.find(p => p.id === paintingId);
                if (buyNowPainting) {
                    showNotification(`Added "${buyNowPainting.title}" to cart!`, 'success');
                    
                    // Update cart badge
                    const cartBadge = document.querySelector('.header-actions .action-item:nth-child(3) .badge');
                    if (cartBadge) {
                        let currentCount = parseInt(cartBadge.textContent) || 0;
                        cartBadge.textContent = currentCount + 1;
                    }
                    
                    // Close modal
                    const modal = document.getElementById('auctionModal');
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            }
        }
    });
    
    // Modal close buttons
    const closeModalBtn = document.querySelector('.close-modal');
    const closeQuickViewBtn = document.querySelector('.close-quick-view');
    const modal = document.getElementById('auctionModal');
    const quickViewModal = document.getElementById('quickViewModal');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    if (closeQuickViewBtn) {
        closeQuickViewBtn.addEventListener('click', function() {
            quickViewModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (e.target === quickViewModal) {
            quickViewModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Search form
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('input');
            const searchTerm = searchInput.value.trim();
            
            if (searchTerm) {
                showNotification(`Searching for: "${searchTerm}"`);
                // In real app, filter paintings here
                searchInput.value = '';
            }
        });
    }
    
    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.querySelector('h3').textContent;
            showNotification(`Browsing category: ${category}`);
        });
    });
    
    // View all auctions link
    const viewAllLink = document.querySelector('.view-all');
    if (viewAllLink) {
        viewAllLink.addEventListener('click', function(e) {
            e.preventDefault();
            // Scroll to auctions section
            document.getElementById('live-auctions').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput.value) {
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                emailInput.value = '';
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Loading overlay (simulate loading)
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
        }, 1500);
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    // Update any responsive elements if needed
});