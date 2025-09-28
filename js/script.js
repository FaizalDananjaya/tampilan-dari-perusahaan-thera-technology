// JavaScript for Thera Technology Website

document.addEventListener('DOMContentLoaded', function() {
    // Load dynamic content
    loadServices();
    loadPortfolio();
    loadBlog();
    loadNews();

    // Smooth scrolling for navbar links
    const navbarLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navbarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
            // For external links like login.html, allow default navigation
        });
    });

    // Form submission handler
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simple form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name && email && message) {
                alert('Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda segera.');
                contactForm.reset();
            } else {
                alert('Harap isi semua field yang diperlukan.');
            }
        });
    }

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.card, .row > div');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Navbar background change on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('bg-primary');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.add('bg-transparent');
            navbar.classList.remove('bg-primary');
        }
    });
});

const portfolioData = [
  {
    "id": 1,
    "title": "Sistem Manajemen Inventori",
    "description": "Aplikasi web untuk manajemen stok barang dengan fitur real-time tracking dan reporting.",
    "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Web Development",
    "date": "2023-01-15"
  },
  {
    "id": 2,
    "title": "Platform E-Commerce",
    "description": "Toko online lengkap dengan integrasi pembayaran dan manajemen pesanan.",
    "image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Web Development",
    "date": "2023-02-20"
  },
  {
    "id": 3,
    "title": "Aplikasi Mobile Banking",
    "description": "Aplikasi mobile untuk transaksi perbankan aman dengan biometrik autentikasi.",
    "image": "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Mobile App",
    "date": "2023-03-10"
  },
  {
    "id": 4,
    "title": "Dashboard Analitik Bisnis",
    "description": "Dashboard interaktif untuk visualisasi data bisnis dengan chart dinamis.",
    "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Data Analytics",
    "date": "2023-04-05"
  },
  {
    "id": 5,
    "title": "Sistem HRIS",
    "description": "Sistem manajemen sumber daya manusia dengan payroll dan rekrutmen terintegrasi.",
    "image": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Enterprise Software",
    "date": "2023-05-12"
  },
  {
    "id": 6,
    "title": "Aplikasi Pendidikan Online",
    "description": "Platform LMS untuk pembelajaran jarak jauh dengan video streaming dan quiz.",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "EdTech",
    "date": "2023-06-18"
  },
  {
    "id": 7,
    "title": "Solusi IoT Smart Home",
    "description": "Sistem kontrol rumah pintar berbasis cloud dengan sensor dan otomatisasi.",
    "image": "https://images.unsplash.com/photo-1558618045-42f92b34c1e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "IoT",
    "date": "2023-07-22"
  },
  {
    "id": 8,
    "title": "Website Korporat",
    "description": "Redesign website perusahaan dengan CMS dan SEO optimization.",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Web Development",
    "date": "2023-08-30"
  },
  {
    "id": 9,
    "title": "Aplikasi Fitness Tracker",
    "description": "Aplikasi mobile untuk tracking aktivitas fisik dan nutrisi harian.",
    "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Mobile App",
    "date": "2023-09-14"
  },
  {
    "id": 10,
    "title": "Sistem ERP Kustom",
    "description": "Enterprise Resource Planning untuk manufaktur dengan modul lengkap.",
    "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "Enterprise Software",
    "date": "2023-10-08"
  },
  {
    "id": 11,
    "title": "Chatbot AI Customer Service",
    "description": "Bot percakapan berbasis AI untuk support pelanggan 24/7.",
    "image": "https://images.unsplash.com/photo-1547658719-da2b84857766?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "category": "AI & ML",
    "date": "2023-11-25"
  }
];

// Load portfolio from data
function loadPortfolio() {
    if (portfolioData && portfolioData.length > 0) {
        displayPortfolio(portfolioData);
    } else {
        document.getElementById('portfolioContainer').innerHTML =
            '<div class="col-12 text-center"><p class="text-muted">No portfolio items available.</p></div>';
    }
}

