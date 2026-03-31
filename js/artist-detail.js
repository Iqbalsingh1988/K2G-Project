(function ($) {

// Artist Detail Awards Slider Start
    if($(".artist_detail_awards_slider").length) {
        const you_may_likeSlider = new Swiper(".artist_detail_awards_slider", {
            slidesPerView: 2,
            spaceBetween: 16,
            loop: true,
            navigation: {
                prevEl: ".prev-btn-artist_awards",
                nextEl: ".next-btn-artist_awards",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                    spaceBetween: 14,
                    centeredSlides: true,
                },
                768: {
                    slidesPerView: 2,
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
            }
        });
    }
// Artist Detail Awards Slider End

// Tabbing js start 
if (document.querySelector(".artist_tabs")) {

    document.querySelectorAll(".artist_tabs li").forEach(function(tab){

        tab.addEventListener("click", function(){

            document.querySelectorAll(".artist_tabs li").forEach(function(el){
                el.classList.remove("active");
            });

            this.classList.add("active");

            let tabId = this.getAttribute("data-tab");

            document.querySelectorAll(".artist_detail_right").forEach(function(content){
                content.classList.remove("active");
            });

            document.getElementById(tabId).classList.add("active");

        });

    });

}

// Gallery Slider Nav & Thumb Start 
if (document.querySelector(".gallery-big-slider")) {

    // Initialize thumbnail slider
    const thumbs = new Swiper(".gallery-thumb-slider", {
        slidesPerView: 5,
        spaceBetween: 10,
        loop: true,
        centeredSlides: false,
        slideToClickedSlide: true,
        watchSlidesProgress: true,
        navigation: {
            nextEl: ".next-btn-thumb-gallery",
            prevEl: ".prev-btn-thumb-gallery",
        },
        breakpoints: {

            0: {
                slidesPerView: 3
            },

            767: {
                slidesPerView: 4
            },

            991: {
                slidesPerView: 5
            }

        }
    });

    // Initialize big slider
    const slider = new Swiper(".gallery-big-slider", {
        slidesPerView: 1,
        loop: true,
        centeredSlides: true,
        thumbs: {
            swiper: thumbs
        }
    });

    // Sync arrows manually
    const nextArrow = document.querySelector(".next-btn-thumb-gallery");
    const prevArrow = document.querySelector(".prev-btn-thumb-gallery");

    if(nextArrow){
        nextArrow.addEventListener("click", function(){
            slider.slideNext(); // moves big slider
        });
    }

    if(prevArrow){
        prevArrow.addEventListener("click", function(){
            slider.slidePrev(); // moves big slider
        });
    }

    // Play button click → go to video slide (index 2)
    const playBtn = document.querySelector(".gallery-play-btn a");
    if(playBtn){
        playBtn.addEventListener("click", function(e){
            e.preventDefault();
            slider.slideToLoop(2); // 3rd slide (video)
        });
    }

}


// Exhibition Slider Start
if($(".exhibition_slider").length) {
    const you_may_likeSlider = new Swiper(".exhibition_slider", {
        slidesPerView: 2,
        spaceBetween: 16,
        loop: true,
        navigation: {
            prevEl: ".prev-btn-exhibition",
            nextEl: ".next-btn-exhibition",
        },
        speed: 600,
        breakpoints: {
            220: {
                slidesPerView: 1,
                spaceBetween: 14,
                centeredSlides: true,
            },
            600: {
                slidesPerView: 1,
                spaceBetween: 16,
                centeredSlides: false,
            },
            992: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 2,
                spaceBetween: 16,
            },
        }
    });
}
// Exhibition Slider End


//  Press Media Slider Start
// ==== Articles JS
if($(".press_articles_slider").length) {
    const you_may_likeSlider = new Swiper(".press_articles_slider", {
        slidesPerView: 2,
        spaceBetween: 16,
        loop: true,
        navigation: {
            prevEl: ".prev-btn-notable-works",
            nextEl: ".next-btn-notable-works",
        },
        speed: 600,
        breakpoints: {
            220: {
                slidesPerView: 1,
                spaceBetween: 14,
                centeredSlides: true,
            },
            600: {
                slidesPerView: 1,
                spaceBetween: 16,
                centeredSlides: false,
            },
            992: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 2,
                spaceBetween: 16,
            },
        }
    });
}

// ==== Reviews/Testimonials JS
if($(".press_testimonials_slider").length) {
    const you_may_likeSlider = new Swiper(".press_testimonials_slider", {
        slidesPerView: 2,
        spaceBetween: 16,
        loop: true,
        navigation: {
            prevEl: ".prev-btn-notable-works",
            nextEl: ".next-btn-notable-works",
        },
        speed: 600,
        breakpoints: {
            220: {
                slidesPerView: 1,
                spaceBetween: 14,
                centeredSlides: true,
            },
            600: {
                slidesPerView: 1,
                spaceBetween: 16,
                centeredSlides: false,
            },
            992: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 2,
                spaceBetween: 16,
            },
        }
    });
}
// Press Media Slider End


//  Notable Works Slider Start
if($(".notable_works_slider").length) {
    const you_may_likeSlider = new Swiper(".notable_works_slider", {
        slidesPerView: 2,
        spaceBetween: 16,
        loop: true,
        navigation: {
            prevEl: ".prev-btn-notable-works",
            nextEl: ".next-btn-notable-works",
        },
        speed: 600,
        breakpoints: {
            220: {
                slidesPerView: 1,
                spaceBetween: 14,
                centeredSlides: true,
            },
           
            767: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 2,
                spaceBetween: 16,
            },
        }
    });
}
// Notable Works Slider End

// Notable Works Popup Start
// Open 
$(".notable_works_popup").click(function () {
    $(".notable_popup_body").addClass("notable_popup_body_show");
    $("html, body").css("overflow-y", "hidden");
});

// Close
$(".notable_video_popup_close, .notable_popup_back").click(function () {
    $(".notable_popup_body").removeClass("notable_popup_body_show");
    $("html, body").css("overflow-y", "visible");
});
// Notable Works Popup end
})(jQuery);