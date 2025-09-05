// Inline JavaScript moved from HTML
// Initialize AOS
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    feather.replace();
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
    });
});

// Replace feather icons
feather.replace();

// Smooth reveal animations for elements
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

// FAQ dropdown functionality
function toggleFAQ(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('i');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-content').forEach(item => {
        if (item !== content && !item.classList.contains('hidden')) {
            item.classList.add('hidden');
            item.style.maxHeight = '0';
            item.style.paddingBottom = '0';
            item.previousElementSibling.querySelector('i').classList.remove('rotate-180');
        }
    });
    
    // Toggle current FAQ with smooth animation
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        content.style.maxHeight = content.scrollHeight + 'px';
        content.style.paddingBottom = '1.5rem';
        icon.classList.add('rotate-180');
    } else {
        content.style.maxHeight = '0';
        content.style.paddingBottom = '0';
        setTimeout(() => {
            content.classList.add('hidden');
        }, 300);
        icon.classList.remove('rotate-180');
    }
    
    // Smooth scroll to question if opening
    if (!content.classList.contains('hidden')) {
        setTimeout(() => {
            button.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
}

// Search functionality
class WebsiteSearch {
    constructor() {
        this.searchIndex = [];
        this.initializeSearch();
    }

    initializeSearch() {
        this.buildSearchIndex();
        this.setupEventListeners();
    }

    buildSearchIndex() {
        const sections = [
            {
                title: 'Home',
                content: 'Energetic Alchemy of Denver Transform Your Energy, Align with Your Truth',
                url: '#home',
                keywords: ['home', 'energy', 'alchemy', 'denver', 'transformation', 'truth']
            },
            {
                title: 'About Aly',
                content: 'Hi, I\'m Aly Jobson, the heart behind Energetic Alchemy of Denver. As a life coach, space holder, and intuitive guide, I specialize in helping people shift energy, release what no longer serves, and step into deeper alignment with themselves.',
                url: '#about',
                keywords: ['about', 'aly', 'jobson', 'life coach', 'intuitive guide', 'energy healing']
            },
            {
                title: 'Services',
                content: '1:1 Energy Healings In Person Remote Energetic Alchemy for Events',
                url: '#services',
                keywords: ['services', 'energy healing', 'remote healing', 'events', 'ceremony', 'meditation']
            },
            {
                title: 'In-Person Energy Healing',
                content: 'Come into a sacred space where crystals, meditation, and intuitive guidance support your energetic reset. Each session is customized to help you release what no longer serves and reconnect with your natural flow.',
                url: '#services',
                keywords: ['in person', 'crystals', 'meditation', 'intuitive guidance', 'sacred space']
            },
            {
                title: 'Remote Energy Healing',
                content: 'Energy knows no bounds. Remote sessions allow you to receive the same support and transformation from the comfort of your home.',
                url: '#services',
                keywords: ['remote', 'online', 'virtual', 'home', 'distance healing']
            },
            {
                title: 'Event Support',
                content: 'Elevate the atmosphere of your gathering with on-site energetic support. Whether it\'s a retreat, workshop, wedding, or community event.',
                url: '#services',
                keywords: ['events', 'retreat', 'workshop', 'wedding', 'gathering', 'ceremony']
            },
            {
                title: 'FAQ',
                content: 'Frequently asked questions about energy healing sessions, remote sessions, and event support.',
                url: '#faq',
                keywords: ['faq', 'questions', 'sessions', 'frequency', 'remote sessions', 'events']
            },
            {
                title: 'Contact',
                content: 'Get in touch to book your session or inquire about services.',
                url: '#contact',
                keywords: ['contact', 'book', 'session', 'inquire', 'appointment', 'reach out']
            }
        ];

        // Add content from actual page elements
        document.querySelectorAll('section').forEach(section => {
            const title = section.querySelector('h1, h2, h3')?.textContent?.trim() || '';
            const content = section.textContent?.trim().substring(0, 200) || '';
            const id = section.getAttribute('id');
            
            if (title && id) {
                sections.push({
                    title: title,
                    content: content,
                    url: `#${id}`,
                    keywords: [title.toLowerCase(), ...content.toLowerCase().split(' ').slice(0, 10)]
                });
            }
        });

        this.searchIndex = sections;
    }

    search(query) {
        if (!query.trim()) return [];

        const searchTerm = query.toLowerCase();
        const results = [];

        this.searchIndex.forEach(item => {
            let score = 0;
            
            // Title match
            if (item.title.toLowerCase().includes(searchTerm)) {
                score += 10;
            }
            
            // Content match
            if (item.content.toLowerCase().includes(searchTerm)) {
                score += 5;
            }
            
            // Keyword match
            item.keywords.forEach(keyword => {
                if (keyword.includes(searchTerm)) {
                    score += 3;
                }
            });

            if (score > 0) {
                // Create highlighted text
                const highlightedContent = this.highlightText(item.content, searchTerm);
                results.push({
                    ...item,
                    score,
                    highlightedContent
                });
            }
        });

        return results.sort((a, b) => b.score - a.score).slice(0, 5);
    }

    highlightText(text, searchTerm) {
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        return text.replace(regex, '<span class="search-highlight">$1</span>');
    }

    displayResults(results, containerId) {
        const container = document.getElementById(containerId);
        
        if (results.length === 0) {
            container.innerHTML = '<div class="search-result-item">No results found</div>';
        } else {
            container.innerHTML = results.map(result => `
                <div class="search-result-item" data-url="${result.url}">
                    <div class="font-semibold text-gold">${result.title}</div>
                    <div class="text-sm text-gray-600 mt-1">${result.highlightedContent.substring(0, 100)}...</div>
                </div>
            `).join('');
        }

        container.classList.add('active');

        // Add click handlers
        container.querySelectorAll('.search-result-item').forEach(item => {
            if (item.dataset.url) {
                item.addEventListener('click', () => {
                    const url = item.dataset.url;
                    window.location.href = url;
                    this.closeAllResults();
                });
            }
        });
    }

    closeAllResults() {
        document.querySelectorAll('.search-results').forEach(results => {
            results.classList.remove('active');
        });
    }

    setupEventListeners() {
        // Desktop search
        const desktopInput = document.getElementById('desktop-search');
        const desktopResults = document.getElementById('desktop-search-results');
        
        if (desktopInput) {
            desktopInput.addEventListener('input', (e) => {
                const results = this.search(e.target.value);
                this.displayResults(results, 'desktop-search-results');
            });

            desktopInput.addEventListener('focus', (e) => {
                if (e.target.value.trim()) {
                    const results = this.search(e.target.value);
                    this.displayResults(results, 'desktop-search-results');
                }
            });
        }

        // Mobile search
        const mobileInput = document.getElementById('mobile-search');
        const mobileResults = document.getElementById('mobile-search-results');
        
        if (mobileInput) {
            mobileInput.addEventListener('input', (e) => {
                const results = this.search(e.target.value);
                this.displayResults(results, 'mobile-search-results');
            });

            mobileInput.addEventListener('focus', (e) => {
                if (e.target.value.trim()) {
                    const results = this.search(e.target.value);
                    this.displayResults(results, 'mobile-search-results');
                }
            });
        }

        // Close results when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container') && !e.target.closest('.mobile-search-container')) {
                this.closeAllResults();
            }
        });

        // Handle search button clicks
        const desktopBtn = document.getElementById('desktop-search-btn');
        const mobileBtn = document.getElementById('mobile-search-btn');

        if (desktopBtn) {
            desktopBtn.addEventListener('click', () => {
                const query = desktopInput.value;
                if (query.trim()) {
                    const results = this.search(query);
                    this.displayResults(results, 'desktop-search-results');
                }
            });
        }

        if (mobileBtn) {
            mobileBtn.addEventListener('click', () => {
                const query = mobileInput.value;
                if (query.trim()) {
                    const results = this.search(query);
                    this.displayResults(results, 'mobile-search-results');
                }
            });
        }

        // Handle Enter key
        [desktopInput, mobileInput].forEach(input => {
            if (input) {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        const results = this.search(e.target.value);
                        if (results.length > 0) {
                            window.location.href = results[0].url;
                            this.closeAllResults();
                        }
                    }
                });
            }
        });
    }
}

