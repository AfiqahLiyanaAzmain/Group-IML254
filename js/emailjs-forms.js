/* ================================================================
   DAILY BREW — EmailJS Form Handler  (js/emailjs-forms.js)

   HOW TO ACTIVATE:
   1. Go to https://www.emailjs.com → Sign Up Free (no download!)
   2. Connect Gmail under Email Services
   3. Create templates (copy from google-form-guide.html)
   4. Replace the 3 values below with your real IDs
================================================================ */

var EJS_KEY     = 'ixmYIwFowMPQdcAcC';   // Account > API Keys
var EJS_SERVICE = 'service_yogz9sr';   // Email Services page
var TEMPLATES   = {
	order:		'template_rbogpon',
  contact:     'template_contact',
  feedback:    'template_feedback',
  reservation: 'template_reservation',
  careers:     'template_careers',
  loyalty:     'template_loyalty',
  newsletter:  'template_newsletter',
};

/* ── Init ──────────────────────────────────────────────────────── */
function ejsInit() {
  if (typeof emailjs !== 'undefined') {
    try { emailjs.init(EJS_KEY); } catch(e){}
  }
}

/* ── Send helper — falls back silently if not configured ────────── */
function ejsSend(tpl, params) {
  if (typeof emailjs === 'undefined') return Promise.resolve();
  if (EJS_KEY === 'YOUR_PUBLIC_KEY')  return Promise.resolve(); // not set up yet
  return emailjs.send(EJS_SERVICE, tpl, params);
}

/* ── Popup helper ──────────────────────────────────────────────── */
function showPopup(id) {
  var el = document.getElementById(id);
  if (el) { el.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}
function closePopup(id) {
  var el = document.getElementById(id);
  if (el) { el.style.display = 'none'; document.body.style.overflow = ''; }
}

/* ── Generic form state ─────────────────────────────────────────── */
function setMsg(el, type, msg) {
  if (!el) return;
  el.className = 'alert alert-' + type;
  el.innerHTML = msg;
  el.style.display = '';
  el.scrollIntoView({ behavior:'smooth', block:'nearest' });
}
function setBtnLoading(btn, on) {
  btn.disabled = on;
  if (!btn._orig) btn._orig = btn.textContent;
  btn.textContent = on ? 'Sending...' : btn._orig;
}

/* ─────────────────────────────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────────────────────────────── */
function initContact() {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var msg  = document.getElementById('contact-msg');
    var btn  = form.querySelector('button[type="submit"]');
    var name    = document.getElementById('ct-name').value.trim();
    var email   = document.getElementById('ct-email').value.trim();
    var subject = document.getElementById('ct-subject').value;
    var message = document.getElementById('ct-msg').value.trim();
    if (!name || !email || !subject || !message) {
      setMsg(msg, 'error', '&#9888; Please fill in all required fields.'); return;
    }
    setBtnLoading(btn, true);
    ejsSend(TEMPLATES.contact, { from_name:name, from_email:email, subject:subject, message:message, to_email:'hello@dailybrew.my' })
    .finally(function() {
      setBtnLoading(btn, false);
      form.reset();
      showPopup('contact-success-popup');
    });
  });
}

