// 1. الـ 97 صورة — تبدأ بصورة روما وباباها أول حاجة!
const photosData = [
  // --- أول صورة: روما وباباها ---
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (7).jpeg", category: "family" },

  // --- باقي صور العيلة والسند ---
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM (2).jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM (5).jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM (6).jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM (4).jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM (1).jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM (4).jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM.jpeg", category: "family" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM (1).jpeg", category: "family" },

  // --- نجمة النهاردة (روما) ---
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (6).jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM.jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (1).jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM.jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM (4).jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM.jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM (1).jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (2).jpeg", category: "star" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (4).jpeg", category: "star" },

  // --- أحلى صحاب ---
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (1).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (3).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (2).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM (4).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM (6).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM (7).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (4).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (5).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.00 PM (5).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.00 PM.jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.00 PM (2).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.00 PM (3).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.00 PM (4).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM (3).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM (4).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM (2).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.02 PM (2).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.02 PM (3).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.02 PM (1).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.02 PM (4).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM (5).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM (6).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM (4).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM (7).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM (1).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM (2).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM (3).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.58 PM.jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (6).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM (7).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.59 PM.jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.00 PM (1).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM (5).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM (6).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM (7).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.01 PM.jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.19.02 PM.jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (3).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (6).jpeg", category: "friends" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM (3).jpeg", category: "friends" },

  // --- شريك العمر ---
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (5).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (6).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.49 PM (4).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.49 PM.jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.49 PM (1).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.49 PM (2).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.49 PM (3).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (3).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (5).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (7).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM (1).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.50 PM.jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM (1).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (1).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (7).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM.jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM (5).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM (6).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM (5).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM (6).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM (2).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM (3).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM (5).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.51 PM (6).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (2).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (3).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.52 PM (4).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (2).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (4).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.53 PM (5).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM (1).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM (3).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM (4).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.54 PM.jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM (2).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.55 PM (3).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM (2).jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.56 PM.jpeg", category: "couple" },
  { file: "WhatsApp Image 2026-12-12 at 4.18.57 PM (2).jpeg", category: "couple" }
];

// --- 1. الانتقال من الشاشة الأولى وتشغيل ملف song.mp3 ---
const welcomeScreen = document.getElementById("welcomeScreen");
const surpriseContent = document.getElementById("surpriseContent");
const openGiftBtn = document.getElementById("openGiftBtn");
const floatingMusicBtn = document.getElementById("floatingMusicBtn");
const musicBtnText = document.getElementById("musicBtnText");
const bgMusic = document.getElementById("bgMusic");
let isPlaying = false;

function playSong() {
  if (!bgMusic) return;
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtnText.textContent = "❚❚ وقّف الموسيقى";
  }).catch((err) => {
    console.log("خطأ في تشغيل الصوت:", err);
  });
}

openGiftBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("d-none");
  surpriseContent.classList.remove("d-none");
  floatingMusicBtn.classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });
  playSong();
});

floatingMusicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicBtnText.textContent = "♫ شغّل الموسيقى";
  } else {
    playSong();
  }
});

// --- 2. نافذة عرض الصور والهدايا ---
const photoModal = new bootstrap.Modal(document.getElementById("photoModal"));
const modalImage = document.getElementById("modalImage");
const modalCounter = document.getElementById("modalCounter");
const modalTitleBadge = document.getElementById("modalTitleBadge");
const prevPhotoBtn = document.getElementById("prevPhotoBtn");
const nextPhotoBtn = document.getElementById("nextPhotoBtn");

let currentList = photosData;
let currentIndex = 0;

function openModalAt(list, index, badgeTitle = "") {
  currentList = list;
  currentIndex = index;
  modalTitleBadge.textContent = badgeTitle;
  modalImage.src = "image/" + currentList[currentIndex].file;
  modalCounter.textContent = `${currentIndex + 1} / ${currentList.length}`;
  photoModal.show();
}

prevPhotoBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
  modalImage.src = "image/" + currentList[currentIndex].file;
  modalCounter.textContent = `${currentIndex + 1} / ${currentList.length}`;
});

nextPhotoBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % currentList.length;
  modalImage.src = "image/" + currentList[currentIndex].file;
  modalCounter.textContent = `${currentIndex + 1} / ${currentList.length}`;
});

// --- 3. عرض سكاشن الصور (تبدأ بصورة روما وباباها) ---
const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".purple-filter-btn");

function renderGallery(filter) {
  galleryGrid.innerHTML = "";
  const filtered = filter === "all"
    ? photosData
    : photosData.filter(item => item.category === filter);

  filtered.forEach((item, index) => {
    const col = document.createElement("div");
    col.className = "col-6 col-md-4";
    col.innerHTML = `
      <div class="story-photo-card">
        <div class="story-photo-inner">
          <img src="image/${item.file}" alt="ذكرى من حكايتنا" loading="lazy" />
        </div>
      </div>
    `;
    col.querySelector(".story-photo-card").addEventListener("click", () => {
      openModalAt(filtered, index, "صور من حكايتنا ✨");
    });
    galleryGrid.appendChild(col);
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.getAttribute("data-filter"));
  });
});

renderGallery("all");

// --- 4. قسم "لقطات من حكايتنا" ---
const highlightsGrid = document.getElementById("highlightsGrid");
const highlightPhotos = [
  photosData[0],
  photosData[9],
  photosData[18],
  photosData[20],
  photosData[58],
  photosData[60]
];

highlightPhotos.forEach((item, index) => {
  const col = document.createElement("div");
  col.className = "col-6 col-md-4";
  col.innerHTML = `
    <div class="story-photo-card">
      <div class="story-photo-inner">
        <img src="image/${item.file}" alt="لقطة مميزة" loading="lazy" />
      </div>
    </div>
  `;
  col.querySelector(".story-photo-card").addEventListener("click", () => {
    openModalAt(highlightPhotos, index, "لقطات من حكايتنا 💖");
  });
  highlightsGrid.appendChild(col);
});

// --- 5. عداد الـ 6 سنين (من بداية سنة 2020 بالأيام والساعات والدقائق والثواني) ---
const startYear2020 = new Date(2020, 0, 1, 0, 0, 0);

function updateFriendshipCounter() {
  const now = new Date();
  const diff = Math.max(0, now - startYear2020);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("cntDays").textContent = days.toLocaleString("ar-EG");
  document.getElementById("cntHours").textContent = hours.toLocaleString("ar-EG");
  document.getElementById("cntMinutes").textContent = minutes.toLocaleString("ar-EG");
  document.getElementById("cntSeconds").textContent = seconds.toLocaleString("ar-EG");
}
setInterval(updateFriendshipCounter, 1000);
updateFriendshipCounter();

// --- 6. قسم اطفي الشمعة + 15 هدية موحدة (كل هدية فيها 5 صور مختلفة عن اللي جنبها) ---
const candleItems = document.querySelectorAll(".candle-item");
const candleStatusText = document.getElementById("candleStatusText");
const giftsGrid = document.getElementById("giftsGrid");
let candlesBlownCount = 0;

candleItems.forEach(candle => {
  candle.addEventListener("click", () => {
    if (!candle.classList.contains("blown")) {
      candle.classList.add("blown");
      candlesBlownCount++;
      const remaining = 5 - candlesBlownCount;
      if (remaining > 0) {
        candleStatusText.textContent = `شطورة! متبقي ${remaining} شمعات ✨`;
      } else {
        candleStatusText.textContent = "الشمع طفي! افتحي الهدايا دلوقتي 🎁🎉";
      }
    }
  });
});

// توزيع 75 صورة فريدة على الـ 15 هدية (5 صور مختلفة جوه كل هدية)
for (let g = 0; g < 15; g++) {
  const fiveDistinctPhotos = photosData.slice(g * 5, g * 5 + 5);
  const btn = document.createElement("button");
  btn.className = "gift-circle-btn";
  btn.innerHTML = "🎁";
  btn.title = `هدية رقم ${g + 1} (5 صور مميزة)`;
  btn.addEventListener("click", () => {
    btn.classList.add("opened");
    openModalAt(fiveDistinctPhotos, 0, `هدية رقم ${g + 1} 🎁`);
  });
  giftsGrid.appendChild(btn);
}