const blogData = [
  {
    "id": 1,
    "title": "Transformasi Digital di Era AI",
    "excerpt": "Bagaimana kecerdasan buatan merevolusi strategi bisnis modern.",
    "image": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-01",
    "author": "Dr. Andi Wijaya",
    "category": "Teknologi"
  },
  {
    "id": 2,
    "title": "Keamanan Siber: Ancaman dan Solusi",
    "excerpt": "Mengenal risiko keamanan digital dan cara melindungi data perusahaan.",
    "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-05",
    "author": "Siti Nurhaliza",
    "category": "Keamanan"
  },
  {
    "id": 3,
    "title": "Cloud Computing untuk UKM",
    "excerpt": "Manfaat cloud untuk usaha kecil menengah dalam meningkatkan efisiensi.",
    "image": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-08",
    "author": "Budi Santoso",
    "category": "Cloud"
  },
  {
    "id": 4,
    "title": "Pengembangan Aplikasi Mobile Terbaru",
    "excerpt": "Tren terbaru dalam pengembangan app mobile dengan Flutter dan React Native.",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-12",
    "author": "Rina Putri",
    "category": "Mobile"
  },
  {
    "id": 5,
    "title": "Analisis Data dengan Python",
    "excerpt": "Panduan lengkap menggunakan Python untuk business intelligence.",
    "image": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-15",
    "author": "Agus Rahman",
    "category": "Data"
  },
  {
    "id": 6,
    "title": "Strategi IT untuk Startup",
    "excerpt": "Tips membangun infrastruktur IT yang scalable untuk startup.",
    "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-18",
    "author": "Lina Sari",
    "category": "Startup"
  },
  {
    "id": 7,
    "title": "IoT dalam Industri Manufaktur",
    "excerpt": "Revolusi Industri 4.0 dengan Internet of Things.",
    "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-22",
    "author": "Hendra Kurnia",
    "category": "IoT"
  },
  {
    "id": 8,
    "title": "Desain UX/UI Modern",
    "excerpt": "Prinsip desain user experience untuk aplikasi digital.",
    "image": "https://images.unsplash.com/photo-1559028005-7f7c1f3e9b1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-25",
    "author": "Maya Dewi",
    "category": "Design"
  },
  {
    "id": 9,
    "title": "Blockchain untuk Bisnis",
    "excerpt": "Aplikasi blockchain di luar cryptocurrency untuk supply chain.",
    "image": "https://images.unsplash.com/photo-1643082953931-7e2e92f3a1f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-11-28",
    "author": "Tono Suparman",
    "category": "Blockchain"
  },
  {
    "id": 10,
    "title": "DevOps Best Practices",
    "excerpt": "Menerapkan DevOps untuk kolaborasi tim development dan operations.",
    "image": "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-02",
    "author": "Dewi Lestari",
    "category": "DevOps"
  },
  {
    "id": 11,
    "title": "Machine Learning untuk Prediksi",
    "excerpt": "Menggunakan ML untuk forecasting penjualan dan tren pasar.",
    "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-05",
    "author": "Rudi Hartono",
    "category": "AI"
  },
  {
    "id": 12,
    "title": "Cybersecurity Trends 2024",
    "excerpt": "Prediksi tren keamanan siber tahun depan dan persiapan bisnis.",
    "image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-08",
    "author": "Sari Indah",
    "category": "Keamanan"
  },
  {
    "id": 13,
    "title": "Microservices Architecture",
    "excerpt": "Migrasi dari monolith ke microservices untuk skalabilitas.",
    "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-11",
    "author": "Bambang Yudi",
    "category": "Architecture"
  },
  {
    "id": 14,
    "title": "Big Data Processing",
    "excerpt": "Tools dan teknik untuk mengelola data besar di enterprise.",
    "image": "https://images.unsplash.com/photo-1678274364867-6e0c0f5e7b2e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-14",
    "author": "Nita Kusuma",
    "category": "Data"
  },
  {
    "id": 15,
    "title": "Agile Methodology in IT",
    "excerpt": "Menerapkan Agile dan Scrum untuk proyek software development.",
    "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-17",
    "author": "Joko Widodo",
    "category": "Methodology"
  },
  {
    "id": 16,
    "title": "API Development Best Practices",
    "excerpt": "Membangun RESTful API yang aman dan efisien.",
    "image": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-20",
    "author": "Fitri Ani",
    "category": "API"
  },
  {
    "id": 17,
    "title": "Quantum Computing: Masa Depan Teknologi",
    "excerpt": "Eksplorasi potensi quantum computing dalam pemecahan masalah kompleks.",
    "image": "https://images.unsplash.com/photo-1639413560955-42a8e9016c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-23",
    "author": "Prof. Surya",
    "category": "Emerging Tech"
  },
  {
    "id": 18,
    "title": "Sustainable IT Practices",
    "excerpt": "Cara menerapkan praktik IT yang ramah lingkungan di perusahaan.",
    "image": "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-26",
    "author": "Eco Tech Team",
    "category": "Sustainability"
  },
  {
    "id": 19,
    "title": "VR/AR in Business Training",
    "excerpt": "Pemanfaatan virtual dan augmented reality untuk pelatihan karyawan.",
    "image": "https://images.unsplash.com/photo-1558618045-42f92b34c1e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2023-12-29",
    "author": "Immersive Tech",
    "category": "VR/AR"
  },
  {
    "id": 20,
    "title": "Edge Computing Advantages",
    "excerpt": "Manfaat edge computing untuk latency rendah dan keamanan data.",
    "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2024-01-02",
    "author": "Network Expert",
    "category": "Computing"
  },
  {
    "id": 21,
    "title": "Ethical AI Development",
    "excerpt": "Prinsip etika dalam pengembangan kecerdasan buatan.",
    "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80",
    "date": "2024-01-05",
    "author": "Ethics Committee",
    "category": "AI Ethics"
  }
];

