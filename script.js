document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('multiStepForm');
  const steps = Array.from(document.querySelectorAll('.form-step'));
  const stepBadges = document.querySelectorAll('.step-badge');
  const progressBar = document.getElementById('progressBar');
  
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const summaryContainer = document.getElementById('summaryContainer');

  let currentStep = 1;
  const totalSteps = steps.length;
  const STORAGE_KEY = 'multiStepFormProgress';

  // --- Initialize Form ---
  loadSavedData();
  updateUI();

  // --- Event Listeners ---
  nextBtn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      saveProgress();
      currentStep++;
      updateUI();
    }
  });

  prevBtn.addEventListener('click', () => {
    currentStep--;
    updateUI();
  });

  form.addEventListener('input', () => {
    saveProgress();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      alert('Form submitted successfully!');
      localStorage.removeItem(STORAGE_KEY);
      form.reset();
      currentStep = 1;
      updateUI();
    }
  });

  // --- Logic Functions ---

  function updateUI() {
    // Toggle active step displays
    steps.forEach((step) => {
      const stepIndex = parseInt(step.dataset.step, 10);
      step.classList.toggle('active', stepIndex === currentStep);
    });

    // Update step badges
    stepBadges.forEach((badge, idx) => {
      badge.classList.toggle('active', idx < currentStep);
    });

    // Update progress bar length
    const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Handle button visibility
    prevBtn.disabled = currentStep === 1;

    if (currentStep === totalSteps) {
      nextBtn.classList.add('hidden');
      submitBtn.classList.remove('hidden');
      renderSummary();
    } else {
      nextBtn.classList.remove('hidden');
      submitBtn.classList.add('hidden');
    }
  }

  function validateStep(stepIndex) {
    const currentStepElement = steps.find(s => parseInt(s.dataset.step, 10) === stepIndex);
    const inputs = currentStepElement.querySelectorAll('input, select');
    let isValid = true;

    inputs.forEach((input) => {
      const group = input.closest('.input-group');
      if (!group) return;

      const errorMsg = group.querySelector('.error-msg');
      
      // Built-in validation check
      if (!input.checkValidity()) {
        isValid = false;
        group.classList.add('error');
        if (errorMsg) {
          errorMsg.textContent = input.validationMessage;
        }
      } else {
        group.classList.remove('error');
        if (errorMsg) {
          errorMsg.textContent = '';
        }
      }
    });

    return isValid;
  }

  function saveProgress() {
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });
    // Checkbox special handling if unchecked
    data['newsletter'] = document.getElementById('newsletter').checked;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      step: currentStep,
      inputs: data
    }));
  }

  function loadSavedData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
      const { step, inputs } = JSON.parse(saved);
      if (inputs) {
        Object.keys(inputs).forEach((key) => {
          const field = form.elements[key];
          if (field) {
            if (field.type === 'checkbox') {
              field.checked = Boolean(inputs[key]);
            } else {
              field.value = inputs[key];
            }
          }
        });
      }
      if (step && step >= 1 && step <= totalSteps) {
        currentStep = step;
      }
    } catch (e) {
      console.error('Failed to parse saved data from localStorage.', e);
    }
  }

  function renderSummary() {
    const formData = new FormData(form);
    let html = '';

    const labels = {
      fullname: 'Full Name',
      email: 'Email',
      username: 'Username',
      role: 'Role'
    };

    formData.forEach((value, key) => {
      if (key !== 'password' && labels[key]) {
        html += `
          <div class="summary-item">
            <strong>${labels[key]}:</strong>
            <span>${value || 'N/A'}</span>
          </div>`;
      }
    });

    const isSubscribed = document.getElementById('newsletter').checked;
    html += `
      <div class="summary-item">
        <strong>Newsletter:</strong>
        <span>${isSubscribed ? 'Subscribed' : 'Not Subscribed'}</span>
      </div>`;

    summaryContainer.innerHTML = html;
  }
});