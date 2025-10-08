// Personal Cabinet Functionality
class PersonalCabinet {
    constructor() {
        this.currentUser = this.getCurrentUser();
        this.init();
    }
    
    init() {
        if (!this.currentUser) {
            window.location.href = 'login.html';
            return;
        }
        
        this.setupEventListeners();
        this.loadUserData();
        this.setupBookActions();
    }
    
    getCurrentUser() {
        // Check if user is logged in
        if (window.LipetskLibraryAuth && window.LipetskLibraryAuth.isLoggedIn()) {
            return window.LipetskLibraryAuth.getCurrentUser();
        }
        
        // Fallback to localStorage
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    }
    
    setupEventListeners() {
        // Handlers for extend book buttons
        document.querySelectorAll('.book-actions .btn-primary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookItem = e.target.closest('.book-item');
                this.extendBook(bookItem);
            });
        });
        
        // Handlers for cancel reservation
        document.querySelectorAll('.book-actions .btn-secondary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookItem = e.target.closest('.book-item');
                this.cancelReservation(bookItem);
            });
        });
        
        // Handlers for cancel event registration
        document.querySelectorAll('.event-status .btn-secondary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const eventItem = e.target.closest('.event-item');
                this.cancelEventRegistration(eventItem);
            });
        });
        
        // Review buttons
        document.querySelectorAll('.btn-link').forEach(btn => {
            if (btn.textContent.includes('отзыв')) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showReviewModal(e.target.closest('.history-item'));
                });
            }
        });
    }
    
    loadUserData() {
        this.updateProfileInfo();
        this.updateStatistics();
        this.loadUserBooks();
        this.loadUserEvents();
    }
    
    updateProfileInfo() {
        const profileInfo = document.querySelector('.profile-info h2');
        const cardNumber = document.querySelector('.profile-info p');
        
        if (profileInfo) {
            profileInfo.textContent = this.currentUser.name;
        }
        if (cardNumber) {
            cardNumber.textContent = `Читательский билет: №${this.currentUser.cardNumber}`;
        }
    }
    
    updateStatistics() {
        // Update user statistics
        const stats = {
            booksRead: this.currentUser.booksRead || 24,
            eventsAttended: this.currentUser.eventsAttended || 8
        };
        
        document.querySelectorAll('.stat-number').forEach(stat => {
            const label = stat.nextElementSibling?.textContent;
            if (label?.includes('Прочитано')) {
                stat.textContent = stats.booksRead;
            } else if (label?.includes('Посещено')) {
                stat.textContent = stats.eventsAttended;
            }
        });
    }
    
    loadUserBooks() {
        // Mock user books data
        const userBooks = {
            current: [
                {
                    id: 1,
                    title: 'Гарри Поттер и узник Азкабана',
                    author: 'Дж.К. Роулинг',
                    dueDate: '2023-10-25',
                    daysLeft: 3
                },
                {
                    id: 2,
                    title: 'Приключения Тома Сойера',
                    author: 'Марк Твен',
                    dueDate: '2023-10-30',
                    daysLeft: 8
                },
                {
                    id: 3,
                    title: 'Волшебник Изумрудного города',
                    author: 'А.М. Волков',
                    dueDate: '2023-10-28',
                    daysLeft: 6
                }
            ],
            reserved: [
                {
                    id: 4,
                    title: 'Хоббит, или Туда и обратно',
                    author: 'Дж.Р.Р. Толкин',
                    availableFrom: '2023-10-20',
                    queue: 0
                },
                {
                    id: 5,
                    title: 'Маленький принц',
                    author: 'Антуан де Сент-Экзюпери',
                    availableFrom: null,
                    queue: 2
                }
            ]
        };
        
        this.displayBooks(userBooks);
    }
    
    loadUserEvents() {
        // Mock user events data
        const userEvents = [
            {
                id: 1,
                title: 'Встреча с детским писателем',
                description: 'Биографический портрет к 136-летию со дня рождения Н.А. Бунина',
                date: '2023-10-15',
                time: '13:00',
                location: 'ул. Неделина, д. 3б',
                status: 'confirmed'
            },
            {
                id: 2,
                title: 'Мастер-класс по изготовлению записных книжек',
                description: 'Создай свою уникальную книгу',
                date: '2023-10-22',
                time: '11:00',
                location: 'ул. Неделина, д. 3б',
                status: 'confirmed'
            }
        ];
        
        this.displayEvents(userEvents);
    }
    
    displayBooks(books) {
        // This would be implemented to display books in the UI
        console.log('Displaying books:', books);
    }
    
    displayEvents(events) {
        // This would be implemented to display events in the UI
        console.log('Displaying events:', events);
    }
    
    extendBook(bookItem) {
        const bookTitle = bookItem.querySelector('h3')?.textContent;
        
        if (!bookTitle) return;
        
        // Show confirmation
        if (confirm(`Продлить книгу "${bookTitle}" на 14 дней?`)) {
            // Simulate API request
            this.showLoading(bookItem);
            
            setTimeout(() => {
                this.hideLoading(bookItem);
                this.showNotification(`Книга "${bookTitle}" успешно продлена до 08.11.2023`, 'success');
                
                // Update due date
                const dueDate = bookItem.querySelector('.due-date');
                const daysLeft = bookItem.querySelector('.days-left');
                
                if (dueDate) {
                    dueDate.innerHTML = '<i class="fas fa-clock"></i> Вернуть до: 08.11.2023';
                }
                if (daysLeft) {
                    daysLeft.textContent = 'Осталось 14 дней';
                    daysLeft.className = 'days-left';
                }
                
                // Disable extend button
                const extendBtn = bookItem.querySelector('.btn-primary');
                if (extendBtn) {
                    extendBtn.disabled = true;
                    extendBtn.textContent = 'Продлено';
                }
            }, 1500);
        }
    }
    
    cancelReservation(bookItem) {
        const bookTitle = bookItem.querySelector('h3')?.textContent;
        
        if (!bookTitle) return;
        
        if (confirm(`Отменить бронирование книги "${bookTitle}"?`)) {
            this.showLoading(bookItem);
            
            setTimeout(() => {
                bookItem.style.opacity = '0.5';
                setTimeout(() => {
                    bookItem.remove();
                    this.updateBookCounts();
                    this.showNotification(`Бронирование книги "${bookTitle}" отменено`, 'info');
                }, 500);
            }, 1000);
        }
    }
    
    cancelEventRegistration(eventItem) {
        const eventTitle = eventItem.querySelector('h3')?.textContent;
        
        if (!eventTitle) return;
        
        if (confirm(`Отменить регистрацию на мероприятие "${eventTitle}"?`)) {
            this.showLoading(eventItem);
            
            setTimeout(() => {
                eventItem.style.opacity = '0.5';
                setTimeout(() => {
                    eventItem.remove();
                    this.updateEventCounts();
                    this.showNotification(`Регистрация на мероприятие отменена`, 'info');
                }, 500);
            }, 1000);
        }
    }
    
    showReviewModal(historyItem) {
        const bookTitle = historyItem.querySelector('h4')?.textContent;
        const modal = document.createElement('div');
        modal.className = 'review-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Написать отзыв о книге</h3>
                <p>"${bookTitle}"</p>
                <div class="rating-stars">
                    <i class="far fa-star" data-rating="1"></i>
                    <i class="far fa-star" data-rating="2"></i>
                    <i class="far fa-star" data-rating="3"></i>
                    <i class="far fa-star" data-rating="4"></i>
                    <i class="far fa-star" data-rating="5"></i>
                </div>
                <textarea placeholder="Ваш отзыв..." rows="4"></textarea>
                <div class="modal-actions">
                    <button class="btn btn-secondary cancel-btn">Отмена</button>
                    <button class="btn btn-primary submit-btn">Отправить</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
        `;
        
        // Add event listeners
        const stars = modal.querySelectorAll('.rating-stars i');
        let rating = 0;
        
        stars.forEach(star => {
            star.addEventListener('click', () => {
                rating = parseInt(star.dataset.rating);
                stars.forEach((s, index) => {
                    if (index < rating) {
                        s.className = 'fas fa-star';
                    } else {
                        s.className = 'far fa-star';
                    }
                });
            });
        });
        
        modal.querySelector('.cancel-btn').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.submit-btn').addEventListener('click', () => {
            const reviewText = modal.querySelector('textarea').value;
            if (rating > 0) {
                this.showNotification('Отзыв отправлен! Спасибо за ваше мнение.', 'success');
                modal.remove();
            } else {
                this.showNotification('Пожалуйста, поставьте оценку', 'error');
            }
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
    
    showLoading(element) {
        const button = element.querySelector('button');
        if (button) {
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            button.disabled = true;
            
            // Save original text for restoration
            button.dataset.originalText = originalText;
        }
    }
    
    hideLoading(element) {
        const button = element.querySelector('button');
        if (button && button.dataset.originalText) {
            button.innerHTML = button.dataset.originalText;
            button.disabled = false;
        }
    }
    
    updateBookCounts() {
        const currentBooks = document.querySelectorAll('.book-item.current').length;
        const reservedBooks = document.querySelectorAll('.book-item.reserved').length;
        
        document.querySelectorAll('.badge').forEach(badge => {
            const section = badge.closest('.section-header');
            if (section) {
                const title = section.querySelector('h2')?.textContent;
                if (title?.includes('Текущие')) {
                    badge.textContent = `${currentBooks} книг${this.getPlural(currentBooks)}`;
                } else if (title?.includes('Забронированные')) {
                    badge.textContent = `${reservedBooks} книг${this.getPlural(reservedBooks)}`;
                }
            }
        });
    }
    
    updateEventCounts() {
        const eventsCount = document.querySelectorAll('.event-item.registered').length;
        const badge = document.querySelector('#events + .section-header .badge');
        if (badge) {
            badge.textContent = `${eventsCount} мероприятий${this.getPlural(eventsCount)}`;
        }
    }
    
    getPlural(number) {
        return number % 10 === 1 && number % 100 !== 11 ? '' : 
               number % 10 >= 2 && number % 10 <= 4 && (number % 100 < 10 || number % 100 >= 20) ? 'и' : 'ий';
    }
    
    showNotification(message, type = 'info') {
        if (window.LipetskLibrary && window.LipetskLibrary.showNotification) {
            window.LipetskLibrary.showNotification(message, type);
        } else if (window.LipetskLibraryAuth) {
            window.LipetskLibraryAuth.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize personal cabinet
document.addEventListener('DOMContentLoaded', function() {
    new PersonalCabinet();
});