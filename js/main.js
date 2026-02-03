(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });


    // Hero Header carousel
    $(".header-carousel").owlCarousel({
        animateOut: 'fadeOut',
        items: 1,
        margin: 0,
        stagePadding: 0,
        autoplay: true,
        smartSpeed: 500,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
    });


    // attractions carousel
    $(".blog-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        center: false,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fa fa-angle-right"></i>',
            '<i class="fa fa-angle-left"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left"></i>',
            '<i class="fa fa-angle-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });


   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Portfolio Filter
    $('.portfolio-filter button').on('click', function () {
        var filterValue = $(this).attr('data-filter');
        $('.portfolio-filter button').removeClass('active');
        $(this).addClass('active');
        
        if (filterValue === '*') {
            $('.portfolio-item').fadeIn(500).addClass('active');
        } else {
            $('.portfolio-item').removeClass('active').fadeOut(300);
            setTimeout(function() {
                $(filterValue).fadeIn(500).addClass('active');
            }, 300);
        }
    });

    // Initialize portfolio - show all items
    $('.portfolio-item').addClass('active');

    // Leaflet Map
    if (typeof L !== 'undefined' && $('#map').length > 0) {
        // Coordonnées d'Orléans
        var map = L.map('map').setView([47.9029, 1.9093], 11);

        // Ajouter la couche OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);

        // Marqueurs pour les communes principales
        var communes = [
            {name: 'Orléans', lat: 47.9029, lng: 1.9093},
            {name: 'Fleury-les-Aubrais', lat: 47.9333, lng: 1.9167},
            {name: 'Saint-Jean-de-Braye', lat: 47.9122, lng: 1.9778},
            {name: 'Saran', lat: 47.9500, lng: 1.8833},
            {name: 'Olivet', lat: 47.8667, lng: 1.9000},
            {name: 'Saint Denis en Val', lat: 47.8667, lng: 1.9500},
            {name: 'Saint Jean le Blanc', lat: 47.9000, lng: 1.9167},
            {name: 'Saint Cyr en Val', lat: 47.8333, lng: 1.9500}
        ];

        communes.forEach(function(commune) {
            L.marker([commune.lat, commune.lng])
                .addTo(map)
                .bindPopup('<strong>' + commune.name + '</strong><br>Zone d\'intervention');
        });
    }



})(jQuery);

