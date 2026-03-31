(function ($) {

    // fquote slider
    if($(".product_detail_slider").length) {
        const fquoteSlider = new Swiper(".product_detail_slider", {
            slidesPerView: 1,
            autoplay: {
                delay: 5000,
            },
            spaceBetween: 20,
            loop: true,
            pagination: {
                        el: ".product__detail__pagination",
                        clickable: true,
                    },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                     pagination: {
                        el: ".product__detail__pagination",
                        clickable: true,
                    },
                },
                768: {
                    slidesPerView: 1,
                    pagination: false,
                },
                992: {
                    slidesPerView: 1,
                },
                1200: {
                    slidesPerView: 1,
                },
            }
        });
    }

  

     // Impressions experienced platform section start slider
    if($(".imperssions_experienced_slider").length) {
        const keypointSlider = new Swiper(".imperssions_experienced_slider", {
            slidesPerView: 1,
            pagination: {
                el: ".imperssions_experienced_pagination",
                clickable: true,
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                },
                600: {
                    slidesPerView: 1,
                },
                992: {
                    slidesPerView: 1,
                },
                1200: {
                    slidesPerView: 1,
                },
            }
            
        });
    }



    // You may like item slider
    if($(".you_may_like__slider").length) {
        const you_may_likeSlider = new Swiper(".you_may_like__slider", {
            slidesPerView: 3,
            spaceBetween: 16,
            loop: true,
            navigation: {
                prevEl: ".prev-btn-you_may_like",
                nextEl: ".next-btn-you_may_like",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1.15,
                    spaceBetween: 14,
                    centeredSlides: true,
                },
                600: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                    centeredSlides: false,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 8,
                },
            }
        });
    }

// Default active on first item
$(".higher_active-box").eq(0).addClass("active_hotspot");
$(".about_art_left").eq(0).addClass("active_hotspot");

// On click activate same index item
$(".higher_active-box").on("click", function () {
    let index = $(this).index(".higher_active-box");

    // Remove all active
    $(".higher_active-box").removeClass("active_hotspot");
    $(".about_art_left").removeClass("active_hotspot");

    // Add active on clicked hotspot + related left item
    $(".higher_active-box").eq(index).addClass("active_hotspot");
    $(".about_art_left").eq(index).addClass("active_hotspot");
});



 // mobile about art slider
    if($(".mobile_about_art_slider").length) {
        const you_may_likeSlider = new Swiper(".mobile_about_art_slider", {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
           pagination: {
                el: ".mobile_about_art_pagination",
                clickable: true,
            },
            speed: 600,
        });
    }

        // timeline slider
     if($(".timeline__slider").length) {
        const timelineSlider = new Swiper(".timeline__slider", {
            slidesPerView: 5,
            centeredSlides: true,
            centeredSlidesBounds: true,
            simulateTouch: false,
             navigation: {
                prevEl: ".prev-btn-timeline",
                nextEl: ".next-btn-timeline",
            },
            loop: true,
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1.2,
                    spaceBetween: 20,
                    simulateTouch: true,
                    pagination: {
                        el: ".timeline__pagination",
                        dynamicBullets: true,
                        clickable: true,
                    },
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 0,
                    simulateTouch: false,
                    pagination: false,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4.7,
                },
            }
        });
    }




// Dimension pop up start 
$(".open_dimension_popup").click(function () {
    $(".popup_body").addClass("popup_body_show");
    $("html, body").css("overflow-y", "hidden");
});

$(".video_popup_close, .popup_back").click(function () {
    $(".popup_body").removeClass("popup_body_show");
    $("html, body").css("overflow-y", "visible");
});




})(jQuery);