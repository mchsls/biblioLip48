// Authentication System for Library
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('libraryUsers')) || [];
        this.init();
    }

    init() {
        // Check for saved user
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        }

        // Initialize forms
        this.initLoginForm();
        this.initRegisterForm();
        this.initLogout();
    }

    initLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('loginEmail');
                const password = document.getElementById('loginPassword');
                
                if (email && password) {
                    this.login(email.value, password.value);
                }
            });
        }
    }

    initRegisterForm() {
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.register({
                    name: document.getElementById('registerName')?.value,
                    email: document.getElementById('registerEmail')?.value,
                    cardNumber: document.getElementById('registerCard')?.value,
                    password: document.getElementById('registerPassword')?.value,
                    confirmPassword: document.getElementById('registerConfirmPassword')?.value,
                    age: document.getElementById('registerAge')?.value,
                    phone: document.getElementById('registerPhone')?.value
                });
            });
        }
    }

    initLogout() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('logout') || 
                e.target.closest('.logout')) {
                e.preventDefault();
                this.logout();
            }
        });
    }

    login(identifier, password) {
        // Find user by email or card number
        const user = this.users.find(u => 
            (u.email === identifier || u.cardNumber === identifier) && 
            u.password === password
        );

        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.showNotification('Вход выполнен успешно!', 'success');
            this.updateUI();
            
            // Redirect to main page
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 1000);
        } else {
            this.showNotification('Неверный email/номер билета или пароль', 'error');
        }
    }

    register(userData) {
        // Validate passwords
        if (userData.password !== userData.confirmPassword) {
            this.showNotification('Пароли не совпадают', 'error');
            return;
        }

        // Check if user already exists
        const existingUser = this.users.find(u => 
            u.email === userData.email || u.cardNumber === userData.cardNumber
        );

        if (existingUser) {
            this.showNotification('Пользователь с таким email или номером билета уже существует', 'error');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            cardNumber: userData.cardNumber,
            password: userData.password,
            age: userData.age,
            phone: userData.phone,
            memberSince: new Date().getFullYear(),
            booksRead: 0,
            eventsAttended: 0
        };

        this.users.push(newUser);
        localStorage.setItem('libraryUsers', JSON.stringify(this.users));
        
        this.showNotification('Регистрация прошла успешно! Теперь вы можете войти.', 'success');
        
        // Redirect to login page
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        this.showNotification('Вы вышли из системы', 'info');
        
        // Redirect to main page
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1000);
    }

    updateUI() {
        const userBtn = document.querySelector('.user-btn');
        const userMenu = document.querySelector('.user-menu');
        
        if (this.currentUser && userBtn) {
            // User is logged in
            userBtn.innerHTML = `<i class="fas fa-user"></i> ${this.currentUser.name}`;
            
            // Update user menu
            if (userMenu) {
                userMenu.innerHTML = `
                    <button class="user-btn">
                        <i class="fas fa-user"></i>
                        ${this.currentUser.name}
                    </button>
                    <div class="dropdown-menu">
                        <a href="pages/personal.html">Мой профиль</a>
                        <a href="pages/personal.html#books">Мои книги</a>
                        <a href="pages/personal.html#events">Мои мероприятия</a>
                        <a href="#" class="logout">Выйти</a>
                    </div>
                `;
            }
        } else if (userBtn) {
            // User is not logged in
            userBtn.innerHTML = '<i class="fas fa-user"></i> Личный кабинет';
            
            if (userMenu) {
                userMenu.innerHTML = `
                    <button class="user-btn">
                        <i class="fas fa-user"></i>
                        Личный кабинет
                    </button>
                    <div class="dropdown-menu">
                        <a href="pages/login.html">Войти</a>
                        <a href="pages/register.html">Зарегистрироваться</a>
                    </div>
                `;
            }
        }
    }

    showNotification(message, type = 'info') {
        if (window.LipetskLibrary && window.LipetskLibrary.showNotification) {
            window.LipetskLibrary.showNotification(message, type);
        } else {
            // Fallback notification
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                border-left: 4px solid ${type === 'success' ? '#4ECDC4' : type === 'error' ? '#FF6B6B' : '#6A5ACD'};
                transform: translateX(100%);
                transition: transform 0.3s ease;
            `;
            notification.innerHTML = `
                <div class="notification-content">
                    <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info'}"></i>
                    <span>${message}</span>
                </div>
            `;
            document.body.appendChild(notification);

            // Show notification
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);

            // Remove after 5 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 5000);
        }
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Initialize authentication system
const auth = new AuthSystem();

// Export for use in other modules
window.LipetskLibraryAuth = auth;