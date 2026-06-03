const tabs = document.querySelectorAll('.auth-tab');
const formSections = document.querySelectorAll('.form-section');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.getAttribute('data-tab');

        tabs.forEach(t => t.classList.remove('active'));
        formSections.forEach(section => section.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

const backToLogin = document.getElementById('backToLogin');

if (backToLogin) {
    backToLogin.addEventListener('click', () => {
        document.querySelector('[data-tab="login"]').click();
    });
}