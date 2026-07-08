// Multi-step "Get a quote" form on contact.html.
(function () {
  var state = { step: 0, sent: false, name: '', need: '' };

  var steps = Array.prototype.slice.call(document.querySelectorAll('.qf-step'));
  var stepsWrap = document.getElementById('qf-steps');
  var progressWrap = document.getElementById('qf-progress');
  var progressFill = document.getElementById('qf-progress-fill');
  var progressBar = document.getElementById('qf-progressbar');
  var stepLabel = document.getElementById('qf-step-label');
  var navWrap = document.getElementById('qf-nav');
  var backBtn = document.getElementById('qf-back');
  var nextBtn = document.getElementById('qf-next');
  var successPanel = document.getElementById('qf-success');
  var successName = document.getElementById('qf-success-name');
  var nameEcho = document.getElementById('qf-name-echo');

  var nameInput = document.getElementById('qf-name');
  var phoneInput = document.getElementById('qf-phone');
  var emailInput = document.getElementById('qf-email');
  var detailsInput = document.getElementById('qf-details');
  var needButtons = Array.prototype.slice.call(document.querySelectorAll('[data-need]'));
  var resetBtn = document.getElementById('qf-reset');

  function firstName() {
    var n = state.name.trim();
    return n ? n.split(' ')[0] : 'friend';
  }

  function render() {
    steps.forEach(function (el) {
      el.hidden = parseInt(el.getAttribute('data-step'), 10) !== state.step;
    });
    stepLabel.textContent = '0' + (state.step + 1);
    progressBar.setAttribute('aria-valuenow', String(state.step + 1));
    progressFill.style.width = ((state.step + 1) / 5 * 100) + '%';
    backBtn.style.color = state.step === 0 ? '#3A414C' : '#98A0AD';
    backBtn.style.cursor = state.step === 0 ? 'default' : 'pointer';
    nextBtn.textContent = state.step >= 4 ? 'Request my quote' : 'Next';
    nameEcho.textContent = firstName();
    successName.textContent = firstName();

    needButtons.forEach(function (btn) {
      var selected = state.need === btn.getAttribute('data-need');
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      btn.style.background = selected ? '#E11919' : 'transparent';
      btn.style.color = selected ? '#0A0C10' : '#F4EFE6';
      btn.style.borderColor = selected ? '#E11919' : 'rgba(244,239,230,.2)';
    });

    stepsWrap.hidden = state.sent;
    progressWrap.hidden = state.sent;
    navWrap.hidden = state.sent;
    successPanel.hidden = !state.sent;
  }

  function goNext() {
    if (state.step >= 4) {
      state.sent = true;
      render();
      return;
    }
    state.step += 1;
    render();
  }

  function goBack() {
    state.step = Math.max(0, state.step - 1);
    render();
  }

  nameInput.addEventListener('input', function (e) { state.name = e.target.value; render(); });
  phoneInput.addEventListener('input', function () {});
  emailInput.addEventListener('input', function () {});
  detailsInput.addEventListener('input', function () {});

  [nameInput, phoneInput, emailInput].forEach(function (input) {
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); goNext(); }
    });
  });

  needButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.need = btn.getAttribute('data-need');
      state.step = 4;
      render();
    });
  });

  nextBtn.addEventListener('click', goNext);
  backBtn.addEventListener('click', goBack);
  resetBtn.addEventListener('click', function () {
    state = { step: 0, sent: false, name: '', need: '' };
    nameInput.value = '';
    phoneInput.value = '';
    emailInput.value = '';
    detailsInput.value = '';
    render();
  });

  render();
})();
