// JavaScript សម្រាប់បន្ថែម Interactive ទៅលើ Category និង Product Cards
document.addEventListener('DOMContentLoaded', () => {

    // 1. ចុចលើ Category ដើម្បបង្ហាញ Effect
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            // លុប active class ពី card ផ្សេងទៀត
            categoryCards.forEach(c => c.style.border = 'none');
            // បន្ថែម border ពណ៌បៃតងលើ card ដែលបានចុច
            card.style.border = '2px solid #0F4A28';
        });
    });

    // 2. Hover Effect លើ Product Cards (Smooth Scale)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
            card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
            card.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.02)';
        });
    });

});
