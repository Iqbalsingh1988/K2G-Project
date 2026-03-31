(function ($) {

// ======= Featured Articles JS Start ======= 
if($(".featured_articles_slider").length) {
        const featuredArticlesSlider = new Swiper(".featured_articles_slider", {
            // slidesPerView: "auto",
            centeredSlides: true,
            centeredSlidesBounds: true,
            // autoplay: {
            //     delay: 5000,
            // },
            loop: true,
            navigation: {
                prevEl: ".prev-btn-gallery",
                nextEl: ".next-btn-gallery",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1.1,
                    spaceBetween: 8,
                    centeredSlides: true,
                    simulateTouch: true,
                },
                600: {
                    slidesPerView: 1.3,
                    spaceBetween: 50,
                    simulateTouch: false,
                },
                992: {
                    slidesPerView: 1.4,
                    spaceBetween: 80,
                    simulateTouch: false,
                },
                1200: {
                    slidesPerView: 1.62,
                    spaceBetween: 120,
                    simulateTouch: false,
                },
            }
        });
    }
// ======= Featured Articles JS End ======= 

})(jQuery);