
(function ($) {


        const scrollAmount = 300;

        // $(".filter-arrow.right-arrow").on("click", function() {
        //     const $wrapper = $(this).siblings(".filter__search");
        //     $wrapper.animate({ scrollLeft: $wrapper.scrollLeft() + scrollAmount }, 400);
        // });

        // $(".filter-arrow.left-arrow").on("click", function() {
        //     const $wrapper = $(this).siblings(".filter__search");
        //     $wrapper.animate({ scrollLeft: $wrapper.scrollLeft() - scrollAmount }, 400);
        // });

        // $(".filter-arrow.left-arrow").click(function(){
        //     setTimeout($(".product__listing--section .filter__search").animate( { scrollLeft: '-=300' }, 100),100);
        // });
        // $(".filter-arrow.right-arrow").click(function(){
        //     setTimeout($(".product__listing--section .filter__search").animate( { scrollLeft: '-=300' }, 100),100);
        // });


         // on scroll fix section and stick to the particular section
        function getNavbarHeight() {
            return $('.navbar').outerHeight(true);
        }

        const navbarHeight = getNavbarHeight();
        console.log("Navbar Height: " + navbarHeight + "px");

        $(window).on('scroll', function() {
            var scrollTop = $(this).scrollTop();
            
            if (scrollTop > navbarHeight) {
                console.log("Scrolled past navbar");
            }
        });


        // $('.content-section').css('margin-top', navbarHeight + 'px');

        $('.scroll__fix_section').css({
            'position': 'sticky',
            'top': navbarHeight + 'px',
            'z-index': '5'
        });

        $(window).on('resize', function() {
            const newNavbarHeight = getNavbarHeight();
            $('.scroll__fix_section').css('top', newNavbarHeight + 'px');
        });

         // filter search slider
            if($(".filter__search_slider").length) {
                const filterSearchSlider = new Swiper(".filter__search_slider", {
                    // slidesPerView: "auto",
                     slidesPerView: 6,
                    spaceBetween: 15,
                    // autoplay: {
                    //     delay: 5000,
                    // },
                    loop: false,
                    navigation: {
                        prevEl: ".filter-arrow.left-arrow",
                        nextEl: ".filter-arrow.right-arrow",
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
                            slidesPerView: 6,
                            spaceBetween: 15,
                        },
                    }
                });
            }

        // custom filter on product listing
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
            const plPrice = new DropDown($('#select-pl-price'));
            const plArtist = new DropDown($('#select-pl-artist'));
            const plMedium = new DropDown($('#select-pl-medium'));
            const plSurface = new DropDown($('#select-pl-surface'));
            const plSize = new DropDown($('#select-pl-size'));
            const plTemp1 = new DropDown($('#select-pl-temp-1'));
            const plTemp2 = new DropDown($('#select-pl-temp-2'));
            const plTemp3 = new DropDown($('#select-pl-temp-3'));

            // Close dropdowns when clicking outside
            $(document).on('click', function () {
                $('.custom__select-wrapper').removeClass('active');
            });
        }); 


        $(".sort-btn-lg").on('click', function(){
            $(".filter-dropdown").addClass("active");
        })
        $(".filter-dd-close").on('click', function(){
            $(".filter-dropdown").removeClass("active");
        })

        $(".filter_btn").on('click', function(){
            $(".filter__sm--options").toggleClass("active");
        })
        $(".close-filter").on('click', function(){
            $(".filter__sm--options").removeClass("active");
        })
        $(".sort_btn").on('click', function(){
            $(".filter__sm--sorting").toggleClass("active");
        })
        $(".close-sorting").on('click', function(){
            $(".filter__sm--sorting").removeClass("active");
        })


})(jQuery);