// Load blog from data
function loadBlog() {
    if (blogData && blogData.length > 0) {
        displayBlog(blogData);
    } else {
        document.getElementById('blogContainer').innerHTML =
            '<div class="col-12 text-center"><p class="text-muted">No blog posts available.</p></div>';
    }
}

const newsData = [
  {
    "id": 1,
    "title": "Thera Technology Raih Penghargaan Inovasi Teknologi 2023",
    "excerpt": "Perusahaan kami dianugerahi award untuk kontribusi dalam transformasi digital.",
    "image": "https://via.placeholder.com/400x250?text=Award+2023",
    "date": "2023-11-01",
    "author": "Tim PR Thera",
    "category": "Perusahaan"
  },
  {
    "id": 2,
    "title": "Peluncuran Layanan Keamanan Siber Baru",
    "excerpt": "Pengumuman resmi peluncuran solusi cybersecurity terbaru kami.",
    "image": "https://via.placeholder.com/400x250?text=Keamanan+Baru",
    "date": "2023-11-04",
    "author": "Departemen IT",
    "category": "Produk"
  },
  {
    "id": 3,
    "title": "Kolaborasi dengan Bank Nasional",
    "excerpt": "Kemitraan strategis untuk pengembangan aplikasi mobile banking.",
    "image": "https://via.placeholder.com/400x250?text=Kolaborasi+Bank",
    "date": "2023-11-07",
    "author": "Manajemen",
    "category": "Kemitraan"
  },
  {
    "id": 4,
    "title": "Workshop Cloud Computing Gratis",
    "excerpt": "Undangan workshop gratis tentang migrasi ke cloud untuk UKM.",
    "image": "https://via.placeholder.com/400x250?text=Workshop+Cloud",
    "date": "2023-11-10",
    "author": "Event Team",
    "category": "Event"
  },
  {
    "id": 5,
    "title": "Update Sistem HRIS Versi 2.0",
    "excerpt": "Peningkatan fitur payroll dan rekrutmen di platform HR kami.",
    "image": "https://via.placeholder.com/400x250?text=HRIS+2.0",
    "date": "2023-11-13",
    "author": "Produk Team",
    "category": "Update"
  },
  {
    "id": 6,
    "title": "Rekrutmen Talenta IT Baru",
    "excerpt": "Lowongan pekerjaan untuk developer, analyst, dan konsultan IT.",
    "image": "https://via.placeholder.com/400x250?text=Rekrutmen",
    "date": "2023-11-16",
    "author": "HR Department",
    "category": "Karir"
  },
  {
    "id": 7,
    "title": "Sukses Implementasi ERP di Manufaktur",
    "excerpt": "Kasus sukses penerapan sistem ERP di klien industri manufaktur.",
    "image": "https://via.placeholder.com/400x250?text=ERP+Sukses",
    "date": "2023-11-19",
    "author": "Client Success",
    "category": "Kasus"
  },
  {
    "id": 8,
    "title": "Partisipasi di Tech Expo Jakarta",
    "excerpt": "Thera Technology hadir di pameran teknologi terbesar di Jakarta.",
    "image": "https://via.placeholder.com/400x250?text=Tech+Expo",
    "date": "2023-11-23",
    "author": "Marketing",
    "category": "Event"
  },
  {
    "id": 9,
    "title": "Integrasi AI di Layanan Konsultan",
    "excerpt": "Pengenalan AI dalam konsultasi IT untuk efisiensi lebih tinggi.",
    "image": "https://via.placeholder.com/400x250?text=AI+Integrasi",
    "date": "2023-11-26",
    "author": "R&D Team",
    "category": "Inovasi"
  },
  {
    "id": 10,
    "title": "Laporan Tahunan 2023 Dirilis",
    "excerpt": "Ringkasan pencapaian dan rencana strategis Thera Technology tahun ini.",
    "image": "https://via.placeholder.com/400x250?text=Laporan+2023",
    "date": "2023-11-29",
    "author": "CEO Office",
    "category": "Laporan"
  },
  {
    "id": 11,
    "title": "Pelatihan Internal DevOps",
    "excerpt": "Program pelatihan DevOps untuk tim development internal.",
    "image": "https://via.placeholder.com/400x250?text=DevOps+Training",
    "date": "2023-12-03",
    "author": "Training Team",
    "category": "Internal"
  },
  {
    "id": 12,
    "title": "Ekspansi ke Pasar ASEAN",
    "excerpt": "Rencana ekspansi layanan ke negara-negara ASEAN.",
    "image": "https://via.placeholder.com/400x250?text=Ekspansi+ASEAN",
    "date": "2023-12-06",
    "author": "Business Development",
    "category": "Ekspansi"
  },
  {
    "id": 13,
    "title": "Sertifikasi ISO 27001 Diperoleh",
    "excerpt": "Thera Technology resmi bersertifikat manajemen keamanan informasi.",
    "image": "https://via.placeholder.com/400x250?text=ISO+27001",
    "date": "2023-12-09",
    "author": "Compliance",
    "category": "Sertifikasi"
  },
  {
    "id": 14,
    "title": "Webinar Analisis Data Gratis",
    "excerpt": "Daftar webinar tentang tools analisis data modern.",
    "image": "https://via.placeholder.com/400x250?text=Webinar+Data",
    "date": "2023-12-12",
    "author": "Event Team",
    "category": "Event"
  },
  {
    "id": 15,
    "title": "Upgrade Infrastruktur Cloud",
    "excerpt": "Peningkatan kapasitas cloud untuk mendukung lebih banyak klien.",
    "image": "https://via.placeholder.com/400x250?text=Cloud+Upgrade",
    "date": "2023-12-15",
    "author": "Infrastructure",
    "category": "Teknis"
  },
  {
    "id": 16,
    "title": "Kolaborasi dengan Universitas",
    "excerpt": "Program magang dan riset bersama universitas top Indonesia.",
    "image": "https://via.placeholder.com/400x250?text=Univ+Kolaborasi",
    "date": "2023-12-18",
    "author": "Academic Partnership",
    "category": "Pendidikan"
  },
  {
    "id": 17,
    "title": "Pencapaian Revenue Tahun Ini",
    "excerpt": "Laporan keuangan menunjukkan pertumbuhan 150% year-over-year.",
    "image": "https://via.placeholder.com/400x250?text=Revenue+Growth",
    "date": "2023-12-21",
    "author": "Finance Team",
    "category": "Keuangan"
  },
  {
    "id": 18,
    "title": "Peluncuran Produk Baru: AI Assistant",
    "excerpt": "Pengumuman AI assistant untuk otomatisasi bisnis proses.",
    "image": "https://via.placeholder.com/400x250?text=AI+Assistant",
    "date": "2023-12-24",
    "author": "Product Launch",
    "category": "Produk"
  },
  {
    "id": 19,
    "title": "Tim Thera Juara Hackathon",
    "excerpt": "Prestasi tim developer memenangkan kompetisi hackathon nasional.",
    "image": "https://via.placeholder.com/400x250?text=Hackathon+Win",
    "date": "2023-12-27",
    "author": "Community",
    "category": "Prestasi"
  },
  {
    "id": 20,
    "title": "Rencana CSR 2024",
    "excerpt": "Program tanggung jawab sosial perusahaan untuk tahun mendatang.",
    "image": "https://via.placeholder.com/400x250?text=CSR+2024",
    "date": "2023-12-30",
    "author": "CSR Committee",
    "category": "CSR"
  },
  {
    "id": 21,
    "title": "Update Keamanan Sistem",
    "excerpt": "Peningkatan protokol keamanan untuk semua layanan cloud.",
    "image": "https://via.placeholder.com/400x250?text=Security+Update",
    "date": "2024-01-03",
    "author": "Security Team",
    "category": "Update"
  }
];

