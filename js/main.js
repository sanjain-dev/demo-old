/* ==========================================================================
   DHARWIN ENTERPRISES — Shared site behaviour
   Mobile nav toggle, active link state, footer year, call/mail helpers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* Mobile navigation toggle */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.classList.toggle('is-active', isOpen);
    });

    // Close mobile nav when a link is clicked
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Auto-update footer copyright year on every page */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Log call/email click-throughs (useful hook for analytics later) */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      console.log('Call initiated:', link.getAttribute('href').replace('tel:', ''));
    });
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      console.log('Email initiated:', link.getAttribute('href').replace('mailto:', ''));
    });
  });

  /* Contact form handling (contact.html) */
  var contactForm = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = contactForm.name.value.trim();
      var phone = contactForm.phone.value.trim();
      var email = contactForm.email.value.trim();
      var subject = contactForm.subject.value.trim();
      var message = contactForm.message.value.trim();

      if (!name || !phone || !email || !subject || !message) {
        formStatus.textContent = 'Please fill in all required fields.';
        formStatus.className = 'form-status error';
        return;
      }

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.className = 'form-status error';
        return;
      }

      // NOTE: This is a static site with no backend.
      // Replace this block with a real submission call — e.g. fetch() to
      // Formspree, Netlify Forms, EmailJS, or your own API endpoint —
      // so enquiries actually reach dharwinenterprises@gmail.com.
      console.log('Contact form submitted:', {
        name: name, phone: phone, email: email,
        company: contactForm.company.value.trim(),
        subject: subject, message: message
      });

      formStatus.textContent = 'Thank you! Your enquiry has been noted. We will get back to you shortly.';
      formStatus.className = 'form-status success';
      contactForm.reset();
    });
  }

});
