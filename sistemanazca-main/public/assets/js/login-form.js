const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    console.log('Login attempt:', { email, password });

    setTimeout(() => {
        alert('Login realizado com sucesso!');
        window.location.href = 'index.html';
    }, 500);
});