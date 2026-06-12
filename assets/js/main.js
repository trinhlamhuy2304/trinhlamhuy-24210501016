// ===== UTILS =====
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function getLevelBadgeClass(level) {
  if (level === "Cơ bản") return "badge-beginner";
  if (level === "Trung cấp") return "badge-intermediate";
  if (level === "Nâng cao") return "badge-advanced";
  return "badge-all";
}

// ===== RENDER EVENT CARDS =====
function renderCards(data) {
  const container = document.getElementById("eventList");
  if (!container) return;

  if (data.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-search fs-1 text-muted"></i>
        <p class="mt-3 text-muted">Không tìm thấy sự kiện phù hợp.</p>
        <button class="btn btn-outline-primary mt-2" onclick="resetFilter()">Xem tất cả sự kiện</button>
      </div>`;
    return;
  }

  container.innerHTML = data.map(ev => `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="card event-card h-100">
        <div class="card-img-wrapper">
          <img src="${ev.image}" class="card-img-top" alt="${ev.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x300?text=Tech+Event'">
          <span class="badge ${getLevelBadgeClass(ev.level)} position-badge">${ev.level}</span>
        </div>
        <div class="card-body d-flex flex-column">
          <span class="category-tag mb-2">${ev.category}</span>
          <h5 class="card-title">${ev.title}</h5>
          <p class="card-text text-muted small flex-grow-1">${ev.description}</p>
          <div class="event-meta mt-2 mb-3">
            <div><i class="bi bi-calendar-event"></i> ${formatDate(ev.date)} &nbsp; <i class="bi bi-clock"></i> ${ev.time}</div>
            <div><i class="bi bi-geo-alt"></i> ${ev.location}</div>
            <div><i class="bi bi-people"></i> Còn <strong>${ev.slots}</strong> chỗ</div>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-primary btn-sm flex-fill" onclick="openModal(${ev.id})">
              <i class="bi bi-info-circle"></i> Chi tiết
            </button>
            <a href="register.html?id=${ev.id}" class="btn btn-primary btn-sm flex-fill">
              <i class="bi bi-pencil-square"></i> Đăng ký
            </a>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== SEARCH & FILTER =====
let currentCategory = "Tất cả";
let currentLevel = "Tất cả";
let currentSearch = "";

function applyFilter() {
  let result = events;
  if (currentSearch.trim() !== "") {
    result = result.filter(ev => ev.title.toLowerCase().includes(currentSearch.toLowerCase()));
  }
  if (currentCategory !== "Tất cả") {
    result = result.filter(ev => ev.category === currentCategory);
  }
  if (currentLevel !== "Tất cả") {
    result = result.filter(ev => ev.level === currentLevel);
  }
  renderCards(result);
  updateResultCount(result.length);
}

function updateResultCount(count) {
  const el = document.getElementById("resultCount");
  if (el) el.textContent = `Tìm thấy ${count} sự kiện`;
}

function resetFilter() {
  currentCategory = "Tất cả";
  currentLevel = "Tất cả";
  currentSearch = "";
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = "";
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".filter-btn[data-value='Tất cả']").forEach(b => b.classList.add("active"));
  const levelSelect = document.getElementById("levelFilter");
  if (levelSelect) levelSelect.value = "Tất cả";
  applyFilter();
}

function initFilters() {
  // Search
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      currentSearch = e.target.value;
      applyFilter();
    });
  }

  // Category buttons
  const catContainer = document.getElementById("categoryFilters");
  if (catContainer && typeof categories !== "undefined") {
    catContainer.innerHTML = categories.map(cat => `
      <button class="btn filter-btn ${cat === "Tất cả" ? "active" : ""}" data-value="${cat}" onclick="setCat('${cat}')">
        ${cat}
      </button>
    `).join("");
  }

  // Level select
  const levelSelect = document.getElementById("levelFilter");
  if (levelSelect && typeof levels !== "undefined") {
    levelSelect.innerHTML = levels.map(l => `<option value="${l}">${l}</option>`).join("");
    levelSelect.addEventListener("change", e => {
      currentLevel = e.target.value;
      applyFilter();
    });
  }
}

