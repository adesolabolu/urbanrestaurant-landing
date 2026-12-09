/* Kadara Events — Client-side form handling, modal reliability, and smooth navigation */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '2348094128800';

  function initConsultationModal() {
    var modal = document.querySelector('.kd-reserve-table-component');
    if (!modal) return;

    var form = document.getElementById('kadara-consultation-form');
    var formWrapper = modal.querySelector('.kd-reserve-table-form-block');
    var successBox = formWrapper ? formWrapper.querySelector('.w-form-done') : null;
    var errorBox = formWrapper ? formWrapper.querySelector('.w-form-fail') : null;

    function openModal() {
      modal.style.display = 'flex';
      modal.style.opacity = '1';
      document.body.style.overflow = 'hidden';
      var firstInput = modal.querySelector('input[type="text"]');
      if (firstInput) {
        setTimeout(function () {
          firstInput.focus();
        }, 120);
      }
    }

    function closeModal() {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }

    // Bind explicit consultation triggers while preserving Webflow IX2 triggers
    document.querySelectorAll('[data-open-consultation]').forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        openModal();
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.style.display && modal.style.display !== 'none') {
        closeModal();
      }
    });

    // Ensure close button & overlay always restore body scroll
    var closeTargets = modal.querySelectorAll('.kd-reserve-table-close-button, .kd-reserve-table-background-overlay');
    closeTargets.forEach(function (el) {
      el.addEventListener('click', function (event) {
        if (el.tagName === 'A') event.preventDefault();
        setTimeout(function () {
          document.body.style.overflow = '';
        }, 250);
      });
    });

    if (form && successBox) {
      form.addEventListener(
        'submit',
        function (event) {
          event.preventDefault();
          event.stopImmediatePropagation();

          var name = (form.querySelector('#kadara-name')?.value || '').trim();
          var email = (form.querySelector('#kadara-email')?.value || '').trim();
          var phone = (form.querySelector('#kadara-phone')?.value || '').trim();
          var eventType = (form.querySelector('#kadara-event-type')?.value || '').trim();
          var guestCount = (form.querySelector('#kadara-guests')?.value || '').trim();
          var budget = (form.querySelector('#kadara-budget')?.value || '').trim();
          var details = (form.querySelector('#kadara-details')?.value || '').trim();

          var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
          if (!name || !emailValid || !phone || !eventType) {
            if (errorBox) {
              errorBox.style.display = 'block';
              var errText = errorBox.querySelector('.kd-error-text');
              if (errText) {
                errText.textContent = 'Please provide your name, a valid email address, phone number, and event type.';
              }
            }
            return;
          }

          if (errorBox) errorBox.style.display = 'none';

          var summaryText =
            'Hello Kadara Events, my name is ' +
            name +
            '. I would like to book a consultation for a ' +
            eventType +
            (guestCount ? ' (' + guestCount + ')' : '') +
            (budget ? ', budget ' + budget : '') +
            (details ? '. Details: ' + details : '.');

          var waLink = successBox.querySelector('#kadara-success-whatsapp');
          if (waLink) {
            waLink.setAttribute(
              'href',
              'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(summaryText)
            );
          }

          var successName = successBox.querySelector('#kadara-success-name');
          if (successName) {
            successName.textContent = name;
          }

          form.style.display = 'none';
          successBox.style.display = 'block';
        },
        true
      );

      var resetBtn = successBox.querySelector('#kadara-reset-form');
      if (resetBtn) {
        resetBtn.addEventListener('click', function (event) {
          event.preventDefault();
          form.reset();
          successBox.style.display = 'none';
          form.style.display = 'grid';
        });
      }
    }
  }

  function initNewsletterForm() {
    var form = document.getElementById('kadara-newsletter-form');
    if (!form) return;

    var wrapper = form.closest('.kd-footer-form-block');
    var successBox = wrapper ? wrapper.querySelector('.w-form-done') : null;
    var errorBox = wrapper ? wrapper.querySelector('.w-form-fail') : null;

    form.addEventListener(
      'submit',
      function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        var emailInput = form.querySelector('#kadara-newsletter-email');
        var email = (emailInput?.value || '').trim();
        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!valid) {
          if (errorBox) errorBox.style.display = 'block';
          return;
        }

        if (errorBox) errorBox.style.display = 'none';
        form.style.display = 'none';
        if (successBox) successBox.style.display = 'block';
      },
      true
    );
  }

  function initMobileMenuClose() {
    document.querySelectorAll('.kd-navbar-link').forEach(function (link) {
      link.addEventListener('click', function () {
        var menuButton = document.querySelector('.kd-navbar-menu-button.w--open');
        if (menuButton) {
          menuButton.click();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initConsultationModal();
      initNewsletterForm();
      initMobileMenuClose();
    });
  } else {
    initConsultationModal();
    initNewsletterForm();
    initMobileMenuClose();
  }
})();
