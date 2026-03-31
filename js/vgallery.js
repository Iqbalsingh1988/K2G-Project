(function($){

     function setFullHeightSection() {

        let navbarHeight = $('.navbar').outerHeight(true);
        let windowHeight = $(window).height();

        let sectionHeight = windowHeight - navbarHeight;

        // console.log("Navbar Height:", navbarHeight);
        // console.log("Section Height:", sectionHeight);

        $('.vgallery_section').css({
            height: sectionHeight + "px",
            overflowY: "auto"
        });

        $('.scroll__fix_section').css({
            top: navbarHeight + "px"
        });
    }

        function setFullHeightRoom() {
        let snavbarHeight = $('.navbar').outerHeight(true);
        let swindowHeight = $(window).height();
        let ssectionHeight = swindowHeight + snavbarHeight;
        $('.navbar').css({
            display: "none"
        })
        // console.log(navbarHeight);
         $('.gallery_room').css({
            height: ssectionHeight + "px",
            overflowY: "auto"
        });
    }

    setFullHeightSection();



    $(window).on("resize", function () {
        setFullHeightSection();
    });
    

    $(".participating-btn").on("click", function () {

        $(".vg_sidebar").toggleClass("active");

    });

    $(".sb-close-btn").on("click", function () {
        $(".vg_sidebar").removeClass("active");
    });

    $(".gallery-pre-entry-home").show();

    $(".enter-exhibition").on("click", function () {
        $(".gallery-pre-entry-home").hide();
        $(".gallery-login-home").show();
    });
     $(".gallery_instruction").hide();
     $(".gallery_hall").hide();
     $(".gallery_room").hide();

    $(".login-btn").on("click", function () {
        setFullHeightRoom();
        $(window).on("resize", function () {
            setFullHeightRoom();
        });

        $(".gallery_instruction").show();
        $(".gallery-pre-entry").hide();
    });
    $(".gallery-logout").on("click", function () {
        $(".gallery-pre-entry").show();
    })
    $(".gallery-login").on("click", function () {
         $(".gallery_instruction").hide(); 
        $(".gallery_hall").show();
    });
    $(".exhibition-1").on("click", function() {
        $(".gallery_hall").hide();
        $(".gallery-room").hide();
        $(".room-1").show();
    });
    $(".back-to-hall").on("click", function() {
        $(".gallery_hall").show();
        $(".gallery-room").hide();
        $(".room-1").hide();
    })

    $(".exit-gallery").on("click", function() {
        $(".gallery_instruction").hide();
        $(".gallery_hall").hide();
        $(".gallery_room").hide();
        $(".room-1").hide();
         $(".gallery-pre-entry").show();
         $(".gallery-pre-entry-home").show();
        $(".gallery-login-home").hide();
    })

})(jQuery);