/* ─────────────────────────────────────────────────────────────────
   FEEDBACK FORM  (with star rating)
───────────────────────────────────────────────────────────────── */
function initFeedback() {
  var form = document.getElementById('feedback-form');
  if (!form) return;

  /* star rating */
  document.querySelectorAll('.star-btn').forEach(function(s) {
    s.addEventListener('click', function() {
      var v = parseInt(this.dataset.val);
      document.getElementById('fb-rating-val').value = v;
      document.querySelectorAll('.star-btn').forEach(function(b) {
        b.classList.toggle('lit', parseInt(b.dataset.val) <= v);
      });
    });
    s.addEventListener('mouseover', function() {
      var v = parseInt(this.dataset.val);
      document.querySelectorAll('.star-btn').forEach(function(b) {
        b.classList.toggle('hover', parseInt(b.dataset.val) <= v);
      });
    });
    s.parentElement && s.parentElement.addEventListener('mouseleave', function() {
      document.querySelectorAll('.star-btn').forEach(function(b) { b.classList.remove('hover'); });
    });
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var msg  = document.getElementById('feedback-msg');
    var btn  = form.querySelector('button[type="submit"]');
    var name     = document.getElementById('fb-name').value.trim();
    var email    = document.getElementById('fb-email').value.trim();
    var rating   = document.getElementById('fb-rating-val') ? document.getElementById('fb-rating-val').value : '';
    var category = document.getElementById('fb-category').value;
    var comments = document.getElementById('fb-comments').value.trim();
    var visit    = document.getElementById('fb-visit') ? document.getElementById('fb-visit').value : '';
    var recommend= document.getElementById('fb-recommend') && document.getElementById('fb-recommend').checked ? 'Yes' : 'No';
    if (!name || !email || !comments) {
      setMsg(msg, 'error', '&#9888; Please fill in all required fields.'); return;
    }
    setBtnLoading(btn, true);
    ejsSend(TEMPLATES.feedback, { from_name:name, from_email:email, rating:(rating||'N/A')+'/5', category:category, comments:comments, visit_date:visit, recommend:recommend, to_email:'hello@dailybrew.my' })
    .finally(function() {
      setBtnLoading(btn, false);
      form.reset();
      document.querySelectorAll('.star-btn').forEach(function(b){ b.classList.remove('lit','hover'); });
      if (document.getElementById('fb-rating-val')) document.getElementById('fb-rating-val').value = '';
      showPopup('feedback-success-popup');
    });
  });
}

/* ─────────────────────────────────────────────────────────────────
   RESERVATION FORM
───────────────────────────────────────────────────────────────── */
function initReservation() {
  var form = document.getElementById('reservation-form');
  if (!form) return;
  var di = document.getElementById('res-date');
  if (di) di.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var msg  = document.getElementById('reservation-msg');
    var btn  = form.querySelector('button[type="submit"]');
    var fname    = document.getElementById('res-fname').value.trim();
    var lname    = document.getElementById('res-lname').value.trim();
    var email    = document.getElementById('res-email').value.trim();
    var phone    = document.getElementById('res-phone').value.trim();
    var date     = document.getElementById('res-date').value;
    var time     = document.getElementById('res-time').value;
    var guests   = document.getElementById('res-guests').value;
    var occasion = document.getElementById('res-occasion').value;
    var notes    = document.getElementById('res-notes').value;
    if (!fname || !lname || !email || !phone || !date || !time || !guests) {
      setMsg(msg, 'error', '&#9888; Please fill in all required fields.'); return;
    }
    setBtnLoading(btn, true);
    ejsSend(TEMPLATES.reservation, { from_name:fname+' '+lname, from_email:email, phone:phone, date:date, time:time, guests:guests, occasion:occasion, notes:notes, to_email:'hello@dailybrew.my' })
    .finally(function() {
      setBtnLoading(btn, false);
      // Store details for popup
      var pd = document.getElementById('res-popup-details');
      if (pd) pd.innerHTML =
        '<div class="popup-detail-row"><span>Name</span><span>' + fname + ' ' + lname + '</span></div>' +
        '<div class="popup-detail-row"><span>Date</span><span>' + date + '</span></div>' +
        '<div class="popup-detail-row"><span>Time</span><span>' + time + '</span></div>' +
        '<div class="popup-detail-row"><span>Guests</span><span>' + guests + '</span></div>' +
        '<div class="popup-detail-row"><span>Occasion</span><span>' + (occasion||'N/A') + '</span></div>' +
        '<div class="popup-detail-row"><span>Confirmation sent to</span><span>' + email + '</span></div>';
      form.reset();
      showPopup('reservation-success-popup');
    });
  });
}