function setCat(cat) {
  currentCategory = cat;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(`.filter-btn[data-value="${cat}"]`).forEach(b => b.classList.add("active"));
  applyFilter();
}

// ===== MODAL =====
function openModal(id) {
  const ev = events.find(e => e.id === id);
  if (!ev) return;

  document.getElementById("modalTitle").textContent = ev.title;
  document.getElementById("modalImage").src = ev.image;
  document.getElementById("modalImage").alt = ev.title;
  document.getElementById("modalCategory").textContent = ev.category;
  document.getElementById("modalLevel").textContent = ev.level;
  document.getElementById("modalDate").textContent = formatDate(ev.date) + " | " + ev.time;
  document.getElementById("modalLocation").textContent = ev.location;
  document.getElementById("modalSlots").textContent = ev.slots + " chỗ trống";
  document.getElementById("modalSpeaker").textContent = ev.speaker;
  document.getElementById("modalDescription").textContent = ev.description;
  document.getElementById("modalDetail").textContent = ev.detail;
  document.getElementById("modalRegisterBtn").href = "register.html?id=" + ev.id;

  const modal = new bootstrap.Modal(document.getElementById("eventModal"));
  modal.show();
}

// ===== FORM REGISTRATION =====
function initRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;

  // Populate event select from URL param
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedId = urlParams.get("id");
  const eventSelect = document.getElementById("eventSelect");
  if (eventSelect && typeof events !== "undefined") {
    eventSelect.innerHTML = '<option value="">-- Chọn sự kiện --</option>' +
      events.map(ev => `<option value="${ev.id}" ${ev.id == preselectedId ? "selected" : ""}>${ev.title}</option>`).join("");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateForm()) {
      saveRegistration();
    }
  });

  // Real-time validation
  ["fullname", "email", "phone", "className", "eventSelect"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("blur", () => validateField(id));
    if (el) el.addEventListener("input", () => clearError(id));
  });
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "Error");
  if (field) field.classList.add("is-invalid");
  if (errorEl) errorEl.textContent = message;
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "Error");
  if (field) { field.classList.remove("is-invalid"); field.classList.add("is-valid"); }
  if (errorEl) errorEl.textContent = "";
}

function validateField(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return true;
  const value = field.value.trim();

  if (fieldId === "fullname") {
    if (!value) { showError(fieldId, "Họ và tên không được để trống."); return false; }
    if (value.length < 3) { showError(fieldId, "Họ và tên phải có ít nhất 3 ký tự."); return false; }
  }
  if (fieldId === "email") {
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) { showError(fieldId, "Email không được để trống."); return false; }
    if (!emailReg.test(value)) { showError(fieldId, "Email không đúng định dạng."); return false; }
  }
  if (fieldId === "phone") {
    const phoneReg = /^\d{9,11}$/;
    if (!value) { showError(fieldId, "Số điện thoại không được để trống."); return false; }
    if (!phoneReg.test(value)) { showError(fieldId, "Số điện thoại chỉ chứa chữ số, từ 9 đến 11 số."); return false; }
  }
  if (fieldId === "className") {
    if (!value) { showError(fieldId, "Lớp không được để trống."); return false; }
  }
  if (fieldId === "eventSelect") {
    if (!value) { showError(fieldId, "Vui lòng chọn sự kiện."); return false; }
  }

  clearError(fieldId);
  return true;
}

function validateForm() {
  const fields = ["fullname", "email", "phone", "className", "eventSelect"];
  return fields.map(f => validateField(f)).every(v => v === true);
}

