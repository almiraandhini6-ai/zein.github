// INTERAKTIF: Tombol Hire Me
const hireBtn = document.getElementById("hireBtn");
hireBtn.addEventListener("click", () => {
    alert("Terima kasih! Kamu memilih untuk menghubungi saya.");
});

// FITUR: Upload Foto Profil
const uploadPhoto = document.getElementById("uploadPhoto");
const profilePhoto = document.getElementById("profilePhoto");

uploadPhoto.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        profilePhoto.src = URL.createObjectURL(file);
    }
});

// ANIMASI SCROLL SMOOTH
const navLinks = document.querySelectorAll("nav ul li a");
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute("href"));
        window.scrollTo({
            top: target.offsetTop - 60,
            behavior: "smooth"
        });
    });
});