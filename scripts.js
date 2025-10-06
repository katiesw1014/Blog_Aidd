// scripts.js - minimal JS for mobile nav toggle and password confirm validation

document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  const navToggle = document.querySelector('[data-nav-toggle]');
  // Target the actual list so CSS rules hiding .nav-list are overridden when toggled
  const navList = document.querySelector('.nav-list');
  if(navToggle && navList){
    // Ensure initial ARIA state matches expectation
    navToggle.setAttribute('aria-expanded', 'false');
    // Keep the list hidden by default on small screens; script will set inline style when opened
    navToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      // When opening, set display to flex so items show; when closing, hide the list
      navList.style.display = expanded ? 'none' : 'flex';
    });
  }

  // Password confirm validation on contact page
  const form = document.querySelector('#contact-form');
  if(form){
    const password = form.querySelector('#password');
    const confirm = form.querySelector('#confirm-password');
    const err = document.createElement('div');
    err.className = 'field-error';
    confirm.insertAdjacentElement('afterend', err);

    function checkMatch(){
      if(confirm.value === ''){ err.textContent = ''; return true }
      if(password.value !== confirm.value){
        err.textContent = 'Passwords do not match.';
        return false;
      } else {
        err.textContent = '';
        return true;
      }
    }

    confirm.addEventListener('input', checkMatch);
    password.addEventListener('input', checkMatch);

    form.addEventListener('submit', function(e){
      if(!checkMatch()){
        e.preventDefault();
        confirm.focus();
        return;
      }
      // all native checks passed; prevent default and redirect
      e.preventDefault();
      window.location.href = 'thankyou.html';
    });
  }
});
