
/* =========================================================
   ADEN PLATFORM - MAIN SCRIPT
   Supabase publishable-key configuration for browser use.
   Never place the sb_secret key in this file.
   ========================================================= */
const SUPABASE_URL = "https://txqqfiphdsuedwcrvjjs.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_vAl9_2mj6xGgSpROT9nRfA_wFGxIC-R";
console.info("Aden Platform script loaded: v2026.12.13.2");

/*
  Publishable keys are not JWTs. Supabase expects them in the apikey
  header only. Remove the SDK's matching default Bearer header while
  preserving any other Authorization value if one is ever present.
*/
function supabasePublicFetch(input, init = {}) {
  const requestHeaders =
    typeof Request !== "undefined" && input instanceof Request
      ? input.headers
      : undefined;
  const headers = new Headers(requestHeaders || undefined);

  new Headers(init.headers || {}).forEach((value, key) => {
    headers.set(key, value);
  });

  if (!headers.has("apikey")) {
    headers.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  }

  if (headers.get("Authorization") === `Bearer ${SUPABASE_PUBLISHABLE_KEY}`) {
    headers.delete("Authorization");
  }

  return fetch(input, { ...init, headers });
}

/* ===== ARABIC / ENGLISH TRANSLATIONS ===== */
const adenTranslations = {
  brandName: ["سفراء الزمن", "Sufara Alzaman"],
  homeNav: ["الرئيسية", "Home"],
  placesNav: ["الأماكن القريبة", "Nearby Places"],
  experienceNav: ["شارك تجربتك", "Share Your Experience"],
  contactNav: ["تواصل معنا", "Contact Us"],
  heroTitle: ["اكتشف سحر عدن", "Discover the Charm of Aden"],
  startButton: ["ابدأ", "Get Started"],
  placesTitle: ["الأماكن القريبة", "Nearby Places"],
  adenMall: ["عدن مول", "Aden Mall"],
  adenMallDesc: ["أشهر مركز تسوق في عدن", "One of Aden’s best-known shopping malls"],
  adenCisterns: ["صهاريج عدن", "Aden Cisterns"],
  cisternsDesc: ["معلم تاريخي شهير في كريتر", "A famous historical landmark in Crater"],
  shiraaRestaurant: ["مطعم الشراع", "Al Shiraa Restaurant"],
  restaurantDesc: ["مطعم مميز بإطلالة بحرية رائعة", "A distinctive restaurant with a beautiful sea view"],
  mapButton: ["عرض على الخريطة", "View on Map"],
  shareTitle: ["شارك تجربتك", "Share Your Experience"],
  addExperience: ["إضافة تجربة", "Add an Experience"],
  modalTitle: ["شاركنا تجربتك", "Share Your Experience"],
  uploadPrompt: ["اضغط لاختيار صورة", "Click to Choose an Image"],
  publishButton: ["نشر", "Publish"],
  sendButton: ["إرسال", "Submit"],
  surveySuccess: ["✅ تم إرسال ردك بنجاح شكراً لك", "✅ Your response was sent successfully. Thank you!"],
  guideTitle: ["استكشف عدن", "Explore Aden"],
  restaurants: ["مطاعم", "Restaurants"],
  restaurantCount: ["24 مكان", "24 places"],
  hotels: ["فنادق", "Hotels"],
  hotelCount: ["12 فندق", "12 hotels"],
  landmarks: ["معالم أثرية", "Historical Landmarks"],
  landmarkCount: ["8 مواقع", "8 sites"],
  supermarkets: ["سوبرماركت", "Supermarkets"],
  supermarketCount: ["15 متجر", "15 stores"],
  cafes: ["كافيهات", "Cafés"],
  cafeCount: ["18 كافيه", "18 cafés"]
};

const adenPlaceholders = {
  namePlaceholder: ["اسمك", "Your name"],
  placePlaceholder: ["المكان", "Place"],
  commentPlaceholder: ["تعليقك", "Your comment"],
  feedbackPlaceholder: ["رأيك", "Your feedback"]
};

function adenGetSavedLanguage() {
  try {
    return localStorage.getItem("aden-page-language") === "en" ? "en" : "ar";
  } catch (error) {
    return "ar";
  }
}

window.adenCurrentLanguage = adenGetSavedLanguage();

window.adenText = function (arabicText, englishText) {
  return window.adenCurrentLanguage === "en" ? englishText : arabicText;
};

