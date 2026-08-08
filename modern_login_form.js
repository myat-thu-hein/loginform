
document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('.form-input');
    const loginButton = document.querySelector('.login-button');

    // Add focus/blur effects
    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Add form submission handling
    document.querySelector('form').addEventListener('submit', function (e) {
        e.preventDefault();
        loginButton.textContent = 'Logging in...';
        loginButton.style.background = 'linear-gradient(135deg, #999 0%, #777 100%)';

        // Simulate login process
        setTimeout(() => {
            loginButton.textContent = 'Log in';
            loginButton.style.background = 'linear-gradient(135deg, #1a9999 0%, #14b8b8 100%)';
            alert('Login functionality would be implemented here!');
        }, 2000);
    });
});