// Handle form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Create email body
            let emailBody = `Contact Enquiry from Energetic Alchemy Website:\n\n`;
            emailBody += `Name: ${data.name}\n`;
            emailBody += `Email: ${data.email}\n`;
            emailBody += `Subject: ${data.subject}\n`;
            emailBody += `Message: ${data.message}\n`;
            
            // Create Gmail compose link
            const subject = encodeURIComponent(`Website Enquiry: ${data.subject}`);
            const body = encodeURIComponent(emailBody);
            const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=authenticalycoaching@gmail.com&su=${subject}&body=${body}`;
            
            // Detect if user is on mobile
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            // Create mailto link for better mobile compatibility
            const mailtoLink = `mailto:authenticalycoaching@gmail.com?subject=${subject}&body=${body}`;
            
            if (isMobile) {
                // On mobile, use mailto which works more reliably
                window.location.href = mailtoLink;
                
                // Also try to open Gmail web as backup after a short delay
                setTimeout(() => {
                    window.open(gmailLink, '_blank');
                }, 1000);
            } else {
                // Desktop: Try Gmail web first, fallback to mailto
                try {
                    window.open(gmailLink, '_blank');
                } catch (error) {
                    window.location.href = mailtoLink;
                }
            }
            
            // Show success message with mobile-friendly text
            const successMessage = isMobile 
                ? 'Thank you for your enquiry! Your default email app will open with the details pre-filled. If it doesn\'t open automatically, please check for a new browser tab with Gmail.'
                : 'Thank you for your enquiry! Gmail will open in a new tab with your details pre-filled. Please review and send the email to complete your enquiry.';
            
            alert(successMessage);
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Initialize search when DOM is loaded
    new WebsiteSearch();
    feather.replace(); // Reinitialize feather icons for new elements

