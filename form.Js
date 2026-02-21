// ===== DOM Elements =====
const form = document.getElementById("applicationForm");
const steps = document.querySelectorAll(".form-step");
const progressSteps = document.querySelectorAll(".step");
const progressFill = document.getElementById("progressFill");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");
const addExperienceBtn = document.getElementById("addExperience");
const addSkillBtn = document.getElementById("addSkill");
const skillInput = document.getElementById("skillInput");
const skillsTags = document.getElementById("skillsTags");

let currentStep = 0;
let experienceCount = 1;
const skills = [];

// ===== Step Navigation =====
function showStep(stepIndex) {
  steps.forEach((step, i) => {
    step.classList.toggle("active", i === stepIndex);
  });

  progressSteps.forEach((step, i) => {
    step.classList.remove("active", "completed");
    if (i < stepIndex) step.classList.add("completed");
    if (i === stepIndex) step.classList.add("active");
  });

  const progress = ((stepIndex + 1) / steps.length) * 100;
  progressFill.style.width = progress + "%";

  prevBtn.disabled = stepIndex === 0;
  nextBtn.style.display = stepIndex === steps.length - 1 ? "none" : "inline-flex";
  submitBtn.style.display = stepIndex === steps.length - 1 ? "inline-flex" : "none";

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextStep() {
  if (validateStep(currentStep)) {
    currentStep++;
    showStep(currentStep);
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    showStep(currentStep);
  }
}

nextBtn.addEventListener("click", nextStep);
prevBtn.addEventListener("click", prevStep);

// Click on progress step
progressSteps.forEach((step, i) => {
  step.addEventListener("click", () => {
    // Only allow going to completed/current steps
    if (i <= currentStep) {
      currentStep = i;
      showStep(currentStep);
    }
  });
});

// ===== Validation =====
function validateStep(stepIndex) {
  let isValid = true;

  if (stepIndex === 0) {
    isValid = validateField("namaLengkap", "Nama lengkap wajib diisi") && isValid;
    isValid = validateEmail("email", "Masukkan email yang valid") && isValid;
    isValid = validateField("telepon", "Nomor telepon wajib diisi") && isValid;
    isValid = validateField("tempatLahir", "Tempat lahir wajib diisi") && isValid;
    isValid = validateField("tanggalLahir", "Tanggal lahir wajib diisi") && isValid;
    isValid = validateRadio("jenisKelamin", "Pilih jenis kelamin") && isValid;
    isValid = validateField("alamat", "Alamat wajib diisi") && isValid;
  }

  if (stepIndex === 1) {
    isValid = validateField("pendidikanTerakhir", "Pendidikan terakhir wajib dipilih") && isValid;
    isValid = validateField("namaInstitusi", "Nama institusi wajib diisi") && isValid;
    isValid = validateField("jurusan", "Jurusan wajib diisi") && isValid;
    isValid = validateField("tahunLulus", "Tahun lulus wajib diisi") && isValid;
  }

  if (stepIndex === 3) {
    isValid = validateField("posisiDilamar", "Posisi yang dilamar wajib diisi") && isValid;
  }

  if (!isValid) {
    // Shake the current step
    const activeStep = document.querySelector(".form-step.active");
    activeStep.classList.add("shake");
    setTimeout(() => activeStep.classList.remove("shake"), 400);
  }

  return isValid;
}

function validateField(fieldId, errorMsg) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "Error");

  if (!field.value.trim()) {
    showError(field, errorEl, errorMsg);
    return false;
  }
  clearError(field, errorEl);
  return true;
}

function validateEmail(fieldId, errorMsg) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "Error");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!field.value.trim() || !emailRegex.test(field.value)) {
    showError(field, errorEl, errorMsg);
    return false;
  }
  clearError(field, errorEl);
  return true;
}

function validateRadio(name, errorMsg) {
  const radios = document.querySelectorAll(`input[name="${name}"]`);
  const errorEl = document.getElementById(name + "Error");
  const checked = [...radios].some((r) => r.checked);

  if (!checked) {
    if (errorEl) errorEl.textContent = errorMsg;
    return false;
  }
  if (errorEl) errorEl.textContent = "";
  return true;
}

function showError(field, errorEl, msg) {
  field.classList.add("error");
  if (errorEl) errorEl.textContent = msg;
}

function clearError(field, errorEl) {
  field.classList.remove("error");
  if (errorEl) errorEl.textContent = "";
}

// Real-time validation on input
document.querySelectorAll("input, select, textarea").forEach((el) => {
  el.addEventListener("input", () => {
    if (el.classList.contains("error")) {
      el.classList.remove("error");
      const errorEl = document.getElementById(el.id + "Error");
      if (errorEl) errorEl.textContent = "";
    }
  });
});

