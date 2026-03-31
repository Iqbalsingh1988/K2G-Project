(function($){



    function setFullHeightRoom() {
        let navbarHeight = $('.navbar').outerHeight(true);
        let windowHeight = $(window).height();
        let sectionHeight = windowHeight;
        $('.navbar').css({
            display: "none"
        })
        // console.log(navbarHeight);
         $('.gallery_room').css({
            height: sectionHeight + "px",
            overflowY: "auto"
        });
    }

    setFullHeightRoom();

    $(window).on("resize", function () {
        setFullHeightRoom();
    });

    $(".participating-btn").on("click", function () {

        $(".vg_sidebar").toggleClass("active");

    });

    $(".sb-close-btn").on("click", function () {
        $(".vg_sidebar").removeClass("active");
    });


})(jQuery);