   // Упрощенная инициализация только необходимых скриптов
        document.addEventListener('DOMContentLoaded', function() {
            // Инициализация мобильного меню
            const menuToggle = document.querySelector('.mobile-menu-toggle');
            const nav = document.querySelector('nav');
            
            if (menuToggle && nav) {
                menuToggle.addEventListener('click', function() {
                    nav.classList.toggle('active');
                });
            }
            
            // Инициализация слайдера (если необходим)
            if (typeof MasterSlider !== 'undefined') {
                // Код инициализации MasterSlider
            }
        });