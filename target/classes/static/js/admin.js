document.addEventListener('DOMContentLoaded', () => {
    const adminPanel = document.getElementById('admin-panel');
    const clientPanel = document.getElementById('client-panel');
    const usersTableBody = document.querySelector('#users-table tbody');
    const searchInput = document.getElementById('search-user');
    const userModal = document.getElementById('user-modal');
    const userForm = document.getElementById('user-form');
    
    let allUsers = [];

    // Check role and initialize
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        if (user.role === 'ADMIN') {
            adminPanel.classList.remove('hidden');
            clientPanel.classList.add('hidden');
            loadUsers();
        } else {
            clientPanel.classList.remove('hidden');
            adminPanel.classList.add('hidden');
        }
    }

    // Load Users
    async function loadUsers() {
        try {
            const response = await fetch('/api/users');
            if (response.ok) {
                allUsers = await response.json();
                renderUsers(allUsers);
            }
        } catch (error) {
            console.error('Error loading users:', error);
        }
    }

    function renderUsers(users) {
        usersTableBody.innerHTML = '';
        users.forEach(u => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${u.id}</td>
                <td>${u.fullName}</td>
                <td>${u.email}</td>
                <td><span class="badge">${u.role}</span></td>
                <td><span class="${u.active ? 'status-active' : 'status-inactive'}">${u.active ? 'Activo' : 'Inactivo'}</span></td>
                <td class="actions-cell">
                    <button class="action-btn edit" onclick="editUser(${u.id})">✏️</button>
                    <button class="action-btn" onclick="resetPassword(${u.id})">🔑</button>
                    <button class="action-btn delete" onclick="deleteUser(${u.id})">🗑️</button>
                </td>
            `;
            usersTableBody.appendChild(tr);
        });
    }

    // Search filter
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allUsers.filter(u => u.email.toLowerCase().includes(term));
        renderUsers(filtered);
    });

    // Modal logic
    document.getElementById('btn-add-user').addEventListener('click', () => {
        userForm.reset();
        document.getElementById('user-id').value = '';
        document.getElementById('modal-title').textContent = 'Nuevo Usuario';
        document.getElementById('password-group').classList.remove('hidden');
        document.getElementById('status-group').classList.add('hidden');
        userModal.classList.remove('hidden');
    });

    document.querySelector('.close-modal').addEventListener('click', () => {
        userModal.classList.add('hidden');
    });

    window.editUser = async (id) => {
        const u = allUsers.find(user => user.id === id);
        if (u) {
            document.getElementById('user-id').value = u.id;
            document.getElementById('user-fullname').value = u.fullName;
            document.getElementById('user-email').value = u.email;
            document.getElementById('user-role').value = u.role;
            document.getElementById('user-active').value = u.active.toString();
            
            document.getElementById('modal-title').textContent = 'Editar Usuario';
            document.getElementById('password-group').classList.add('hidden'); // Password separate
            document.getElementById('status-group').classList.remove('hidden');
            userModal.classList.remove('hidden');
        }
    };

    userForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('user-id').value;
        const userData = {
            fullName: document.getElementById('user-fullname').value,
            email: document.getElementById('user-email').value,
            role: document.getElementById('user-role').value,
            active: document.getElementById('user-active').value === 'true'
        };

        let url = '/api/users';
        let method = 'POST';

        if (id) {
            url += `/${id}`;
            method = 'PUT';
        } else {
            userData.password = document.getElementById('user-password').value;
        }

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            if (response.ok) {
                userModal.classList.add('hidden');
                loadUsers();
                showNotification('Usuario guardado con éxito', 'success');
            } else {
                const data = await response.json();
                showNotification(data.message || 'Error al guardar', 'error');
            }
        } catch (error) {
            showNotification('Error de conexión', 'error');
        }
    });

    window.deleteUser = async (id) => {
        if (confirm('¿Estás seguro de desactivar este usuario?')) {
            try {
                const response = await fetch(`/api/users/${id}`, { method: 'DELETE' });
                if (response.ok) {
                    loadUsers();
                    showNotification('Usuario desactivado', 'success');
                }
            } catch (error) {
                showNotification('Error al eliminar', 'error');
            }
        }
    };

    window.resetPassword = async (id) => {
        const newPassword = prompt('Ingresa la nueva contraseña:');
        if (newPassword) {
            try {
                const response = await fetch(`/api/users/${id}/reset-password`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ password: newPassword })
                });
                if (response.ok) {
                    showNotification('Contraseña restablecida', 'success');
                }
            } catch (error) {
                showNotification('Error al restablecer', 'error');
            }
        }
    };

    // Access global notification from auth.js if available
    function showNotification(msg, type) {
        const notification = document.getElementById('notification');
        notification.textContent = msg;
        notification.className = `notification ${type}`;
        notification.classList.remove('hidden');
        setTimeout(() => notification.classList.add('hidden'), 3000);
    }
});