// ===== Experience Management =====
addExperienceBtn.addEventListener("click", () => {
  const container = document.getElementById("pengalamanContainer");
  const index = experienceCount;
  experienceCount++;

  const card = document.createElement("div");
  card.className = "experience-card";
  card.dataset.index = index;
  card.innerHTML = `
    <div class="card-header">
      <h3>Pengalaman #${index + 1}</h3>
      <button type="button" class="btn-remove" onclick="this.closest('.experience-card').remove()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        </svg>
        Hapus
      </button>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label>Nama Perusahaan</label>
        <div class="input-wrapper">
          <input type="text" name="namaPerusahaan_${index}" placeholder="Nama perusahaan" />
        </div>
      </div>
      <div class="form-group">
        <label>Posisi / Jabatan</label>
        <div class="input-wrapper">
          <input type="text" name="posisi_${index}" placeholder="Contoh: Web Developer" />
        </div>
      </div>
      <div class="form-group">
        <label>Tahun Mulai</label>
        <div class="input-wrapper">
          <input type="month" name="tahunMulai_${index}" />
        </div>
      </div>
      <div class="form-group">
        <label>Tahun Selesai</label>
        <div class="input-wrapper">
          <input type="month" name="tahunSelesai_${index}" />
        </div>
      </div>
      <div class="form-group full-width">
        <label>Deskripsi Pekerjaan</label>
        <div class="input-wrapper">
          <textarea name="deskripsiPekerjaan_${index}" rows="3" placeholder="Jelaskan tanggung jawab dan pencapaian Anda"></textarea>
        </div>
      </div>
    </div>
  `;

  container.appendChild(card);
});

// ===== Skills Management =====
function addSkill() {
  const value = skillInput.value.trim();
  if (value && !skills.includes(value)) {
    skills.push(value);
    renderSkills();
    skillInput.value = "";
    skillInput.focus();
  }
}

function removeSkill(skill) {
  const index = skills.indexOf(skill);
  if (index > -1) {
    skills.splice(index, 1);
    renderSkills();
  }
}

function renderSkills() {
  skillsTags.innerHTML = skills
    .map(
      (skill) => `
    <span class="skill-tag">
      ${skill}
      <button type="button" onclick="removeSkill('${skill}')">&times;</button>
    </span>
  `
    )
    .join("");
}

addSkillBtn.addEventListener("click", addSkill);
skillInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addSkill();
  }
});

// ===== File Upload =====
function setupUpload(areaId, inputId, infoId, maxSizeMB) {
  const area = document.getElementById(areaId);
  const input = document.getElementById(inputId);
  const info = document.getElementById(infoId);

  area.addEventListener("click", () => input.click());

  area.addEventListener("dragover", (e) => {
    e.preventDefault();
    area.style.borderColor = "var(--primary)";
    area.style.background = "rgba(99, 102, 241, 0.1)";
  });

  area.addEventListener("dragleave", () => {
    area.style.borderColor = "";
    area.style.background = "";
  });

  area.addEventListener("drop", (e) => {
    e.preventDefault();
    area.style.borderColor = "";
    area.style.background = "";
    if (e.dataTransfer.files.length) {
      input.files = e.dataTransfer.files;
      handleFile(input, info, area, maxSizeMB);
    }
  });

  input.addEventListener("change", () => {
    handleFile(input, info, area, maxSizeMB);
  });
}

function handleFile(input, info, area, maxSizeMB) {
  const file = input.files[0];
  if (file) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    if (sizeMB > maxSizeMB) {
      info.textContent = `File terlalu besar (${sizeMB}MB). Maks: ${maxSizeMB}MB`;
      info.style.color = "var(--danger)";
      input.value = "";
      area.classList.remove("has-file");
    } else {
      info.textContent = `✓ ${file.name} (${sizeMB}MB)`;
      info.style.color = "var(--success)";
      area.classList.add("has-file");
    }
  }
}

setupUpload("uploadCV", "cvFile", "cvFileInfo", 5);
setupUpload("uploadFoto", "fotoFile", "fotoFileInfo", 2);
setupUpload("uploadSurat", "suratFile", "suratFileInfo", 5);

// ===== Form Submit =====
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateStep(currentStep)) return;

  // Collect form data
  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });
  data.skills = [...skills];

  // Log to console
  console.log("=== DATA LAMARAN ===");
  console.log(JSON.stringify(data, null, 2));

  // Show success modal
  successModal.classList.add("active");
});

// Close modal
closeModal.addEventListener("click", () => {
  successModal.classList.remove("active");
  form.reset();
  skills.length = 0;
  renderSkills();
  currentStep = 0;
  showStep(0);

  // Reset file uploads
  document.querySelectorAll(".file-info").forEach((el) => (el.textContent = ""));
  document.querySelectorAll(".upload-area").forEach((el) => el.classList.remove("has-file"));
});

// Close modal on overlay click
successModal.addEventListener("click", (e) => {
  if (e.target === successModal) {
    closeModal.click();
  }
});

// Initialize
showStep(0);
