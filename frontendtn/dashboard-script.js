document.addEventListener('DOMContentLoaded', function() {
    // Existing code...
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.getElementById('validation-section').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Initialize terminal button functionality
    const initializeBtn = document.querySelector('.initialize-btn');
    
    if (initializeBtn) {
        initializeBtn.addEventListener('click', function() {
            // Add loading state
            const btnText = this.querySelector('.btn-text');
            const btnDot = this.querySelector('.btn-dot');
            
            btnText.textContent = 'INITIALIZING...';
            btnDot.style.animation = 'pulse 0.5s ease-in-out infinite';
            
            // Simulate initialization process
            setTimeout(() => {
                btnText.textContent = 'TERMINAL READY';
                btnDot.textContent = '✓';
                btnDot.style.animation = 'none';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    btnText.textContent = 'INITIALIZE TERMINAL';
                    btnDot.textContent = '●';
                    btnDot.style.animation = 'pulse 2s ease-in-out infinite';
                }, 2000);
            }, 2000);
        });
    }

    // Simple fade-in animation for sections as they come into view
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    const validationSection = document.getElementById('validation-section');
    const patentSection = document.getElementById('patent-section');
    
    if (validationSection) observer.observe(validationSection);
    if (patentSection) observer.observe(patentSection);

    // Dropdown functionality
    const navTitle = document.getElementById('navTitle');
    const dropdownMenu = document.getElementById('dropdownMenu');

    if (navTitle && dropdownMenu) {
        navTitle.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            dropdownMenu.classList.remove('show');
        });

        dropdownMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
});

// Modal functions
function openProfile() {
    document.getElementById('profileModal').style.display = 'block';
    document.getElementById('dropdownMenu').classList.remove('show');
}

function openSettings() {
    document.getElementById('settingsModal').style.display = 'block';
    document.getElementById('dropdownMenu').classList.remove('show');
}

function logout() {
    if (confirm('Are you sure you want to log out?')) {
        window.location.href = 'company.html';
    }
    document.getElementById('dropdownMenu').classList.remove('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function editProfile() {
    const usernameInput = document.getElementById('username');
    if (usernameInput.readOnly) {
        usernameInput.readOnly = false;
        usernameInput.focus();
        event.target.textContent = 'Save';
    } else {
        usernameInput.readOnly = true;
        event.target.textContent = 'Edit';
    }
}

function saveProfile() {
    // Save profile logic here
    alert('Profile saved successfully!');
    closeModal('profileModal');
}

function setTheme(theme) {
    const darkBtn = document.getElementById('darkTheme');
    const lightBtn = document.getElementById('lightTheme');
    
    if (theme === 'dark') {
        document.body.classList.remove('light-theme');
        darkBtn.classList.add('active');
        lightBtn.classList.remove('active');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.add('light-theme');
        lightBtn.classList.add('active');
        darkBtn.classList.remove('active');
        localStorage.setItem('theme', 'light');
    }
}

function saveSettings() {
    // Save settings logic here
    alert('Settings saved successfully!');
    closeModal('settingsModal');
}

// Load saved theme on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        setTheme('light');
    }
});