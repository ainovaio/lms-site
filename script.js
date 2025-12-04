// script.js

// Hide loader when page loads
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1000);
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// Profile dropdown toggle
const profileMenu = document.querySelector('.profile-menu');
const profileDropdown = document.getElementById('profileDropdown');

if (profileMenu && profileDropdown) {
    profileMenu.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('active');
        // Close notifications if open
        const notificationsDropdown = document.getElementById('notificationsDropdown');
        if (notificationsDropdown) {
            notificationsDropdown.classList.remove('active');
        }
    });

    document.addEventListener('click', () => {
        profileDropdown.classList.remove('active');
    });

    profileDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// Notifications dropdown toggle
const notificationBtn = document.getElementById('notificationBtn');
const notificationsDropdown = document.getElementById('notificationsDropdown');

if (notificationBtn && notificationsDropdown) {
    notificationBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationsDropdown.classList.toggle('active');
        // Close profile dropdown if open
        if (profileDropdown) {
            profileDropdown.classList.remove('active');
        }
    });

    document.addEventListener('click', () => {
        notificationsDropdown.classList.remove('active');
    });

    notificationsDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Mark all as read
    const markReadBtn = notificationsDropdown.querySelector('.mark-read-btn');
    if (markReadBtn) {
        markReadBtn.addEventListener('click', () => {
            const unreadItems = notificationsDropdown.querySelectorAll('.notification-item.unread');
            unreadItems.forEach(item => {
                item.classList.remove('unread');
            });
            const badge = document.querySelector('.notification-badge');
            if (badge) {
                badge.textContent = '0';
                badge.style.display = 'none';
            }
            showNotification('All notifications marked as read', 'success');
        });
    }

    // Close individual notifications
    const closeButtons = notificationsDropdown.querySelectorAll('.notification-close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const notificationItem = btn.closest('.notification-item');
            notificationItem.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                notificationItem.remove();
                // Update badge count
                const remainingUnread = notificationsDropdown.querySelectorAll('.notification-item.unread').length;
                const badge = document.querySelector('.notification-badge');
                if (badge) {
                    badge.textContent = remainingUnread;
                    if (remainingUnread === 0) {
                        badge.style.display = 'none';
                    }
                }
            }, 300);
        });
    });
}

// Logout functionality
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            showNotification('Logging out...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }
    });
}

// Calendar functionality
function generateCalendar() {
    const calendar = document.getElementById('calendar');
    if (!calendar) return;

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    
    const monthElement = document.getElementById('currentMonth');
    if (monthElement) {
        monthElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }
    
    calendar.innerHTML = '';
    
    // Add day headers
    const dayHeaders = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    dayHeaders.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day header';
        dayHeader.textContent = day;
        calendar.appendChild(dayHeader);
    });
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day';
        calendar.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day date';
        dayElement.textContent = day;
        
        if (day === today.getDate() && currentMonth === today.getMonth()) {
            dayElement.classList.add('today');
        }
        
        // Add has-event class to some random days for demo
        if ([5, 12, 18, 24, 30].includes(day)) {
            dayElement.classList.add('has-event');
        }
        
        calendar.appendChild(dayElement);
    }
}

// Chart.js for Hours Spent
function createHoursChart() {
    const canvas = document.getElementById('hoursChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [
            {
                label: 'Study',
                data: [45, 32, 60, 40, 20],
                backgroundColor: '#10B981',
                borderRadius: 8,
                barThickness: 30
            },
            {
                label: 'Online Test',
                data: [20, 28, 25, 32, 15],
                backgroundColor: '#D1FAE5',
                borderRadius: 8,
                barThickness: 30
            }
        ]
    };

    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1F2937',
                    padding: 12,
                    titleColor: '#F9FAFB',
                    bodyColor: '#F9FAFB',
                    borderColor: '#374151',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + ' Hr';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + ' Hr';
                        },
                        color: '#6B7280',
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: '#E5E7EB',
                        drawBorder: false
                    },
                    border: {
                        display: false
                    }
                },
                x: {
                    ticks: {
                        color: '#6B7280',
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    }
                }
            }
        }
    };

    // Check if Chart.js is loaded
    if (typeof Chart !== 'undefined') {
        new Chart(ctx, config);
    }
}

// Animated counter for stats
function animateCounter(element, target, duration = 1000) {
    if (!element) return;
    
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// File upload functionality
function initFileUpload() {
    const uploadArea = document.querySelector('.upload-area');
    if (!uploadArea) return;

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.multiple = true;
    fileInput.style.display = 'none';
    uploadArea.appendChild(fileInput);

    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#10B981';
        uploadArea.style.backgroundColor = '#D1FAE5';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#D1D5DB';
        uploadArea.style.backgroundColor = 'transparent';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#D1D5DB';
        uploadArea.style.backgroundColor = 'transparent';
        
        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
}

function handleFiles(files) {
    console.log('Files selected:', files.length);
    // Handle file upload logic here
}

// Chat functionality
function initChat() {
    const chatInput = document.querySelector('.chat-input input');
    const chatSendBtn = document.querySelector('.chat-input button');
    const chatMessages = document.querySelector('.chat-messages');

    if (!chatInput || !chatSendBtn || !chatMessages) return;

    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        messageElement.innerHTML = `
            <img src="profile.webp" alt="User" class="message-avatar">
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">You</span>
                    <span class="message-time">Just now</span>
                </div>
                <div class="message-text">${message}</div>
            </div>
        `;

        chatMessages.appendChild(messageElement);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Filter functionality for courses
function initCourseFilters() {
    const filterChips = document.querySelectorAll('.filter-chip');
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            // Add filter logic here
        });
    });
}

// Search functionality
function initSearch() {
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            // Add search logic here
            console.log('Searching for:', query);
        });
    }
}

// Todo list functionality
function initTodoList() {
    const todoCheckboxes = document.querySelectorAll('.todo-item input[type="checkbox"]');
    
    todoCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const todoItem = e.target.closest('.todo-item');
            if (e.target.checked) {
                todoItem.style.opacity = '0.6';
            } else {
                todoItem.style.opacity = '1';
            }
        });
    });
}

// Notification functionality
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Settings toggle functionality
function initSettings() {
    const toggles = document.querySelectorAll('.toggle-switch input');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const setting = e.target.id;
            const value = e.target.checked;
            console.log(`Setting ${setting} changed to ${value}`);
            showNotification(`Settings updated successfully`);
        });
    });
}

// Assignment submission
function initAssignmentSubmission() {
    const submitButtons = document.querySelectorAll('.assignment-card .btn-primary');
    
    submitButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.assignment-card');
            const title = card.querySelector('.assignment-title').textContent;
            showNotification(`Opening submission form for: ${title}`);
        });
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    generateCalendar();
    createHoursChart();
    initFileUpload();
    initChat();
    initCourseFilters();
    initSearch();
    initTodoList();
    initSettings();
    initAssignmentSubmission();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Active nav item highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('href') === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});