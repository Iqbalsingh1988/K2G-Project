(function ($) {

$('.file_input').on('change', function () {

    var fileName = this.files.length ? this.files[0].name : "Upload File";

    $(this).siblings('.file_label').find('.file_placeholder').text(fileName);

});

})(jQuery);