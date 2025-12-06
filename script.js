// carousel.js - Karusel funksiyalari

document.addEventListener('DOMContentLoaded', function() {
    // Karusel elementlarini tanlash
    const carousel = document.querySelector('.custom-carousel');
    const slides = document.querySelector('.carousel-slides');
    const slideItems = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const indicators = document.querySelectorAll('.carousel-indicator');
    
    if (!carousel) return; // Karusel yo'q bo'lsa ishlamaslik
    
    let currentSlide = 0;
    const totalSlides = slideItems.length;
    
    // Karuselni boshlash
    function initCarousel() {
        updateCarousel();
        startAutoSlide();
    }
    
    // Karuselni yangilash
    function updateCarousel() {
        // Slaydlarni siljitish
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Indikatorlarni yangilash
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Keyingi slaydga o'tish
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    // Oldingi slaydga o'tish
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // Muayyan slaydga o'tish
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }
    
    // Avtomatik slayd o'zgarishi
    let autoSlideInterval;
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000); // Har 5 soniyada
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Tugmalarga hodisa qo'shish
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    // Indikatorlarga hodisa qo'shish
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            goToSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    
    // Karusel ustiga sichqoncha kelganda to'xtatish
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
    
    // Mobil qurilmalar uchun touch hodisalari
    let startX = 0;
    let endX = 0;
    
    carousel.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        stopAutoSlide();
    });
    
    carousel.addEventListener('touchmove', function(e) {
        endX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', function() {
        const threshold = 50;
        
        if (startX - endX > threshold) {
            // Chapga tortildi - keyingi slayd
            nextSlide();
        } else if (endX - startX > threshold) {
            // O'ngga tortildi - oldingi slayd
            prevSlide();
        }
        
        startAutoSlide();
    });
    
    // Karuselni ishga tushirish
    initCarousel();
});