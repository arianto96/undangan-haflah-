// --- CONFIG FIREBASE ---
const firebaseConfig = {
    apiKey: "AIzaSyDcv3QKqIQgJKVDjHlfqekvWl62Zw4Srcc",
    authDomain: "undangan-haflah-pp.firebaseapp.com",
    databaseURL: "https://undangan-haflah-pp-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "undangan-haflah-pp",
    storageBucket: "undangan-haflah-pp.firebasestorage.app",
    messagingSenderId: "138535026856",
    appId: "1:138535026856:web:5d3a1b54c3486d08a1429d"
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// --- LOGIKA RSVP ---
const form = document.getElementById('rsvpForm');
// --- UPDATE LOGIKA RSVP PADA script.js ---
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Tampilkan loading sebentar agar terasa prosesnya
        Swal.fire({
            title: 'Mengirim...',
            text: 'Mohon tunggu sebentar',
            allowOutsideClick: false,
            didOpen: () => { Swal.showLoading(); }
        });

        const data = {
            nama: document.getElementById('nama').value,
            ucapan: document.getElementById('ucapan').value,
            status: document.getElementById('status').value,
            waktu: new Date().toLocaleString('id-ID')
        };

        database.ref('rsvp').push(data).then(() => {
            // Tampilan Sukses yang Cantik
            Swal.fire({
                icon: 'success',
                title: 'Alhamdulillah!',
                text: 'Ucapan dan doa Anda telah kami terima.',
                confirmButtonColor: '#d4af37', // Warna emas sesuai tema
                iconColor: '#166534',          // Warna hijau sesuai footer
                background: '#f9f6ef',         // Warna background krem lembut
                customClass: {
                    title: 'title-gold'         // Menggunakan font amiri jika sudah di-link
                }
            });
            form.reset();
        }).catch((error) => {
            // Tampilan Error jika gagal
            Swal.fire({
                icon: 'error',
                title: 'Gagal Mengirim',
                text: 'Terjadi kesalahan, silakan coba lagi nanti.',
                confirmButtonColor: '#d4af37'
            });
        });
    });
}

database.ref('rsvp').on('child_added', (snapshot) => {
    const d = snapshot.val();
    const container = document.getElementById('daftar-ucapan');
    if(container) {
        const card = `
            <div class="card-ucapan">
                <strong>${d.nama} <small>(${d.status})</small></strong>
                <p>${d.ucapan}</p>
            </div>
        `;
        container.insertAdjacentHTML('afterbegin', card);
    }
});

// --- LOGIKA SCROLL REVEAL ---
function handleReveal() {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", handleReveal);
// Jalankan saat pertama kali load
document.addEventListener("DOMContentLoaded", handleReveal);