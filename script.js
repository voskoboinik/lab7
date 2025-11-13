$(document).ready(function() {

    console.log('jQuery готов к работе!');

    /* ---------------- Вкладки ---------------- */
    $('.tab-btn').click(function() {
        const tabId = $(this).data('tab');
        $('.tab-btn, .tab-content').removeClass('active');
        $(this).addClass('active');
        $('#' + tabId).addClass('active');
    });

    /* ---------------- Плавная прокрутка ---------------- */
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $($(this).attr('href'));
        if(target.length) {
            $('html, body').animate({ scrollTop: target.offset().top }, 500);
        }
    });

    /* ---------------- AJAX-загрузка отзывов ---------------- */
    $('#loadQuote').click(() => {
        $.get('https://api.quotable.io/random', data => {
            $('#quote p').text(data.content);
            $('#quote cite').text(data.author);
        });
    });

    /* ---------------- jQuery UI ---------------- */
    $('#draggable').draggable();
    $('#datepicker').datepicker();

});