// Load news from data
function loadNews() {
    if (newsData && newsData.length > 0) {
        displayNews(newsData);
    } else {
        document.getElementById('newsContainer').innerHTML =
            '<div class="col-12 text-center"><p class="text-muted">No news available.</p></div>';
    }
}

// Display portfolio items
function displayPortfolio(portfolio) {
    const container = document.getElementById('portfolioContainer');
    container.innerHTML = '';

    portfolio.forEach(item => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm hover-card">
                    <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text">${item.description}</p>
                        <p class="text-muted small">${item.category} - ${item.date}</p>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

// Display blog posts
function displayBlog(blog) {
    const container = document.getElementById('blogContainer');
    container.innerHTML = '';

    blog.forEach(post => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm hover-card">
                    <img src="${post.image}" class="card-img-top" alt="${post.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title">${post.title}</h5>
                        <p class="card-text">${post.excerpt}</p>
                        <p class="text-muted small">${post.category} - ${post.date} oleh ${post.author}</p>
                        <a href="#" class="btn btn-primary btn-sm">Baca Selengkapnya</a>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

// Display news items
function displayNews(news) {
    const container = document.getElementById('newsContainer');
    container.innerHTML = '';

    news.forEach(item => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm hover-card">
                    <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text">${item.excerpt}</p>
                        <p class="text-muted small">${item.category} - ${item.date} oleh ${item.author}</p>
                        <a href="#" class="btn btn-primary btn-sm">Baca Selengkapnya</a>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

const servicesData = [
  {
    "id": 1,
    "title": "Pengembangan Perangkat Lunak",
    "description": "Kami mengembangkan aplikasi kustom yang sesuai dengan kebutuhan bisnis Anda.",
    "icon": "fas fa-code",
    "color": "text-success"
  },
  {
    "id": 2,
    "title": "Solusi Berbasis Cloud",
    "description": "Implementasi solusi cloud yang skalabel dan aman untuk operasi bisnis Anda.",
    "icon": "fas fa-cloud",
    "color": "text-info"
  },
  {
    "id": 3,
    "title": "IT Konsultan",
    "description": "Konsultasi ahli untuk strategi IT dan transformasi digital perusahaan Anda.",
    "icon": "fas fa-users",
    "color": "text-warning"
  },
  {
    "id": 4,
    "title": "Keamanan Siber",
    "description": "Solusi keamanan siber komprehensif untuk melindungi data bisnis Anda dari ancaman digital.",
    "icon": "fas fa-shield-alt",
    "color": "text-danger"
  },
  {
    "id": 5,
    "title": "Analisis Data",
    "description": "Layanan analisis data dan business intelligence untuk pengambilan keputusan yang lebih baik.",
    "icon": "fas fa-chart-bar",
    "color": "text-primary"
  },
  {
    "id": 6,
    "title": "Pengembangan Aplikasi Mobile",
    "description": "Pembuatan aplikasi mobile native dan cross-platform untuk berbagai platform OS.",
    "icon": "fas fa-mobile-alt",
    "color": "text-secondary"
  }
];

// Load services from data
function loadServices() {
    if (servicesData && servicesData.length > 0) {
        displayServices(servicesData);
    } else {
        document.getElementById('servicesContainer').innerHTML =
            '<div class="col-12 text-center"><p class="text-muted">No services available at the moment.</p></div>';
    }
}

// Display services in the container
function displayServices(services) {
    const container = document.getElementById('servicesContainer');
    container.innerHTML = '';

    services.forEach(service => {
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
}
