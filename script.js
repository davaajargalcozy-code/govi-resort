// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.8rem 10%';
    } else {
        navbar.style.padding = '1.2rem 10%';
    }
});

// Энгийн console мэдэгдэл
console.log("Govi Resort Website Loaded.");