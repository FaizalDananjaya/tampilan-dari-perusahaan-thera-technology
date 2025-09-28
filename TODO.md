# TODO: Implementasi Tampilan Admin dan User dengan API untuk Website Thera Technology

## Langkah-langkah Implementasi (Berdasarkan Rencana yang Disetujui, Disesuaikan dengan Penggunaan API)

1. **[ ] Buat folder dan file data mock (JSON untuk simulasi DB awal, akan digunakan oleh API PHP)**
   - Buat `data/users.json`: Data mock untuk admin (username: 'admin', password: 'admin123') dan user contoh.
   - Buat `data/services.json`: Data layanan dari situs existing (pengembangan software, cloud, IT konsultasi).

2. **[ ] Buat backend API sederhana menggunakan PHP (karena XAMPP mendukung, untuk handle login, CRUD users/services)**
   - Buat folder `api/`.
   - Buat `api/config.php`: Konfigurasi untuk read/write JSON files.
   - Buat `api/login.php`: Endpoint POST untuk autentikasi (return JWT sederhana atau session token).
   - Buat `api/users.php`: GET/POST/PUT/DELETE untuk manajemen users (admin only).
   - Buat `api/services.php`: GET/POST/PUT/DELETE untuk manajemen layanan (admin only).
   - Buat `api/logout.php`: Endpoint untuk logout.

3. **[ ] Buat halaman login**
   - Buat `login.html`: Form login dengan select role (admin/user), gunakan fetch() ke api/login.php, simpan token di localStorage, redirect berdasarkan role.

4. **[ ] Buat dashboard admin**
   - Buat `admin.html`: Layout dashboard dengan navbar, section edit profil perusahaan (fetch/update via API), tabel layanan (fetch dari api/services.php, CRUD buttons), tabel users (fetch dari api/users.php, CRUD).
   - Integrasi js/admin.js untuk handle API calls dan update UI.

5. **[ ] Buat dashboard user**
   - Buat `user.html`: Layout dashboard dengan profil user (fetch dari API), daftar layanan (read-only dari api/services.php), riwayat kontak (simulasi dengan localStorage atau API jika diperlukan).
   - Integrasi js/user.js untuk handle API calls dan tampilan.

6. **[ ] Buat file JavaScript tambahan**
   - Buat `js/auth.js`: Fungsi umum untuk auth checks, API helper (fetch with token), routing sederhana (hash-based atau window.location).
   - Buat `js/admin.js`: Logic khusus admin (CRUD handlers untuk services/users).
   - Buat `js/user.js`: Logic khusus user (view-only handlers).

7. **[ ] Edit file existing**
   - Edit `index.html`: Tambah link "Login" di navbar yang redirect ke login.html; tambah script tag untuk auth.js.
   - Edit `css/style.css`: Tambah styles untuk dashboard (sidebar, tables, modals untuk edit), form API-related, loading spinners.
   - Edit `js/script.js`: Integrasi dengan auth.js untuk protect routes, tambah API base URL (e.g., './api/').

8. **[ ] Testing dan Verifikasi**
   - Jalankan XAMPP (jika belum, gunakan execute_command untuk start Apache).
   - Test flow: Buka index.html, klik login, login sebagai admin/user, akses dashboard, test CRUD di admin, view di user, logout.
   - Gunakan browser_action untuk verifikasi UI dan console logs untuk API responses.
   - Pastikan responsif, error handling (e.g., invalid login), dan security dasar (token validation).

## Catatan
- API menggunakan PHP untuk read/write JSON files (simulasi DB tanpa MySQL).
- Autentikasi: Simple token-based (generate random token on login, validate in API).
- Base URL API: http://localhost/Thera%20Technology/api/ (sesuaikan dengan XAMPP).
- Progress: Update checklist ini setelah setiap langkah selesai.