/* ─────────────────────────────────────────────────────────────────
   CAREERS FORM
───────────────────────────────────────────────────────────────── */
function initCareers() {
  var form = document.getElementById('careers-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var msg  = document.getElementById('careers-msg');
    var btn  = form.querySelector('button[type="submit"]');
    var name     = document.getElementById('ca-name').value.trim();
    var email    = document.getElementById('ca-email').value.trim();
    var phone    = document.getElementById('ca-phone').value.trim();
    var position = document.getElementById('ca-position').value;
    var exp      = document.getElementById('ca-exp').value.trim();
    if (!name || !email || !phone || !position) {
      setMsg(msg, 'error', '&#9888; Please fill in all required fields.'); return;
    }
    setBtnLoading(btn, true);
    ejsSend(TEMPLATES.careers, { from_name:name, from_email:email, phone:phone, position:position, experience:exp, to_email:'hello@dailybrew.my' })
    .finally(function() {
      setBtnLoading(btn, false);
      var pd = document.getElementById('careers-popup-details');
      if (pd) pd.innerHTML =
        '<div class="popup-detail-row"><span>Name</span><span>' + name + '</span></div>' +
        '<div class="popup-detail-row"><span>Position</span><span>' + position + '</span></div>' +
        '<div class="popup-detail-row"><span>Email</span><span>' + email + '</span></div>' +
        '<div class="popup-detail-row"><span>Phone</span><span>' + phone + '</span></div>';
      form.reset();
      showPopup('careers-success-popup');
    });
  });
}

/* ─────────────────────────────────────────────────────────────────
   LOYALTY FORM
───────────────────────────────────────────────────────────────── */
function initLoyalty() {
  var form = document.getElementById('loyalty-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var msg  = document.getElementById('loyalty-msg');
    var btn  = form.querySelector('button[type="submit"]');
    var name  = document.getElementById('loy-name').value.trim();
    var email = document.getElementById('loy-email').value.trim();
    var phone = document.getElementById('loy-phone').value.trim();
    var dob   = document.getElementById('loy-dob') ? document.getElementById('loy-dob').value : '';
    if (!name || !email || !phone) {
      setMsg(msg, 'error', '&#9888; Please fill in your name, email and phone.'); return;
    }
    setBtnLoading(btn, true);
    ejsSend(TEMPLATES.loyalty, { from_name:name, from_email:email, phone:phone, dob:dob, to_email:'hello@dailybrew.my' })
    .finally(function() {
      setBtnLoading(btn, false);
      var pd = document.getElementById('loyalty-popup-name');
      if (pd) pd.textContent = name;
      form.reset();
      showPopup('loyalty-success-popup');
    });
  });
}

/* ─────────────────────────────────────────────────────────────────
   NEWSLETTER FORM
───────────────────────────────────────────────────────────────── */
function initNewsletter() {
  var form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var msg  = document.getElementById('newsletter-msg');
    var btn  = form.querySelector('button[type="submit"]');
    var emailInput = form.querySelector('input[type="email"]');
    var email = emailInput ? emailInput.value.trim() : '';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg(msg, 'error', '&#9888; Please enter a valid email address.'); return;
    }
    setBtnLoading(btn, true);
    ejsSend(TEMPLATES.newsletter, { from_email:email, to_email:'hello@dailybrew.my' })
    .finally(function() {
      setBtnLoading(btn, false);
      form.reset();
      showPopup('newsletter-success-popup');
    });
  });
}

/* ── Auto-init on DOM ready ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  ejsInit();
  initContact();
  initFeedback();
  initReservation();
  initCareers();
  initLoyalty();
  initNewsletter();

  /* Close any popup on backdrop click or Escape */
  document.querySelectorAll('.form-success-overlay').forEach(function(ov) {
    ov.addEventListener('click', function(e) {
      if (e.target === ov) closePopup(ov.id);
    });
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.form-success-overlay').forEach(function(ov) {
        closePopup(ov.id);
      });
    }
  });
});