window.applyAdenLanguage = function (language) {
  const lang = language === "en" ? "en" : "ar";
  window.adenCurrentLanguage = lang;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = adenTranslations[element.dataset.i18n];
    if (translation) {
      element.textContent = translation[lang === "ar" ? 0 : 1];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const translation = adenPlaceholders[element.dataset.i18nPlaceholder];
    if (translation) {
      element.placeholder = translation[lang === "ar" ? 0 : 1];
    }
  });

  document.querySelectorAll(".language-switch [data-language]").forEach((button) => {
    const isActive = button.dataset.language === lang;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll("a[data-map-ar][data-map-en]").forEach((link) => {
    const mapQuery = lang === "en" ? link.dataset.mapEn : link.dataset.mapAr;
    link.href = "https://maps.google.com/?q=" + encodeURIComponent(mapQuery);
  });

  try {
    localStorage.setItem("aden-page-language", lang);
  } catch (error) {
    // يستمر تبديل اللغة حتى إذا منع المتصفح التخزين المحلي.
  }
};

/* تهيئة زر اللغة فور تحميل ملف JavaScript، دون انتظار Supabase. */
function initAdenLanguageSwitch() {
  const switcher = document.querySelector(".language-switch");

  if (switcher && !switcher.dataset.languageReady) {
    switcher.dataset.languageReady = "true";
    switcher.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-language]");
      if (!button || !switcher.contains(button)) return;
      window.applyAdenLanguage(button.dataset.language);
    });
  }

  window.applyAdenLanguage(window.adenCurrentLanguage);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAdenLanguageSwitch, { once: true });
} else {
  initAdenLanguageSwitch();
}

