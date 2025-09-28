// Admin-specific functionality for Thera Technology dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (!window.Auth || !window.Auth.protectRoute('admin')) return;

    const API_BASE = './api/';
    const token = window.Auth.getToken();

    // Load Company Profile
    async function loadCompany() {
        try {
            const result = await window.Auth.apiRequest('company.php');
            if (result.success) {
                document.getElementById('name').value = result.company.name || '';
                document.getElementById('email').value = result.company.email || '';
                document.getElementById('phone').value = result.company.phone || '';
                document.getElementById('address').value = result.company.address || '';
                document.getElementById('description').value = result.company.description || '';
            }
        } catch (error) {
            console.error('Error loading company:', error);
            alert('Gagal memuat profil perusahaan: ' + error.message);
        }
    }

    // Save Company Profile
    document.getElementById('companyForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            description: document.getElementById('description').value
        };
        try {
            const result = await window.Auth.apiRequest('company.php', {
                method: 'PUT',
                body: JSON.stringify(formData)
            });
            if (result.success) {
                alert('Profil perusahaan berhasil diupdate!');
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
                const tbody = document.querySelector('#servicesTable tbody');
                tbody.innerHTML = '';
                result.services.forEach(service => {
                    const row = `
                        <tr>
                            <td>${service.id}</td>
                            <td>${service.title}</td>
                            <td>${service.description}</td>
                            <td>${service.icon}</td>
                            <td>${service.color}</td>
                            <td>
                                <button class="btn btn-sm btn-warning edit-service" data-id="${service.id}" data-title="${service.title}" data-description="${service.description}" data-icon="${service.icon}" data-color="${service.color}">Edit</button>
                                <button class="btn btn-sm btn-danger delete-service" data-id="${service.id}">Hapus</button>
                            </td>
                        </tr>
                    `;
                    tbody.innerHTML += row;
                });
            }
        } catch (error) {
            console.error('Error loading services:', error);
            alert('Gagal memuat layanan: ' + error.message);
        }
    }

    // Save Service
    document.getElementById('saveService').addEventListener('click', async function() {
        const id = document.getElementById('serviceId').value;
        const formData = {
            id: id ? parseInt(id) : null,
            title: document.getElementById('serviceTitle').value,
            description: document.getElementById('serviceDescription').value,
            icon: document.getElementById('serviceIcon').value,
            color: document.getElementById('serviceColor').value
        };
        const method = id ? 'PUT' : 'POST';
        try {
            const result = await window.Auth.apiRequest('services.php', {
                method: method,
                body: JSON.stringify(formData)
            });
            if (result.success) {
                bootstrap.Modal.getInstance(document.getElementById('serviceModal')).hide();
                loadServices();
                document.getElementById('serviceForm').reset();
                document.getElementById('serviceId').value = '';
                document.querySelector('#serviceModal .modal-title').textContent = 'Tambah Layanan';
            } else {
                alert('Gagal simpan: ' + result.message);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    });

    // Event Listeners for Edit/Delete Services
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('edit-service')) {
            document.getElementById('serviceId').value = e.target.dataset.id;
            document.getElementById('serviceTitle').value = e.target.dataset.title;
            document.getElementById('serviceDescription').value = e.target.dataset.description;
            document.getElementById('serviceIcon').value = e.target.dataset.icon;
            document.getElementById('serviceColor').value = e.target.dataset.color;
            document.querySelector('#serviceModal .modal-title').textContent = 'Edit Layanan';
            new bootstrap.Modal(document.getElementById('serviceModal')).show();
        } else if (e.target.classList.contains('delete-service')) {
            if (confirm('Yakin hapus layanan ini?')) {
                const id = parseInt(e.target.dataset.id);
                try {
                    const result = await window.Auth.apiRequest('services.php', {
                        method: 'DELETE',
                        body: JSON.stringify({ id })
                    });
                    if (result.success) {
                        loadServices();
                    } else {
                        alert('Gagal hapus: ' + result.message);
                    }
                } catch (error) {
                    alert('Error: ' + error.message);
                }
            }
        }
    });

    // Load Users
    async function loadUsers() {
        try {
            const result = await window.Auth.apiRequest('users.php');
            if (result.success) {
                const tbody = document.querySelector('#usersTable tbody');
                tbody.innerHTML = '';
                result.users.forEach(user => {
                    const row = `
                        <tr>
                            <td>${user.id}</td>
                            <td>${user.username}</td>
                            <td>${user.email}</td>
                            <td>${user.profile?.name || ''}</td>
                            <td>${user.profile?.phone || ''}</td>
                            <td>
                                <button class="btn btn-sm btn-warning edit-user" data-id="${user.id}" data-username="${user.username}" data-email="${user.email}" data-name="${user.profile?.name || ''}" data-phone="${user.profile?.phone || ''}">Edit</button>
                                <button class="btn btn-sm btn-danger delete-user" data-id="${user.id}">Hapus</button>
                            </td>
                        </tr>
                    `;
                    tbody.innerHTML += row;
                });
            }
        } catch (error) {
            console.error('Error loading users:', error);
            alert('Gagal memuat pengguna: ' + error.message);
        }
    }

    // Save User
    document.getElementById('saveUser').addEventListener('click', async function() {
        const id = document.getElementById('userId').value;
        const formData = {
            id: id ? parseInt(id) : null,
            username: document.getElementById('userUsername').value,
            password: document.getElementById('userPassword').value,
            email: document.getElementById('userEmail').value,
            profile: {
                name: document.getElementById('userName').value,
                phone: document.getElementById('userPhone').value
            }
        };
        const method = id ? 'PUT' : 'POST';
        try {
            const result = await window.Auth.apiRequest('users.php', {
                method: method,
                body: JSON.stringify(formData)
            });
            if (result.success) {
                bootstrap.Modal.getInstance(document.getElementById('userModal')).hide();
                loadUsers();
                document.getElementById('userForm').reset();
                document.getElementById('userId').value = '';
                document.querySelector('#userModal .modal-title').textContent = 'Tambah Pengguna';
            } else {
                alert('Gagal simpan: ' + result.message);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    });

    // Event Listeners for Edit/Delete Users
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('edit-user')) {
            document.getElementById('userId').value = e.target.dataset.id;
            document.getElementById('userUsername').value = e.target.dataset.username;
            document.getElementById('userEmail').value = e.target.dataset.email;
            document.getElementById('userName').value = e.target.dataset.name;
            document.getElementById('userPhone').value = e.target.dataset.phone;
            // Password not pre-filled
            document.querySelector('#userModal .modal-title').textContent = 'Edit Pengguna';
            new bootstrap.Modal(document.getElementById('userModal')).show();
        } else if (e.target.classList.contains('delete-user')) {
            if (confirm('Yakin hapus pengguna ini?')) {
                const id = parseInt(e.target.dataset.id);
                try {
                    const result = await window.Auth.apiRequest('users.php', {
                        method: 'DELETE',
                        body: JSON.stringify({ id })
                    });
                    if (result.success) {
                        loadUsers();
                    } else {
                        alert('Gagal hapus: ' + result.message);
                    }
                } catch (error) {
                    alert('Error: ' + error.message);
                }
            }
        }
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        window.Auth.logout();
        window.location.href = 'login.html';
    });

    // Load Contacts
    async function loadContacts() {
        try {
            const result = await window.Auth.apiRequest('contacts.php');
            if (result.success) {
                const tbody = document.querySelector('#contactsTable tbody');
                tbody.innerHTML = '';
                result.contacts.forEach(contact => {
                    const row = `
                        <tr>
                            <td>${contact.id || 'N/A'}</td>
                            <td>${contact.alamat}</td>
                            <td>${contact.hp}</td>
                            <td>${contact.email}</td>
                            <td>${contact.tanggal || 'N/A'}</td>
                            <td>
                                <button class="btn btn-sm btn-warning edit-contact" data-id="${contact.id || ''}" data-alamat="${contact.alamat}" data-hp="${contact.hp}" data-email="${contact.email}">Edit</button>
                                <button class="btn btn-sm btn-danger delete-contact" data-id="${contact.id || ''}">Hapus</button>
                            </td>
                        </tr>
                    `;
                    tbody.innerHTML += row;
                });
            }
        } catch (error) {
            console.error('Error loading contacts:', error);
            alert('Gagal memuat kontak: ' + error.message);
        }
    }

    // Load Overview Metrics
    async function loadOverview() {
        try {
            // Total Users
            const usersResult = await window.Auth.apiRequest('users.php');
            if (usersResult.success) {
                document.getElementById('totalUsers').textContent = usersResult.users.length;
            }

            // Total Services
            const servicesResult = await window.Auth.apiRequest('services.php');
            if (servicesResult.success) {
                document.getElementById('totalServices').textContent = servicesResult.services.length;
            }

            // Total Contacts
            const contactsResult = await window.Auth.apiRequest('contacts.php');
            if (contactsResult.success) {
                document.getElementById('totalContacts').textContent = contactsResult.contacts.length;
            }

            // Recent Logins (static for now, can fetch from sessions.json if implemented)
            document.getElementById('recentLogins').textContent = '5'; // Placeholder

            // Recent Activity (static examples)
            const recentActivity = document.getElementById('recentActivity');
            recentActivity.innerHTML = `
                <li class="timeline-item">
                    <div class="timeline-content">
                        <i class="fas fa-user text-primary"></i> Pengguna baru terdaftar - 2 jam yang lalu
                    </div>
                </li>
                <li class="timeline-item">
                    <div class="timeline-content">
                        <i class="fas fa-cog text-success"></i> Layanan diperbarui - 1 hari yang lalu
                    </div>
                </li>
                <li class="timeline-item">
                    <div class="timeline-content">
                        <i class="fas fa-envelope text-info"></i> Kontak baru diterima - 3 hari yang lalu
                    </div>
                </li>
            `;
        } catch (error) {
            console.error('Error loading overview:', error);
        }
    }

    // Initial Load
    loadOverview();
    loadCompany();
    loadServices();
    loadUsers();
    loadContacts();
});
