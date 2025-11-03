// Tombol Daftar
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Pendaftaran berhasil! 🎉 Selamat datang di Bantum!");
  this.reset();
});

// Navigasi tombol
function toLogin() {
  window.location.href = "login.html";
}

function goBack() {
  window.history.back();
}

        // JavaScript untuk Carousel Gambar
        const images = document.querySelectorAll('.carousel img');
        let currentIndex = 0;

        function showNextImage() {
            images[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % images.length;
            images[currentIndex].classList.add('active');
        }

        // Ganti gambar setiap 4 detik untuk lebih dinamis
        setInterval(showNextImage, 4000);

        // Inisialisasi: tampilkan gambar pertama
        images[0].classList.add('active');