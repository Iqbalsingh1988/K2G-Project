(function ($) {

    if($(".quantity_item").length) {
        $(".inc-btn").on("click", function() {
            const cartInput = $(this).closest('.quantity_btn_wrap').find('.cartinput');
            let cartVal = parseInt(cartInput.val(), 10) || 1;
            cartInput.val(String(cartVal + 1).padStart(2, '0'));
        });
        $(".dec-btn").on("click", function() {
            const cartInput = $(this).closest('.quantity_btn_wrap').find('.cartinput');
            let cartVal = parseInt(cartInput.val(), 10) || 1;
             if (cartVal > 1) {
                cartInput.val(String(cartVal - 1).padStart(2, '0'));
            }
        });
    }
    if($(".frame_item_wrapper").length) {
        $(".frame_item").on("click", function() {
            // $(".frame_close").hide();
        });
    }



})(jQuery);