// blog javascript start ----------------------

$(".gallery-theme").owlCarousel({
loop: true,
  margin: 10,
  dots: false,
  // nav: true,
  autoplay: true,
  smartSpeed: 3000,
  autoplayTimeout: 5000,
  responsive: {
    0: {
      items: 1,
    },
    575: {
      items: 1.5,
    },
    767: {
      items: 2,
    },
    991: {
      items: 3,
    },
     1200: {
      items: 3,
    }
  },
});


// blog javascript end   ----------------------