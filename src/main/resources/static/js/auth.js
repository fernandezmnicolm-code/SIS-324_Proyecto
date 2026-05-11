document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginSection = document.getElementById('login-section');
    const registerSection = document.getElementById('register-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const notification = document.getElementById('notification');

    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Navigation
    document.getElementById('show-register').addEventListener('click', (e) => {
        e.preventDefault();
        switchSection(loginSection, registerSection);
    });

    document.getElementById('show-login').addEventListener('click', (e) => {
        e.preventDefault();
        switchSection(registerSection, loginSection);
    });

    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('user');
        switchSection(dashboardSection, loginSection);
        showNotification('Sesión cerrada', 'success');
    });

    // Handle Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const btn = document.getElementById('login-btn');

        if (!validateEmail(email)) {
            showNotification('Por favor ingresa un email válido', 'error');
            return;
        }

        setLoading(btn, true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                showNotification('¡Bienvenido de nuevo!', 'success');
                localStorage.setItem('user', JSON.stringify(data.user));
                renderDashboard(data.user);
                switchSection(loginSection, dashboardSection);
            } else {
                showNotification(data.message || 'Credenciales incorrectas', 'error');
            }
        } catch (error) {
            showNotification('Error de conexión con el servidor', 'error');
        } finally {
            setLoading(btn, false);
        }
    });

    // Handle Register
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fullName = document.getElementById('reg-fullname').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('reg-confirm-password').value;
        const btn = document.getElementById('register-btn');

        // Validations
        if (password !== confirmPassword) {
            showNotification('Las contraseñas no coinciden', 'error');
            return;
        }

        if (password.length < 6) {
            showNotification('La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }

        setLoading(btn, true);

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, email, password, role: 'CLIENTE' })
            });

            const data = await response.json();

            if (response.ok) {
                showNotification('Cuenta creada con éxito. Ya puedes iniciar sesión.', 'success');
                registerForm.reset();
                switchSection(registerSection, loginSection);
            } else {
                showNotification(data.message || 'Error al registrar usuario', 'error');
            }
        } catch (error) {
            showNotification('Error de conexión con el servidor', 'error');
        } finally {
            setLoading(btn, false);
        }
    });

    // UI Helpers
    function switchSection(from, to) {
        from.classList.add('hidden');
        to.classList.remove('hidden');
    }

    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.remove('hidden');
        
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 3000);
    }

    function setLoading(btn, isLoading) {
        const text = btn.querySelector('.btn-text');
        const spinner = btn.querySelector('.spinner');
        if (isLoading) {
            text.classList.add('hidden');
            spinner.classList.remove('hidden');
            btn.disabled = true;
        } else {
            text.classList.remove('hidden');
            spinner.classList.add('hidden');
            btn.disabled = false;
        }
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function renderDashboard(user) {
        document.getElementById('welcome-user').textContent = `Bienvenido, ${user.fullName}`;
        document.getElementById('user-role').textContent = user.role;
        document.getElementById('user-avatar').textContent = user.fullName.charAt(0).toUpperCase();
    }

    // Check existing session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        renderDashboard(user);
        switchSection(loginSection, dashboardSection);
    }
});
