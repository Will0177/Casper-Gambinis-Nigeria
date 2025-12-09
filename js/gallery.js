// Interactive Gallery with Unsplash Images

document.addEventListener('DOMContentLoaded', () => {
  const galleryGrid = document.getElementById('galleryGrid');
  const filterButtons = document.querySelectorAll('.gallery-filter');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');
  const prevImage = document.getElementById('prevImage');
  const nextImage = document.getElementById('nextImage');

  // Unsplash image URLs - Restaurant/Food related images
  const galleryImages = [
    { 
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop',
      category: 'ambiance',
      caption: 'Elegant Dining Ambiance'
    },
    { 
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Gourmet Cuisine'
    },
    { 
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80&auto=format&fit=crop',
      category: 'ambiance',
      caption: 'Sophisticated Interior'
    },
    { 
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Artisanal Plating'
    },
    { 
      url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80&auto=format&fit=crop',
      category: 'drinks',
      caption: 'Premium Wine Selection'
    },
    { 
      url: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Chef\'s Special'
    },
    { 
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80&auto=format&fit=crop',
      category: 'events',
      caption: 'Private Dining Experience'
    },
    { 
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Signature Desserts'
    },
    { 
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop',
      category: 'ambiance',
      caption: 'Warm & Inviting Atmosphere'
    },
    { 
      url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80&auto=format&fit=crop',
      category: 'drinks',
      caption: 'Craft Cocktails'
    },
    { 
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop',
      category: 'events',
      caption: 'Special Celebrations'
    },
    { 
      url: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Fresh Ingredients'
    },
    { 
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80&auto=format&fit=crop',
      category: 'ambiance',
      caption: 'Elegant Table Setting'
    },
    { 
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop',
      category: 'drinks',
      caption: 'Premium Beverages'
    },
    { 
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Exquisite Presentation'
    },
    { 
      url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80&auto=format&fit=crop',
      category: 'events',
      caption: 'Memorable Moments'
    },
    { 
      url: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800&q=80&auto=format&fit=crop',
      category: 'ambiance',
      caption: 'Luxurious Dining Space'
    },
    { 
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80&auto=format&fit=crop',
      category: 'food',
      caption: 'Culinary Excellence'
    }
  ];

  let currentFilter = 'all';
  let currentImageIndex = 0;
  let filteredImages = [];

  // Create gallery item
  function createGalleryItem(image, index) {
    const item = document.createElement('div');
      item.className = `gallery-item group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/40 cursor-pointer transition-all duration-500 hover:scale-105 hover:border-[#dd9a28]/50 hover:shadow-2xl hover:shadow-[#dd9a28]/30 fade-in-up`;
    item.style.animationDelay = `${index * 0.1}s`;
    item.dataset.category = image.category;
    item.dataset.index = index;

    // Random heights for masonry effect
    const heights = ['h-64', 'h-80', 'h-72', 'h-96'];
    const randomHeight = heights[Math.floor(Math.random() * heights.length)];

    item.innerHTML = `
      <div class="relative ${randomHeight} overflow-hidden">
        <img 
          src="${image.url}" 
          alt="${image.caption}" 
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
          loading="lazy"
        >
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div class="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <h3 class="text-white font-geist font-medium text-lg mb-2">${image.caption}</h3>
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full" style="background-color: ${getCategoryColor(image.category)};"></div>
            <span class="text-white/80 font-geist text-sm capitalize">${image.category}</span>
          </div>
        </div>
        <div class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div class="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-maximize-2">
              <path d="M15 3h6v6"></path>
              <path d="M9 21H3v-6"></path>
              <path d="M21 3l-7 7"></path>
              <path d="M3 21l7-7"></path>
            </svg>
          </div>
        </div>
      </div>
    `;

    // Click to open lightbox
    item.addEventListener('click', () => {
      openLightbox(index);
    });

    return item;
  }

  // Get category color
  function getCategoryColor(category) {
    const colors = {
      food: '#dd9a28',
      ambiance: '#f5b041',
      events: '#c87f0a',
      drinks: '#dd9a28'
    };
    return colors[category] || '#dd9a28';
  }

  // Render gallery
  function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    
    filteredImages = filter === 'all' 
      ? galleryImages 
      : galleryImages.filter(img => img.category === filter);

    filteredImages.forEach((image, index) => {
      const item = createGalleryItem(image, index);
      galleryGrid.appendChild(item);
    });

    // Animate items on load
    setTimeout(() => {
      document.querySelectorAll('.gallery-item').forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        setTimeout(() => {
          item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, i * 50);
      });
    }, 100);
  }

  // Filter functionality
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      currentFilter = filter;

      // Update active state
      filterButtons.forEach(btn => {
        btn.classList.remove('active', 'text-white', 'border-[#dd9a28]', 'bg-[#dd9a28]/20');
        btn.classList.add('text-neutral-400');
        btn.style.borderColor = '';
        btn.style.background = '';
      });
      
      button.classList.add('active', 'text-white');
      button.classList.remove('text-neutral-400');
      button.style.borderColor = '#dd9a28';
      button.style.background = 'linear-gradient(135deg, rgba(221, 154, 40, 0.2), rgba(245, 176, 65, 0.2))';
      
      // Animate button
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 150);

      // Filter gallery with animation
      const items = document.querySelectorAll('.gallery-item');
      items.forEach((item, index) => {
        setTimeout(() => {
          item.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
        }, index * 30);
      });

      setTimeout(() => {
        renderGallery(filter);
      }, items.length * 30 + 200);
    });
  });

  // Lightbox functionality
  function openLightbox(index) {
    currentImageIndex = index;
    const image = filteredImages[index];
    
    lightboxImage.src = image.url;
    lightboxCaption.textContent = image.caption;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    
    // Animate in
    setTimeout(() => {
      lightbox.style.opacity = '1';
      lightboxImage.style.transform = 'scale(1)';
      lightboxImage.style.opacity = '1';
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  function closeLightboxFunc() {
    lightbox.style.opacity = '0';
    lightboxImage.style.transform = 'scale(0.9)';
    lightboxImage.style.opacity = '0';
    
    setTimeout(() => {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      document.body.style.overflow = '';
    }, 300);
  }

  function navigateLightbox(direction) {
    if (direction === 'next') {
      currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    } else {
      currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    
    const image = filteredImages[currentImageIndex];
    lightboxImage.style.opacity = '0';
    lightboxImage.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
      lightboxImage.src = image.url;
      lightboxCaption.textContent = image.caption;
      lightboxImage.style.opacity = '1';
      lightboxImage.style.transform = 'scale(1)';
    }, 200);
  }

  // Event listeners
  closeLightbox.addEventListener('click', closeLightboxFunc);
  prevImage.addEventListener('click', () => navigateLightbox('prev'));
  nextImage.addEventListener('click', () => navigateLightbox('next'));

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightboxFunc();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLightboxFunc();
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
      if (e.key === 'ArrowRight') navigateLightbox('next');
    }
  });

  // Initialize gallery
  renderGallery('all');

  // Add infinite scroll effect (optional)
  let isScrolling = false;
  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        const items = document.querySelectorAll('.gallery-item');
        items.forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
          }
        });
        isScrolling = false;
      });
      isScrolling = true;
    }
  });
});

