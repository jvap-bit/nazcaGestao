const passwordInput = document.getElementById('registerPassword');
const passwordStrengthBar = document.getElementById('passwordStrength');
const strengthBarElement = passwordStrengthBar.querySelector('.password-strength-bar');

passwordInput.addEventListener('input', (e) => {
    const password = e.target.value;

    if (password.length === 0) {
        passwordStrengthBar.classList.remove('active');
        return;
    }

    passwordStrengthBar.classList.add('active');

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;

    strengthBarElement.classList.remove('weak', 'medium', 'strong');

    if (strength <= 2) {
        strengthBarElement.classList.add('weak');
    } else if (strength === 3) {
        strengthBarElement.classList.add('medium');
    } else {
        strengthBarElement.classList.add('strong');
    }
});