function saveRegistration() {
  const eventId = parseInt(document.getElementById("eventSelect").value);
  const ev = events.find(e => e.id === eventId);

  const registration = {
    id: Date.now(),
    fullname: document.getElementById("fullname").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    className: document.getElementById("className").value.trim(),
    eventId: eventId,
    eventTitle: ev ? ev.title : "",
    note: document.getElementById("note").value.trim(),
    registeredAt: new Date().toLocaleString("vi-VN")
  };

  const existing = JSON.parse(localStorage.getItem("registrations") || "[]");

  // Check duplicate email + event
  const isDuplicate = existing.some(r => r.email === registration.email && r.eventId === registration.eventId);
  if (isDuplicate) {
    showAlert("Bạn đã đăng ký sự kiện này với email này rồi!", "warning");
    return;
  }

  existing.push(registration);
  localStorage.setItem("registrations", JSON.stringify(existing));

  showAlert("Đăng ký thành công! Chúc bạn tham gia vui vẻ 🎉", "success");
  document.getElementById("registerForm").reset();
  document.querySelectorAll(".is-valid, .is-invalid").forEach(el => {
    el.classList.remove("is-valid", "is-invalid");
  });

  setTimeout(() => { window.location.href = "registrations.html"; }, 1800);
}

function showAlert(msg, type) {
  const alertBox = document.getElementById("formAlert");
  if (!alertBox) return;
  alertBox.className = `alert alert-${type} mt-3`;
  alertBox.textContent = msg;
  alertBox.classList.remove("d-none");
  setTimeout(() => alertBox.classList.add("d-none"), 4000);
}

// ===== REGISTRATIONS PAGE =====
function loadRegistrations() {
  const container = document.getElementById("registrationList");
  if (!container) return;

  const data = JSON.parse(localStorage.getItem("registrations") || "[]");
  const countEl = document.getElementById("regCount");
  if (countEl) countEl.textContent = data.length;

  if (data.length === 0) {
    container.innerHTML = `
      <tr><td colspan="7" class="text-center py-4 text-muted">
        <i class="bi bi-inbox fs-2 d-block mb-2"></i>
        Chưa có đăng ký nào. <a href="register.html">Đăng ký ngay!</a>
      </td></tr>`;
    return;
  }

  container.innerHTML = data.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${r.fullname}</td>
      <td>${r.email}</td>
      <td>${r.phone}</td>
      <td>${r.className}</td>
      <td><span class="badge bg-primary text-wrap">${r.eventTitle}</span></td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="deleteRegistration(${r.id})">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  `).join("");
}

function deleteRegistration(id) {
  if (!confirm("Bạn có chắc muốn xóa đăng ký này?")) return;
  let data = JSON.parse(localStorage.getItem("registrations") || "[]");
  data = data.filter(r => r.id !== id);
  localStorage.setItem("registrations", JSON.stringify(data));
  loadRegistrations();
}

function clearAllRegistrations() {
  if (!confirm("Bạn có chắc muốn xóa TẤT CẢ đăng ký?")) return;
  localStorage.removeItem("registrations");
  loadRegistrations();
}

// ===== FEATURED EVENTS ON HOME PAGE =====
function renderFeaturedEvents() {
  const container = document.getElementById("featuredEvents");
  if (!container) return;
  const featured = events.slice(0, 3);
  container.innerHTML = featured.map(ev => `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="card event-card h-100">
        <div class="card-img-wrapper">
          <img src="${ev.image}" class="card-img-top" alt="${ev.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x300?text=Tech+Event'">
          <span class="badge ${getLevelBadgeClass(ev.level)} position-badge">${ev.level}</span>
        </div>
        <div class="card-body d-flex flex-column">
          <span class="category-tag mb-2">${ev.category}</span>
          <h5 class="card-title">${ev.title}</h5>
          <p class="card-text text-muted small flex-grow-1">${ev.description}</p>
          <div class="event-meta mt-2 mb-3">
            <div><i class="bi bi-calendar-event"></i> ${formatDate(ev.date)}</div>
            <div><i class="bi bi-geo-alt"></i> ${ev.location}</div>
          </div>
          <div class="d-flex gap-2">
            <a href="courses.html" class="btn btn-outline-primary btn-sm flex-fill"><i class="bi bi-info-circle"></i> Chi tiết</a>
            <a href="register.html?id=${ev.id}" class="btn btn-primary btn-sm flex-fill"><i class="bi bi-pencil-square"></i> Đăng ký</a>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", function () {
  // Home page
  renderFeaturedEvents();

  // Courses page
  if (document.getElementById("eventList")) {
    initFilters();
    applyFilter();
  }

  // Register page
  initRegisterForm();

  // Registrations page
  loadRegistrations();

  // Active nav link
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
});
