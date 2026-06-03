const registerForm = document.getElementById('registerForm');
const successMessage = document.getElementById('successMessage');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    document.querySelectorAll('.error-message').forEach(msg => {
        msg.classList.remove('show');
    });

    document.querySelectorAll('input').forEach(input => {
        input.classList.remove('input-error');
    });

    const formData = new FormData(registerForm);

    const data = {
        cargo: formData.get('cargo'),
        name: formData.get('name'),
        email: formData.get('email'),
        matricula: formData.get('matricula'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        agreeTerms: formData.get('agreeTerms'),
    };

    let isValid = true;
    const errors = {};

    if (!data.name || data.name.length < 3) {
        errors.name = 'Nome deve ter pelo menos 3 caracteres';
        isValid = false;
    }

    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.email = 'E-mail inválido';
        isValid = false;
    }

    if (!data.matricula || data.matricula.length < 3) {
        errors.matricula = 'Matrícula inválida';
        isValid = false;
    }

    if (!data.password || data.password.length < 8) {
        errors.password = 'Senha deve ter pelo menos 8 caracteres';
        isValid = false;
    }

    if (data.password !== data.confirmPassword) {
        errors.confirmPassword = 'As senhas não correspondem';
        isValid = false;
    }

    if (!data.agreeTerms) {
        errors.agreeTerms = 'Você deve concordar com os termos';
        isValid = false;
    }

    if (!isValid) {
        Object.keys(errors).forEach(field => {
            const input = document.querySelector(`input[name="${field}"]`);

            if (input) {
                input.classList.add('input-error');

                const errorElement = input.parentElement.querySelector('.error-message');

                if (errorElement) {
                    errorElement.textContent = errors[field];
                    errorElement.classList.add('show');
                }
            }
        });

        return;
    }

    successMessage.classList.add('show');

    console.log('Conta criada:', data);

    setTimeout(() => {
        registerForm.reset();

        document.getElementById('passwordStrength').classList.remove('active');

        successMessage.classList.remove('show');

        window.location.href = 'index.html';
    }, 1500);
});