// Components JavaScript for Lipetsk Library Website

// Dropdown components
class Dropdown {
    constructor(selector) {
        this.dropdowns = document.querySelectorAll(selector);
        this.init();
    }
    
    init() {
        this.dropdowns.forEach(dropdown => {
            const trigger = dropdown.querySelector('.nav-link');
            const content = dropdown.querySelector('.dropdown-content');
            
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleDropdown(dropdown);
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target)) {
                    this.closeDropdown(dropdown);
                }
            });
        });
    }
    
    toggleDropdown(dropdown) {
        const isOpen = dropdown.classList.contains('open');
        
        // Close all other dropdowns
        this.closeAllDropdowns();
        
        if (!isOpen) {
            dropdown.classList.add('open');
        }
    }
    
    closeDropdown(dropdown) {
        dropdown.classList.remove('open');
    }
    
    closeAllDropdowns() {
        this.dropdowns.forEach(dropdown => {
            this.closeDropdown(dropdown);
        });
    }
}

// Search component
class SearchComponent {
    constructor() {
        this.searchBox = document.querySelector('.search-box');
        if (this.searchBox) {
            this.init();
        }
    }
    
    init() {
        this.input = this.searchBox.querySelector('input');
        this.button = this.searchBox.querySelector('.search-btn');
        
        this.button.addEventListener('click', () => this.search());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.search();
        });
        
        // Add search suggestions
        this.setupSuggestions();
    }
    
    search() {
        const query = this.input.value.trim();
        if (query) {
            // Redirect to search results
            window.location.href = `pages/catalog.html?search=${encodeURIComponent(query)}`;
        }
    }
    
    setupSuggestions() {
        // This would typically fetch from an API
        const suggestions = [
            'Детские книги',
            'Фэнтези',
            'Приключения',
            'Научная литература',
            'Краеведение'
        ];
        
        // Create suggestions dropdown
        this.suggestions = document.createElement('div');
        this.suggestions.className = 'search-suggestions';
        this.searchBox.appendChild(this.suggestions);
        
        this.input.addEventListener('input', () => this.showSuggestions());
        this.input.addEventListener('focus', () => this.showSuggestions());
        
        document.addEventListener('click', (e) => {
            if (!this.searchBox.contains(e.target)) {
                this.hideSuggestions();
            }
        });
    }
    
    showSuggestions() {
        const query = this.input.value.toLowerCase();
        const filtered = suggestions.filter(s => s.toLowerCase().includes(query));
        
        this.suggestions.innerHTML = filtered.map(s => 
            `<div class="suggestion-item">${s}</div>`
        ).join('');
        
        this.suggestions.classList.add('active');
        
        // Add click handlers for suggestions
        this.suggestions.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                this.input.value = item.textContent;
                this.hideSuggestions();
                this.search();
            });
        });
    }
    
    hideSuggestions() {
        this.suggestions.classList.remove('active');
    }
}

// Event card component
class EventCard {
    constructor(cardElement) {
        this.card = cardElement;
        this.init();
    }
    
    init() {
        this.card.addEventListener('click', () => this.handleClick());
        
        // Add hover effects
        this.card.addEventListener('mouseenter', () => this.addHoverEffects());
        this.card.addEventListener('mouseleave', () => this.removeHoverEffects());
    }
    
    handleClick() {
        // Navigate to event details
        const eventId = this.card.dataset.eventId;
        if (eventId) {
            window.location.href = `pages/event-details.html?id=${eventId}`;
        }
    }
    
    addHoverEffects() {
        this.card.style.transform = 'translateY(-5px)';
        this.card.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
    }
    
    removeHoverEffects() {
        this.card.style.transform = 'translateY(0)';
        this.card.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dropdowns
    new Dropdown('.dropdown');
    
    // Initialize search component
    new SearchComponent();
    
    // Initialize event cards
    document.querySelectorAll('.event-card').forEach(card => {
        new EventCard(card);
    });
    
    // Initialize news cards
    document.querySelectorAll('.news-card').forEach(card => {
        card.addEventListener('click', function() {
            window.location.href = this.querySelector('a').href;
        });
    });
});

// Export components for use in other modules
window.LipetskLibraryComponents = {
    Dropdown,
    SearchComponent,
    EventCard
};