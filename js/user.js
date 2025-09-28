// User-specific functionality for Thera Technology dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (!window.Auth || !window.Auth.protectRoute('user')) return;

    const user = window.Auth.getUser();
    const API_BASE = './api/';
    const token = window.Auth.getToken();

    // Load User Profile
    function loadProfile() {
        document.getElementById('userName').textContent = user.profile?.name || user.username;
        document.getElementById('userUsername').textContent = user.username;
        document.getElementById('userEmail').textContent = user.email;
        document.getElementById('userPhone').textContent = user.profile?.phone || 'Tidak tersedia';
    }

    // Edit Profile
    document.getElementById('editProfileBtn').addEventListener('click', function() {
        document.getElementById('editName').value = user.profile?.name || '';
        document.getElementById('editPhone').value = user.profile?.phone || '';
        new bootstrap.Collapse(document.getElementById('editProfileForm')).show();
    });

    document.getElementById('cancelEdit').addEventListener('click', function() {
        bootstrap.Collapse.getInstance(document.getElementById('editProfileForm')).hide();
    });

    document.getElementById('profileForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const updatedProfile = {
            ...user,
            profile: {
                name: document.getElementById('editName').value,
                phone: document.getElementById('editPhone').value
            }
        };
        try {
            const result = await window.Auth.apiRequest('users.php', {
                method: 'PUT',
                body: JSON.stringify(updatedProfile)
            });
            if (result.success) {
                localStorage.setItem('user', JSON.stringify(updatedProfile));
                user.profile = updatedProfile.profile; // Update local user object
                loadProfile();
                bootstrap.Collapse.getInstance(document.getElementById('editProfileForm')).hide();
                alert('Profil berhasil diupdate!');
            } else {
                alert('Gagal update: ' + result.message);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    });

    // Load Services
    async function loadServices() {
        try {
            const result = await window.Auth.apiRequest('services.php');
            if (result.success) {
                const container = document.getElementById('servicesList');
                container.innerHTML = '';
                result.services.forEach(service => {
                    const card = `
                        <div class="col-md-4 mb-4">
                            <div class="card h-100 shadow-sm hover-card">
                                <div class="card-body text-center">
                                    <i class="${service.icon} fa-3x ${service.color} mb-3"></i>
                                    <h5 class="card-title">${service.title}</h5>
                                    <p class="card-text">${service.description}</p>
                                </div>
                            </div>
                        </div>
                    `;
                    container.innerHTML += card;
                });
            } else {
                document.getElementById('servicesList').innerHTML = '<p class="text-danger">Gagal memuat layanan.</p>';
            }
        } catch (error) {
            console.error('Error loading services:', error);
            document.getElementById('servicesList').innerHTML = '<p class="text-danger">Gagal memuat layanan: ' + error.message + '</p>';
        }
    }

    // Load Contact History (simulated with localStorage)
    function loadContacts() {
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        const tbody = document.querySelector('#contactsTable tbody');
        tbody.innerHTML = '';
        contacts.reverse().forEach(contact => {
            const row = `
                <tr>
                    <td>${new Date(contact.date).toLocaleDateString('id-ID')}</td>
                    <td>${contact.message.substring(0, 50)}${contact.message.length > 50 ? '...' : ''}</td>
                    <td><span class="badge bg-success">Terkirim</span></td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
        if (contacts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted">Belum ada riwayat kontak.</td></tr>';
        }
    }

    // Send Contact
    document.getElementById('sendContact').addEventListener('click', function() {
        const message = document.getElementById('contactMessage').value.trim();
        if (!message) {
            alert('Pesan tidak boleh kosong.');
            return;
        }
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts.push({
            date: new Date().toISOString(),
            message: message
        });
        localStorage.setItem('contacts', JSON.stringify(contacts));
        document.getElementById('contactForm').reset();
        bootstrap.Modal.getInstance(document.getElementById('contactModal')).hide();
        loadContacts();
        alert('Pesan berhasil dikirim!');
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        window.Auth.logout();
        window.location.href = 'login.html';
    });

    // Initial Load
    loadProfile();
    loadServices();
    loadContacts();
});
