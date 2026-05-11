/* ================================================
   script.js — jQuery Interactions
   CV Ibtissam Salami — Programmation Web 2
   ================================================ */

$(document).ready(function () {

  /* ------------------------------------------------
     1. SCROLL REVEAL — apparition des sections
  ------------------------------------------------ */
  function checkReveal() {
    $('.reveal').each(function () {
      var top = $(this).offset().top;
      var windowBottom = $(window).scrollTop() + $(window).height();
      if (top < windowBottom - 60) {
        $(this).addClass('visible');
      }
    });
  }
  checkReveal();
  $(window).on('scroll', checkReveal);

  /* ------------------------------------------------
     2. SKILL BARS ANIMATION — animées au scroll
  ------------------------------------------------ */
  var skillsAnimated = false;
  $(window).on('scroll', function () {
    var skillsTop = $('#skills').offset().top;
    var windowBottom = $(window).scrollTop() + $(window).height();
    if (!skillsAnimated && windowBottom > skillsTop + 100) {
      skillsAnimated = true;
      $('.skill-fill').each(function () {
        var level = $(this).data('level');
        $(this).animate({ width: level + '%' }, 1200);
      });
    }
  });

  /* ------------------------------------------------
     3. LANGUE DOTS ANIMATION — au scroll
  ------------------------------------------------ */
  var dotsAnimated = false;
  $(window).on('scroll', function () {
    var skillsTop = $('#skills').offset().top;
    var windowBottom = $(window).scrollTop() + $(window).height();
    if (!dotsAnimated && windowBottom > skillsTop + 200) {
      dotsAnimated = true;
      $('.dot.filled').each(function (i) {
        var $dot = $(this);
        setTimeout(function () {
          $dot.css({ background: 'var(--accent)', transform: 'scale(1.3)' });
          setTimeout(function () { $dot.css('transform', 'scale(1)'); }, 200);
        }, i * 80);
      });
    }
  });

  /* ------------------------------------------------
     4. ACCORDION — Formation (interactif jQuery)
  ------------------------------------------------ */
  $('.accordion-btn').on('click', function () {
    var $btn = $(this);
    var $content = $btn.next('.accordion-content');
    var isOpen = $btn.hasClass('active');

    // Ferme tous les items ouverts
    $('.accordion-btn').removeClass('active');
    $('.accordion-content').slideUp(300);

    // Ouvre celui cliqué si était fermé
    if (!isOpen) {
      $btn.addClass('active');
      $content.slideDown(300);
    }
  });

  /* ------------------------------------------------
     5. NAVBAR — effet ombre au scroll
  ------------------------------------------------ */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('#navbar').css('box-shadow', '0 2px 20px rgba(0,0,0,0.08)');
    } else {
      $('#navbar').css('box-shadow', 'none');
    }
  });

  /* ------------------------------------------------
     6. QUALITE TAGS — effet survol jQuery
  ------------------------------------------------ */
  $('.qualite-tag').on('mouseenter', function () {
    $(this).stop(true).animate({ paddingLeft: '25px' }, 150);
  }).on('mouseleave', function () {
    $(this).stop(true).animate({ paddingLeft: '18px' }, 150);
  });

  /* ------------------------------------------------
     7. VALIDATION FORMULAIRE — jQuery
     (observe le DOM React et ajoute la validation)
  ------------------------------------------------ */
  var contactObserver = new MutationObserver(function () {
    var $btn = $('#react-contact button');
    if ($btn.length && !$btn.data('jquery-bound')) {
      $btn.data('jquery-bound', true);

      $btn.on('click.jqueryValidation', function () {
        var $nom     = $('#react-contact input[placeholder="Votre nom complet"]');
        var $email   = $('#react-contact input[placeholder="Votre adresse email"]');
        var $message = $('#react-contact textarea');
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var valid = true;

        // Reset couleurs
        $nom.add($email).add($message).css('border-color', '#e8ddd0');

        // Vérification champ Nom
        if (!$nom.val().trim()) {
          $nom.css('border-color', '#e94560');
          valid = false;
        }

        // Vérification champ Email
        if (!$email.val().trim() || !emailRegex.test($email.val())) {
          $email.css('border-color', '#e94560');
          valid = false;
        }

        // Vérification champ Message
        if (!$message.val().trim()) {
          $message.css('border-color', '#e94560');
          valid = false;
        }

        // Animation shake si formulaire invalide
        if (!valid) {
          var pos = 0;
          var shakeInterval = setInterval(function () {
            $('#react-contact > div').css('margin-left', (pos % 2 === 0 ? '8px' : '-8px'));
            pos++;
            if (pos > 5) {
              clearInterval(shakeInterval);
              $('#react-contact > div').css('margin-left', '0');
            }
          }, 60);
        }
      });
    }
  });

  contactObserver.observe(document.getElementById('react-contact'), {
    childList: true,
    subtree: true
  });

}); // fin document.ready
