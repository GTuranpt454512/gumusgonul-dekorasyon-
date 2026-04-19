// Mobil Hamburger Menü İşlevi
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger) {
    hamburger.addEventListener('click', () => {
        // Menü açılıp kapanma kontrolü
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '60px';
        navLinks.style.right = '0';
        navLinks.style.background = '#fff';
        navLinks.style.width = '100%';
        navLinks.style.textAlign = 'center';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    });
}

// Menü linklerine tıklandığında sayfayı yumuşak kaydırma (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Mobilde linke tıklanınca menüyü otomatik kapat
        if (window.innerWidth <= 768) {
            navLinks.style.display = 'none';
        }

        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});