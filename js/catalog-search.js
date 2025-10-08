// Catalog Search Functionality
class CatalogSearch {
    constructor() {
        this.searchInput = document.getElementById('catalog-search');
        this.searchType = document.getElementById('search-type');
        this.category = document.getElementById('category');
        this.year = document.getElementById('year');
        this.searchSubmit = document.querySelector('.search-submit');
        this.resultsSection = document.getElementById('searchResults');
        this.resultsGrid = document.getElementById('resultsGrid');
        this.resultsCount = document.getElementById('resultsCount');
        
        this.init();
    }
    
    init() {
        if (this.searchSubmit) {
            this.searchSubmit.addEventListener('click', () => this.performSearch());
        }
        
        if (this.searchInput) {
            this.searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });
        }
        
        // Mock data for demonstration
        this.mockBooks = [
            {
                id: 1,
                title: 'Приключения Незнайки',
                author: 'Носов Н.Н.',
                year: 2020,
                category: 'children',
                type: 'books',
                available: true,
                cover: '📚',
                description: 'Веселые приключения маленького человечка Незнайки и его друзей'
            },
            {
                id: 2,
                title: 'Волшебник Изумрудного города',
                author: 'Волков А.М.',
                year: 2019,
                category: 'children',
                type: 'books',
                available: true,
                cover: '📖',
                description: 'Увлекательное путешествие девочки Элли в волшебную страну'
            },
            {
                id: 3,
                title: 'Гарри Поттер и философский камень',
                author: 'Роулинг Дж.К.',
                year: 2021,
                category: 'teen',
                type: 'books',
                available: false,
                cover: '⚡',
                description: 'Первая книга о приключениях юного волшебника Гарри Поттера'
            },
            {
                id: 4,
                title: 'История Липецкого края',
                author: 'Иванов А.С.',
                year: 2018,
                category: 'education',
                type: 'local',
                available: true,
                cover: '🗺️',
                description: 'Краеведческое издание о истории и культуре Липецкой области'
            },
            {
                id: 5,
                title: 'Денискины рассказы',
                author: 'Драгунский В.Ю.',
                year: 2022,
                category: 'children',
                type: 'books',
                available: true,
                cover: '📘',
                description: 'Забавные истории из жизни мальчика Дениски Кораблева'
            },
            {
                id: 6,
                title: 'Тимур и его команда',
                author: 'Гайдар А.П.',
                year: 2020,
                category: 'teen',
                type: 'books',
                available: true,
                cover: '👦',
                description: 'Повесть о пионерах, помогающих семьям красноармейцев'
            }
        ];
    }
    
    performSearch() {
        const query = this.searchInput?.value.trim().toLowerCase() || '';
        const searchType = this.searchType?.value || 'all';
        const category = this.category?.value || 'all';
        const year = this.year?.value || 'all';
        
        if (!query) {
            this.showNotification('Введите поисковый запрос', 'warning');
            return;
        }
        
        // Show loading state
        if (this.searchSubmit) {
            this.searchSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Поиск...';
            this.searchSubmit.disabled = true;
        }
        
        // Simulate API call
        setTimeout(() => {
            const results = this.searchBooks(query, searchType, category, year);
            this.displayResults(results);
            
            // Reset button
            if (this.searchSubmit) {
                this.searchSubmit.innerHTML = '<i class="fas fa-search"></i> Найти';
                this.searchSubmit.disabled = false;
            }
        }, 1000);
    }
    
    searchBooks(query, searchType, category, year) {
        return this.mockBooks.filter(book => {
            const matchesQuery = book.title.toLowerCase().includes(query) || 
                               book.author.toLowerCase().includes(query) ||
                               book.description.toLowerCase().includes(query);
            const matchesType = searchType === 'all' || book.type === searchType;
            const matchesCategory = category === 'all' || book.category === category;
            const matchesYear = year === 'all' || book.year.toString() === year;
            
            return matchesQuery && matchesType && matchesCategory && matchesYear;
        });
    }
    
    displayResults(results) {
        if (!this.resultsCount || !this.resultsGrid || !this.resultsSection) return;
        
        this.resultsCount.textContent = results.length;
        
        if (results.length === 0) {
            this.resultsGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>Ничего не найдено</h3>
                    <p>Попробуйте изменить поисковый запрос или параметры фильтрации</p>
                </div>
            `;
        } else {
            this.resultsGrid.innerHTML = results.map(book => `
                <div class="book-card scroll-reveal">
                    <div class="book-cover">${book.cover}</div>
                    <div class="book-info">
                        <h3>${book.title}</h3>
                        <p class="book-author">${book.author}</p>
                        <p class="book-description">${book.description}</p>
                        <div class="book-meta">
                            <span>${book.year} год</span>
                            <span class="availability ${book.available ? 'available' : 'unavailable'}">
                                ${book.available ? 'В наличии' : 'Выдана'}
                            </span>
                        </div>
                    </div>
                    <div class="book-actions">
                        <button class="btn btn-primary btn-sm" ${!book.available ? 'disabled' : ''}>
                            ${book.available ? 'Забронировать' : 'Недоступно'}
                        </button>
                    </div>
                </div>
            `).join('');
            
            // Re-initialize scroll animations for new elements
            if (window.LipetskLibraryAnimations) {
                new window.LipetskLibraryAnimations.ScrollAnimations();
            }
        }
        
        this.resultsSection.style.display = 'block';
        this.resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    showNotification(message, type = 'info') {
        if (window.LipetskLibrary && window.LipetskLibrary.showNotification) {
            window.LipetskLibrary.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new CatalogSearch();
});