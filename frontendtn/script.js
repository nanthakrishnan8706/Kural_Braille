document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const remember = rememberCheckbox.checked;

        // Basic validation
        if (!email || !password) {
            showMessage('Please fill in all fields', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }

        // Simulate login process
        showMessage('Signing in...', 'info');
        
        // Here you would typically make an API call to your backend
        setTimeout(() => {
            // Simulate successful login
            showMessage('Login successful! Redirecting...', 'success');
            
            // Store login state if remember me is checked
            if (remember) {
                localStorage.setItem('rememberLogin', 'true');
                localStorage.setItem('userEmail', email);
            }
            
            // Redirect after successful login (replace with your actual redirect)
            setTimeout(() => {
                console.log('Redirecting to dashboard...');
                window.location.href = 'dashboard.html';
            }, 1500);
        }, 1000);
    });

    // Check if user should be remembered
    if (localStorage.getItem('rememberLogin') === 'true') {
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            emailInput.value = savedEmail;
            rememberCheckbox.checked = true;
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        // Add styles for the message
        messageDiv.style.cssText = `
            padding: 12px;
            margin-bottom: 20px;
            border-radius: 6px;
            font-size: 14px;
            text-align: center;
            ${type === 'error' ? 'background-color: #fee; color: #c33; border: 1px solid #fcc;' : ''}
            ${type === 'success' ? 'background-color: #efe; color: #363; border: 1px solid #cfc;' : ''}
            ${type === 'info' ? 'background-color: #eef; color: #336; border: 1px solid #ccf;' : ''}
        `;

        // Insert message at the top of the form
        loginForm.insertBefore(messageDiv, loginForm.firstChild);

        // Auto-remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
});