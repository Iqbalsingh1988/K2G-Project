(function ($) {


    $(".toggler").on('click', function(){
        // $(".menu").toggleClass("active");
    });

    //  $('.music-btn').on('click', function() {
    //     const audio = $(this).closest('li').find('.web-audio')[0];

    //     $('.web-audio').each(function() {
    //         if (this !== audio) {
    //             this.pause();
    //             this.currentTime = 0;
    //         }
    //     });

    //     if (audio.paused) {
    //         audio.play();
    //     } else {
    //         audio.pause();
    //     }
    // });

    $('.music-btn').on('click', function() {
        const $btn = $(this);
        const $li = $btn.closest('li');
        const audio = $li.find('.web-audio')[0];

        // Pause all other audios and reset icons
        $('.web-audio').each(function() {
        if (this !== audio) {
            this.pause();
            this.currentTime = 0;
        }
        });
        $('.music-btn .music-on').hide();
        $('.music-btn .music-off').show();

        // Toggle play/pause for current audio
        if (audio.paused) {
        audio.play();
        $btn.find('.music-off').hide();
        $btn.find('.music-on').show();
        } else {
        audio.pause();
        $btn.find('.music-on').hide();
        $btn.find('.music-off').show();
        }

        // When audio ends, revert icons automatically
        $(audio).off('ended').on('ended', function() {
        $btn.find('.music-on').hide();
        $btn.find('.music-off').show();
        });
    });

    // $(".music-btn").on('click', function(){
    //     $()
    // });

    // Banner slider
    // if($(".header__slider").length) {
    //     // let $swiperSelector = $('.header__slider');
    //         // $swiperSelector.each(function(index) {
    //         // let $this = $(this);
    //         // $this.addClass('swiper-slider-' + index);
            
    //         // let dragSize = $this.data('drag-size') ? $this.data('drag-size') : 170;
    //         // let freeMode = $this.data('free-mode') ? $this.data('free-mode') : false;
    //         // let loop = $this.data('loop') ? $this.data('loop') : false;
    //         const headerSlider = new Swiper('.header__slider', {
    //             clickable:'true',
    //             slidesPerView: 5,
    //             // slidesPerView: "auto",
    //             centeredSlidesBounds: true,
    //             centeredSlides: true,
    //             spaceBetween: 16,
    //             // loop: loop,
    //             // freeMode: freeMode,
    //             // loop: true,
    //             scrollbar: {
    //                 el: ".hs__progressbar",
    //                 // draggable: true,
    //                 // dragSize: dragSize
    //             },
    //             breakpoints: {
    //                 320: {
    //                     slidesPerView: 1,
    //                 },
    //                 600: {
    //                     slidesPerView: 2,
    //                 },
    //                 992: {
    //                     slidesPerView: 3,
    //                 },
    //                 1200: {
    //                     slidesPerView: 5,
    //                 },
    //             }
    //         });
    //     // });
    // }
    if($(".header__slider").length) {
        const headerSlider = new Swiper('.header__slider', {
            clickable:'true',
            // slidesPerView: 5,
            slidesPerView: "auto",
            centeredSlidesBounds: true,
            grabCursor: true,
            centeredSlides: true,
            // spaceBetween: 77,
            // loop: false,
            loop: true,
            // watchSlidesProgress: true,
            scrollbar: {
                el: ".hs__progressbar",
                draggable: true,
            },
            // pagination: {
            //     el: ".hs__progressbar",
            //     clickable: true,
            //     dynamicBullets: true,
            // },
            breakpoints: {
                220: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                600: {
                    slidesPerView: 3,
                    spaceBetween: 0,
                },
                992: {
                    slidesPerView: 5,
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 0,
                },
                1500: {
                    slidesPerView: 5,
                    // spaceBetween: 20,
                },
            }
        });
    }

   


    // art gallery slider
    if($(".artgallery__slider").length) {
        const artGallerySlider = new Swiper(".artgallery__slider", {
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
                    slidesPerView: 1.6,
                    spaceBetween: 40,
                    simulateTouch: false,
                },
                992: {
                    slidesPerView: 1.9,
                    spaceBetween: 40,
                    simulateTouch: false,
                },
                1200: {
                    slidesPerView: 1.9,
                    spaceBetween: 40,
                    simulateTouch: false,
                },
            }
        });
    }

    // filter item slider
    if($(".filteritem__slider").length) {
        const filteritemSlider = new Swiper(".filteritem__slider", {
            slidesPerView: 3,
            // autoplay: {
            //     delay: 5000,
            // },
            spaceBetween: 16,
            loop: true,
            navigation: {
                prevEl: ".prev-btn-filteritem",
                nextEl: ".next-btn-filteritem",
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
    
    // fquote slider
    if($(".fquote__slider").length) {
        const fquoteSlider = new Swiper(".fquote__slider", {
            slidesPerView: 1,
            autoplay: {
                delay: 5000,
            },
            spaceBetween: 20,
            loop: true,
            navigation: {
                prevEl: ".prev-btn-fquote",
                nextEl: ".next-btn-fquote",
            },
            pagination: {
                        el: ".fquote__pagination",
                        clickable: true,
                    },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                     pagination: {
                        el: ".fquote__pagination",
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

    // img add in background
    if ($('.bg_img').length) {
        $('.bg_img').each(function(){
            const el = $(this),
            src = el.attr('src'),
            parent = el.parent();
            parent.css({
                'background-image': `url(${src})`,
                'background-size': 'cover',
                'background-position': '50% 50%',
                'background-repeat': 'no-repeat',
            });
            el.hide();
        });
    }

    if ($('.artist__section .single__item').length) {
        $('.artist__section .single__item').click(function() {
            $('.single__item').removeClass('active');
            $(this).addClass('active');
        });
    }

    // baithak slider
    if($(".baithak__slider").length) {
        const baithakSlider = new Swiper(".baithak__slider", {
            slidesPerView: 1,
            // autoplay: {
            //     delay: 5000,
            // },
            spaceBetween: 20,
            loop: true,
            // navigation: {
            //     prevEl: ".prev-btn-baithak",
            //     nextEl: ".next-btn-baithak",
            // },
            pagination: {
                el: ".baithak__pagination",
                clickable: true,
            },
            speed: 600,
            
        });
    }

    // // virtual gallery tabs
    // if ($('.vgallery__nav__tabs').length) {
    //     $(' .vg__tab').on("click",function(e){ 
    //         e.preventDefault(); 
    //         $(".vgallery__section .tab__details").removeClass('tab-active');
    //         $(".vgallery__section .tab__details[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
    //         $(".vg__tab").removeClass('active');
    //         $(this).addClass('active');

            
    //     });
    // }

    // // virtual gallery slider
    // if($(".vgallery__slider").length) {
    //     let vGallerySlider = new Swiper(".vgallery__slider", {
    //         slidesPerView: "auto",
    //         centeredSlides: true,
    //         // autoplay: {
    //         //     delay: 5000,
    //         // },
    //         loop: true,
    //         observer: true,
    //         observerParents: true,
    //         navigation: {
    //             prevEl: ".prev-btn-vgallery",
    //             nextEl: ".next-btn-vgallery",
    //         },
    //         speed: 600,
            
    //     });
    // }

    // // vgallery slider new function
    // let vGallerySlider;

    // // Initialize Swiper function
    // function initVGallerySlider() {
    //     if ($(".vgallery__slider").length) {
    //         if (vGallerySlider && vGallerySlider.destroy) {
    //             vGallerySlider.destroy(true, true);
    //         }

    //         vGallerySlider = new Swiper(".vgallery__slider", {
    //             slidesPerView: "auto",
    //             centeredSlides: true,
    //             centeredSlidesBounds: true,
    //             loop: true,
    //             observer: true,
    //             observeParents: true,
    //             navigation: {
    //                 prevEl: ".prev-btn-vgallery",
    //                 nextEl: ".next-btn-vgallery",
    //             },
    //             speed: 600,
    //             breakpoints: {
    //             220: {
    //                 slidesPerView: 1.08,
    //                 spaceBetween: 6,
    //             },
    //             600: {
    //                 slidesPerView: "auto",
    //                 spaceBetween: 0,
    //             },
    //             992: {
    //                 slidesPerView: "auto",
    //             },
    //             1200: {
    //                 slidesPerView: "auto",
    //             },
    //         }
    //         });
    //     }
    // }

    // // On load → initialize Swiper
    // initVGallerySlider();

    // // Tabs click handler
    // if ($('.vgallery__nav__tabs').length) {
    //     $('.vg__tab').on("click", function (e) {
    //         e.preventDefault();

    //         // Switch tab active states
    //         $(".vgallery__section .tab__details").removeClass('tab-active');
    //         $(".vgallery__section .tab__details[data-id='" + $(this).attr('data-id') + "']").addClass("tab-active");
    //         $(".vg__tab").removeClass('active');
    //         $(this).addClass('active');

    //         // Reinitialize Swiper after content change
    //         setTimeout(() => {
    //             initVGallerySlider();
    //         }, 100); // small delay ensures DOM update completed
    //     });
    // }


//     // store Swiper instances by tab id
// const vGallerySwipers = {};

// // common Swiper options (reuse)
// const vGalleryOptions = {
//     slidesPerView: "auto",
//     centeredSlides: true,
//     centeredSlidesBounds: true,
//     loop: true,
//     observer: true,
//     observeParents: true,
//     speed: 600,
//     breakpoints: {
//         220: {
//             slidesPerView: 1.08,
//             spaceBetween: 6,
//         },
//         600: {
//             slidesPerView: "auto",
//             spaceBetween: 0,
//         },
//         992: {
//             slidesPerView: "auto",
//         },
//         1200: {
//             slidesPerView: "auto",
//         },
//     }
// };

// // initialize Swiper for a specific tab container (jQuery element or DOM element)
// function initVGalleryForTab($tabContainer) {
//     const tabEl = $tabContainer instanceof jQuery ? $tabContainer[0] : $tabContainer;
//     if (!tabEl) return;

//     const id = tabEl.getAttribute('data-id') || ('tab-' + Math.random());
//     const sliderEl = tabEl.querySelector('.vgallery__slider');

//     if (!sliderEl) return;

//     // destroy existing instance if present
//     if (vGallerySwipers[id] && vGallerySwipers[id].destroy) {
//         try { vGallerySwipers[id].destroy(true, true); } catch (e) { /* ignore */ }
//         delete vGallerySwipers[id];
//     }

//     // find navigation buttons inside this tab's wrapper (scoped)
//     const prevBtn = tabEl.querySelector('.prev-btn-vgallery');
//     const nextBtn = tabEl.querySelector('.next-btn-vgallery');

//     // clone options and assign navigation as elements
//     const options = Object.assign({}, vGalleryOptions, {
//         navigation: {
//             prevEl: prevBtn || undefined,
//             nextEl: nextBtn || undefined
//         }
//     });

//     // create Swiper instance and store it
//     const swiperInstance = new Swiper(sliderEl, options);
//     vGallerySwipers[id] = swiperInstance;
//     return swiperInstance;
// }


let vGallerySwipers = {}; // store swiper instances by tab id

function initVGallerySliderForTab($tabContainer) {
    const tabEl = $tabContainer[0];
    const tabId = $tabContainer.attr('data-id');
    const sliderEl = $tabContainer.find('.vgallery__slider')[0];

    if (!sliderEl) return;

    // Destroy existing swiper if exists
    // if (vGallerySwipers[tabId] && vGallerySwipers[tabId].destroy) {
    //     try {
    //         vGallerySwipers[tabId].destroy(true, true);
    //     } catch (err) {}
    //     delete vGallerySwipers[tabId];
    // }
    if (vGallerySwipers[tabId]) {
        vGallerySwipers[tabId].update();
        return;
    }

    // Find prev/next buttons *inside* this tab
    const prevBtn = $tabContainer.find('.prev-btn-vgallery')[0];
    const nextBtn = $tabContainer.find('.next-btn-vgallery')[0];

    // Init Swiper with scoped buttons
    const swiper = new Swiper(sliderEl, {
        slidesPerView: "auto",
        centeredSlides: true,
        centeredSlidesBounds: true,
        loop: true,
        observer: true,
        observeParents: true,
        speed: 600,
        navigation: {
            prevEl: prevBtn,
            nextEl: nextBtn,
        },
        breakpoints: {
            220: { slidesPerView: 1.08, spaceBetween: 6 },
            600: { slidesPerView: 1.32, spaceBetween: 40},
            992: { slidesPerView: 1.32, spaceBetween: 40},
            1200: { slidesPerView: 1.32, spaceBetween: 40 },
        }
    });

    vGallerySwipers[tabId] = swiper;
    return swiper;
}

// if ($(window).width() >= 992) {
//         const $activeTab = $(".vgallery__section .tab__details.tab-active").length
//             ? $(".vgallery__section .tab__details.tab-active").first()
//             : $(".vgallery__section .tab__details").first();
//         if ($activeTab.length) initVGallerySliderForTab($activeTab);
//     }

function initActiveTabSlider() {
    const $activeTab = $(".vgallery__section .tab__details.tab-active").length
        ? $(".vgallery__section .tab__details.tab-active").first()
        : $(".vgallery__section .tab__details").first();

    if ($activeTab.length) initVGallerySliderForTab($activeTab);
}

// ✅ Initialize slider for current active tab (desktop + mobile)
initActiveTabSlider();

    // Tabs click handler (desktop only)
    if ($('.vgallery__nav__tabs').length) {
        $('.vg__tab').on("click", function (e) {
            e.preventDefault();

            // if ($(window).width() < 992) return; // only run slider logic on desktop

            const tabId = $(this).attr('data-id');

            // Switch tab active states
            $(".vgallery__section .tab__details").removeClass('tab-active');
            const $targetTab = $(".vgallery__section .tab__details[data-id='" + tabId + "']");
            $targetTab.addClass("tab-active");

            $(".vg__tab").removeClass('active');
            $(this).addClass('active');

            // Initialize or update the Swiper for this tab
            setTimeout(() => {
                initVGallerySliderForTab($targetTab);
                const swiper = vGallerySwipers[tabId];
                if (swiper && swiper.update) swiper.update();
            }, 100);
        });
    }

    $(window).on('resize', function () {
    Object.keys(vGallerySwipers).forEach(id => {
        if (vGallerySwipers[id] && vGallerySwipers[id].update) {
            vGallerySwipers[id].update();
        }
    });
});


    // blog tabs
    if ($('.blog__nav__tabs').length) {
        $(' .blog__tab').on("click",function(e){ 
            e.preventDefault(); 
            $(".blogh__section .tab__details").removeClass('tab-active');
            $(".blogh__section .tab__details[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
            $(".blog__tab").removeClass('active');
            $(this).addClass('active');

            
        });
    }

    // recommend slider
    // if($(".recommend__slider").length) {
    //     let recommendSlider = new Swiper(".recommend__slider", {
    //         slidesPerView: "auto",
    //         centeredSlides: true,
    //         centeredSlidesBounds: true,
    //         // loop: true,
    //         // observer: true,
    //         // observerParents: true,
    //         navigation: {
    //             prevEl: ".prev-btn-recommend",
    //             nextEl: ".next-btn-recommend",
    //         },
    //         speed: 600,
            
    //     });
    // }

    // new recommend slider
//     if ($(".recommend__slider").length) {
//     let recommendSlider = new Swiper(".recommend__slider", {
//         slidesPerView: "auto",
//         slidesPerView: 4,
//         // centeredSlides: true,
//         // centeredSlidesBounds: true,
//         loop: true,
//         navigation: {
//             prevEl: ".prev-btn-recommend",
//             nextEl: ".next-btn-recommend",
//         },
//         speed: 600,

//         on: {
//             init: function () {
//                 updateRecommendContent();
//             },
//             slideChangeTransitionStart: function () {
//                 // Smoothly shrink all slides when transition starts
//                 $(".recommend__slider .swiper-slide").each(function () {
//                     $(this).find(".content__wrap_lg").removeClass("expanded").addClass("clamped");
//                     $(this).find(".content__wrap_lg").removeClass("expanded").addClass("visible");
//                 });
//             },
//             slideChangeTransitionEnd: function () {
//                 // Expand the centered (active) slide
//                 updateRecommendContent();
//             },
//         },
//     });

//     // Function to toggle content visibility
//     function updateRecommendContent() {
//         $(".recommend__slider .swiper-slide").each(function () {
//             const $slide = $(this);
//             if ($slide.hasClass("swiper-slide-active")) {
//                 // Centered slide — show longer text
//                 $slide.find(".content__wrap_lg").removeClass("clamped").addClass("expanded");
//                 $slide.find(".content__wrap_sm").removeClass("visible").addClass("hidden");
//             } else {
//                 // Other slides — show trimmed text
//                 $slide.find(".content__wrap_lg").removeClass("expanded").addClass("clamped");
//                 $slide.find(".content__wrap_sm").removeClass("hidden").addClass("visible");
//             }
//         });
//     }
// }

        // Recommend Slider with smooth line clamp transition
        if ($(".recommend__slider").length) {
            let recommendSlider = new Swiper(".recommend__slider", {
                slidesPerView: "auto",
                centeredSlides: true,
                centeredSlidesBounds: true,
                loop: true,
                navigation: {
                    prevEl: ".prev-btn-recommend",
                    nextEl: ".next-btn-recommend",
                },
                speed: 600,
                // on: {
                //     init: function () {
                //         updateRecommendClamp();
                //     },
                //     slideChange: function () {
                //         // Wait a tick so Swiper updates its classes
                //         setTimeout(updateRecommendClamp, 50);
                //     },
                // },
                breakpoints: {
                220: {
                    slidesPerView: 1.20,
                    spaceBetween: 16,
                    simulateTouch: true,
                },
                600: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                    simulateTouch: true,
                },
                992: {
                    slidesPerView: 2.5,
                    spaceBetween: 20,
                    simulateTouch: true,
                },
                1200: {
                    slidesPerView: 3.6,
                    spaceBetween: 20,
                    simulateTouch: false,
                },
            }
            });

            // function updateRecommendClamp() {
            //     const $slides = $(".recommend__slider .swiper-slide");
            //     $slides.each(function () {
            //         const $slide = $(this);
            //         const $content = $slide.find(".content__wrap_lg");

            //         if ($slide.hasClass("swiper-slide-active")) {
            //             $content.removeClass("clamped").addClass("expanded");
            //         } else {
            //             $content.removeClass("expanded").addClass("clamped");
            //         }
            //     });
            // }
        }
       
    //    recommend slick slider
        // if ($(".recommend__slider").length) {
        //     // let recommedSlider = $(".recommend__slider");
        //     $(".recommend__slider").slick({
        //         dots: true,
        //         infinite: true,
        //         speed: 300,
        //         slidesToShow: 1,
        //         centerMode: true,
        //         variableWidth: true
        //         });

        // }


       // Custom Dropdown Select
        function DropDown(el) {
            this.dd = el;
            this.placeholder = this.dd.children('span');
            this.opts = this.dd.find('ul.custom__select-list li');
            this.val = '';
            this.index = -1;
            this.initEvents();
        }

        DropDown.prototype = {
            initEvents: function () {
                const obj = this;

                // Toggle dropdown open/close
                obj.dd.on('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    if ($(e.target).closest('ul.custom__select-list').length) return;
                    // Close all others before opening the clicked one
                    $('.custom__select-wrapper').not(obj.dd).removeClass('active');
                    obj.dd.toggleClass('active');
                });

                // Handle option selection
                obj.opts.on('click', function () {
                    const opt = $(this);
                    obj.val = opt.text().trim();
                    obj.index = opt.index();
                    obj.placeholder.text(obj.val);
                    opt.addClass('selected').siblings().removeClass('selected');

                    // Close dropdown after selecting
                    obj.dd.removeClass('active');
                    const dropdownId = obj.dd.attr('id');
                    const tabId = opt.data('id');
                    // 👉 If it's the blog dropdown, update the blog tabs
                    if (tabId) {
                        if (dropdownId === 'select-blog') {
                            $(".blog__tab[data-id='" + tabId + "']").trigger('click');
                        } else if (dropdownId === 'select-vgallery') {
                            $(".vg__tab[data-id='" + tabId + "']").trigger('click');
                        }
                    }
                });
            },
            getValue: function () {
                return this.val;
            },
            getIndex: function () {
                return this.index;
            },
        };

        $(function () {
            // Initialize for all three dropdowns
            const ddStyle = new DropDown($('#select-Style'));
            const ddMedium = new DropDown($('#select-Medium'));
            const ddPrice = new DropDown($('#select-Price'));
            const ddBlog = new DropDown($('#select-blog'));
            const ddVgallery = new DropDown($('#select-vgallery'));

            // Close dropdowns when clicking outside
            $(document).on('click', function () {
                $('.custom__select-wrapper').removeClass('active');
            });
        });


    // keypoint slider
    if($(".keypoint__slider").length) {
        const keypointSlider = new Swiper(".keypoint__slider", {
            slidesPerView: 1,
            // autoplay: {
            //     delay: 5000,
            // },
            // loop: true,
            pagination: {
                el: ".keypoint__pagination",
                clickable: true,
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1.15,
                },
                600: {
                    slidesPerView: 2.2,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4,
                },
            }
            
        });
    }

    
})(jQuery);