const fallbackImages = [
  "Certificate_Fundamental-Command-Linux.jpg",
  "Certificate_Fundamental-Jaringan-Komputer.jpg",
  "Certificate_Fundamental-Penetration-Testing.jpg",
  "certificate-data-science.jpg",
  "certificate-dqlab-R.jpg",
  "Certificate-of-Completion-Introduction-to-Information-Security-page-00001.jpg",
  "dasar data sciensi.jpg",
  "dasar machine learning.jpg",
  "sertif machine learning.jpg",
  "sertifikat dicoding web pemrograman.jpg",
  "sertifikat-alibaba-cloud.jpg",
];

function formatTitle(filename) {
  return filename
    .replace(/\.jpe?g$/i, "")
    .replace(/\.png$/i, "")
    .replace(/\.webp$/i, "")
    .replace(/\.gif$/i, "")
    .replace(/\.avif$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\bpage \d+$/i, "")
    .replace(/\bpage-\d+$/i, "")
    .replace(/\bpage\d+$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function loadGalleryFromFolder() {
  const container = document.getElementById("gallery-container");
  if (!container) return;

  container.innerHTML = "";

  try {
    const response = await fetch("./sertifikat/", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to load directory listing");
    const html = await response.text();
    const matches = [...html.matchAll(/href=["']([^"']+)["']/g)]
      .map((item) => item[1])
      .filter((name) => /\.(jpe?g|png|webp|gif|avif)$/i.test(name));

    if (matches.length > 0) {
      renderGallery(matches);
      return;
    }
  } catch (error) {
    console.warn("Falling back to local certificate list", error);
  }

  renderGallery(fallbackImages);
}

function renderGallery(files) {
  const container = document.getElementById("gallery-container");
  container.innerHTML = "";

  files.forEach((filename) => {
    const imageUrl = `./sertifikat/${encodeURI(filename)}`;
    const card = document.createElement("div");
    card.className = "overflow-hidden rounded-lg border border-warm-200 bg-white shadow-sm dark:border-warm-800 dark:bg-warm-800";

    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = formatTitle(filename);
    img.className = "h-48 w-full object-cover";
    img.loading = "lazy";

    const title = document.createElement("p");
    title.className = "border-t border-warm-200 bg-warm-50/50 p-3 text-center text-xs font-semibold text-warm-800 dark:border-warm-800 dark:bg-warm-800/40 dark:text-warm-50";
    title.textContent = formatTitle(filename);

    card.appendChild(img);
    card.appendChild(title);
    container.appendChild(card);
  });
}

function applyTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = saved === "dark" || (!saved && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
  const sunIcon = document.getElementById("sun-icon");
  const moonIcon = document.getElementById("moon-icon");
  if (isDark) {
    sunIcon?.classList.remove("hidden");
    moonIcon?.classList.add("hidden");
  } else {
    sunIcon?.classList.add("hidden");
    moonIcon?.classList.remove("hidden");
  }
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  const sunIcon = document.getElementById("sun-icon");
  const moonIcon = document.getElementById("moon-icon");
  if (isDark) {
    sunIcon?.classList.remove("hidden");
    moonIcon?.classList.add("hidden");
    showToast("Beralih ke mode malam");
  } else {
    sunIcon?.classList.add("hidden");
    moonIcon?.classList.remove("hidden");
    showToast("Beralih ke mode terang");
  }
}

function toggleDetail(detailId) {
  const detail = document.getElementById(detailId);
  const label = document.getElementById(detailId === "detail-job-1" ? "label-job-1" : "label-job-2");
  const arrow = document.getElementById(detailId === "detail-job-1" ? "arrow-job-1" : "arrow-job-2");

  if (!detail || !label || !arrow) return;

  if (detail.classList.contains("hidden")) {
    detail.classList.remove("hidden");
    arrow.classList.add("rotate-180");
    label.textContent = "Sembunyikan Informasi";
  } else {
    detail.classList.add("hidden");
    arrow.classList.remove("rotate-180");
    label.textContent = detailId === "detail-job-1" ? "Tampilkan Studi Kasus Teknis" : "Tampilkan Hasil Pencapaian";
  }
}

function copyContact(text, label) {
  navigator.clipboard
    .writeText(text)
    .then(() => showToast(`${label} berhasil disalin`))
    .catch(() => showToast("Gagal menyalin"));
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  if (!toast || !toastText) return;

  toastText.textContent = message;
  clearTimeout(toastTimer);
  toast.classList.remove("opacity-0", "translate-y-20");
  toast.classList.add("opacity-100", "translate-y-0");
  toastTimer = setTimeout(() => {
    toast.classList.remove("opacity-100", "translate-y-0");
    toast.classList.add("opacity-0", "translate-y-20");
  }, 3000);
}

function filterSkills(type) {
  const badges = document.querySelectorAll(".skill-badge");
  const buttons = ["all", "hard", "soft", "tools"];

  buttons.forEach((name) => {
    const btn = document.getElementById(`btn-skill-${name}`);
    if (name === type) {
      btn.className = "rounded bg-warm-900 px-3 py-1 font-semibold text-warm-50 shadow-sm dark:bg-warm-100 dark:text-warm-900";
    } else {
      btn.className = "rounded px-3 py-1 font-semibold text-warm-800 transition hover:bg-warm-50 dark:text-warm-200 dark:hover:bg-warm-900";
    }
  });

  badges.forEach((badge) => {
    const badgeType = badge.getAttribute("data-type");
    if (type === "all" || badgeType === type) {
      badge.style.display = "inline-flex";
      badge.style.opacity = "1";
      badge.style.transform = "scale(1)";
    } else {
      badge.style.opacity = "0";
      badge.style.transform = "scale(0.95)";
      setTimeout(() => {
        badge.style.display = "none";
      }, 150);
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  loadGalleryFromFolder();
  filterSkills("all");
});