/* ===== PAGE FEATURES ===== */
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal");
  const openBtn = document.getElementById("openBtn");
  const form = document.getElementById("form");
  const fileInput = document.getElementById("file");
  const uploadBox = document.getElementById("uploadBox");
  const preview = document.getElementById("preview");
  const gallery = document.getElementById("gallery");
  const nameInput = document.getElementById("name");
  const placeInput = document.getElementById("place");
  const commentInput = document.getElementById("comment");
  const expMsg = document.getElementById("expMsg");
  const surveyForm = document.getElementById("surveyForm");
  const ratingValue = document.getElementById("ratingValue");
  const successMsg = document.getElementById("successMsg");

  let imageFile = null;
  let previewObjectUrl = null;
  let supabaseClient = null;

  function getSafeImageExtension(file) {
    const extensions = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/gif": "gif",
      "image/avif": "avif",
      "image/bmp": "bmp",
      "image/x-ms-bmp": "bmp"
    };
    return extensions[file.type] || "img";
  }

  function clearPreviewUrl() {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = null;
    }
  }

  /* Initialize Supabase with the public publishable key. */
  if (window.supabase && typeof window.supabase.createClient === "function") {
    try {
      supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY,
        {
          global: { fetch: supabasePublicFetch },
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
          }
        }
      );
    } catch (error) {
      console.error("تعذر تهيئة Supabase:", error?.message || error, error);
    }
  } else {
    console.warn("مكتبة Supabase غير متاحة؛ سيظل تبديل اللغة يعمل.");
  }

  function showMessage(message, type = "success") {
    if (!expMsg) return;
    expMsg.textContent = message;
    expMsg.className = "form-message " + type;
    expMsg.style.display = "block";
    window.setTimeout(() => {
      expMsg.style.display = "none";
    }, 3000);
  }

  function addCard(name, place, comment, image) {
    if (!gallery) return;

    const card = document.createElement("div");
    card.className = "gallery-card";

    const imageElement = document.createElement("img");
    imageElement.src = image;
    imageElement.alt = place || "";

    const content = document.createElement("div");
    content.className = "card-content";

    const placeHeading = document.createElement("h4");
    placeHeading.textContent = place;
    const commentParagraph = document.createElement("p");
    commentParagraph.textContent = comment;
    const nameSpan = document.createElement("span");
    nameSpan.textContent = name;

    content.append(placeHeading, commentParagraph, nameSpan);
    card.append(imageElement, content);
    gallery.prepend(card);
  }

  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.style.display = "none";
    });
  }

  if (uploadBox && fileInput && preview) {
    uploadBox.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      imageFile = fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
      if (!imageFile) return;

      if (!imageFile.type.startsWith("image/")) {
        imageFile = null;
        fileInput.value = "";
        showMessage(window.adenText("الملف المختار ليس صورة صالحة.", "The selected file is not a valid image."), "error");
        return;
      }

      clearPreviewUrl();
      previewObjectUrl = URL.createObjectURL(imageFile);
      preview.src = previewObjectUrl;
      preview.style.display = "block";
    });
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = nameInput ? nameInput.value.trim() : "";
      const place = placeInput ? placeInput.value.trim() : "";
      const comment = commentInput ? commentInput.value.trim() : "";

      if (!name || !place || !comment) {
        alert(window.adenText("أكمل جميع الحقول", "Please complete all fields."));
        return;
      }

      if (!imageFile) {
        alert(window.adenText("ارفع صورة", "Please upload an image."));
        return;
      }

      if (!supabaseClient) {
        showMessage(window.adenText(
          "تعذر الاتصال بخدمة النشر. تحقق من اتصال الإنترنت ثم أعد المحاولة.",
          "The publishing service is unavailable. Check your internet connection and try again."
        ), "error");
        return;
      }

      try {
        // Use an ASCII-only generated filename; keep the experience text in the database.
        const extension = getSafeImageExtension(imageFile);
        const randomPart = Math.random().toString(36).slice(2, 10);
        const fileName = `${Date.now()}-${randomPart}.${extension}`;
        const { error: uploadError } = await supabaseClient
          .storage
          .from("experiences")
          .upload(fileName, imageFile, {
            cacheControl: "3600",
            upsert: false,
            contentType: imageFile.type || "application/octet-stream"
          });
        if (uploadError) throw uploadError;

        const { data } = supabaseClient
          .storage.from("experiences").getPublicUrl(fileName);
        const imageUrl = data.publicUrl;

        const { error: dbError } = await supabaseClient
          .from("experiences")
          .insert([{
            user_name: name,
            place: place,
            comment: comment,
            image_url: imageUrl
          }]);
        if (dbError) throw dbError;

        addCard(name, place, comment, imageUrl);
        form.reset();
        clearPreviewUrl();
        if (preview) {
          preview.removeAttribute("src");
          preview.style.display = "none";
        }
        imageFile = null;
        if (modal) modal.style.display = "none";
        showMessage(window.adenText(
          "✅ تم نشر تجربتك شكراً لتفاعلك",
          "✅ Your experience has been published. Thank you for sharing!"
        ));
      } catch (error) {
        console.error("خطأ أثناء نشر التجربة:", error?.message || error, error);
        showMessage(window.adenText(
          `❌ تعذر نشر التجربة: ${error?.message || "خطأ غير معروف"}`,
          `❌ Could not publish the experience: ${error?.message || "Unknown error"}`
        ), "error");
      }
    });
  }

  async function loadExperiences() {
    if (!supabaseClient || !gallery) return;

    try {
      const { data, error } = await supabaseClient
        .from("experiences")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      gallery.replaceChildren();
      (data || []).forEach((item) => {
        addCard(item.user_name, item.place, item.comment, item.image_url);
      });
    } catch (error) {
      console.error("تعذر تحميل التجارب:", error);
    }
  }

  loadExperiences();

  /* ===== STAR RATING (إذا كانت عناصر التقييم موجودة) ===== */
  document.querySelectorAll(".rating span").forEach((star) => {
    star.addEventListener("click", () => {
      document.querySelectorAll(".rating span").forEach((item) => {
        item.classList.remove("active");
      });
      star.classList.add("active");
      if (ratingValue) ratingValue.value = star.dataset.rate || "";
    });
  });

  /* ===== SURVEY SUBMISSION ===== */
  if (surveyForm) {
    surveyForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      try {
        const response = await fetch("https://formspree.io/f/xaqajwvd", {
          method: "POST",
          body: new FormData(surveyForm),
          headers: { Accept: "application/json" }
        });

        if (!response.ok) throw new Error("Survey submission failed");
        if (successMsg) successMsg.style.display = "block";
        surveyForm.reset();

        window.setTimeout(() => {
          if (successMsg) successMsg.style.display = "none";
        }, 3000);
      } catch (error) {
        console.error("تعذر إرسال الاستبيان:", error);
        alert(window.adenText(
          "تعذر إرسال الرد. تحقق من اتصال الإنترنت وحاول مرة أخرى.",
          "Your response could not be sent. Check your internet connection and try again."
        ));
      }
    });
  }
});
