const cookieNameField = document.getElementById("cookieName");
const cookieThemeField = document.getElementById("cookieTheme");
const cookieDurationField = document.getElementById("cookieDuration");
const saveCookieButton = document.getElementById("saveCookie");
const readCookieButton = document.getElementById("readCookie");
const deleteCookieButton = document.getElementById("deleteCookie");
const cookieStatusLabel = document.getElementById("cookieStatus");
const cookieOutputBox = document.getElementById("cookieOutput");
const cookieWelcomeLabel = document.getElementById("cookieWelcome");
const cookieThemeText = document.getElementById("cookieThemeText");
const cookieStateLabel = document.getElementById("cookieState");

function createCookie(cookieName, cookieValue, lifetimeSeconds) {
  document.cookie = `${encodeURIComponent(cookieName)}=${encodeURIComponent(cookieValue)}; max-age=${lifetimeSeconds}; path=/; SameSite=Lax`;
}

function findCookie(cookieName) {
  const cookieParts = document.cookie ? document.cookie.split("; ") : [];

  for (const cookiePart of cookieParts) {
    const separatorIndex = cookiePart.indexOf("=");
    const storedName = cookiePart.slice(0, separatorIndex);
    const storedValue = cookiePart.slice(separatorIndex + 1);

    if (decodeURIComponent(storedName) === cookieName) {
      return decodeURIComponent(storedValue);
    }
  }

  return null;
}

function refreshCookieDisplay() {
  const savedUser = findCookie("webspace_user");
  const savedTheme = findCookie("webspace_theme");

  cookieOutputBox.textContent = document.cookie || "لا توجد كوكيز محفوظة حاليًا.";

  if (savedUser || savedTheme) {
    cookieWelcomeLabel.textContent = savedUser ? `أهلًا ${savedUser}!` : "أهلًا بكِ!";
    cookieThemeText.textContent = savedTheme === "soft"
      ? "تم اختيار النمط الهادئ."
      : "تم اختيار النمط الفاتح.";
    cookieStateLabel.textContent = "التفضيلات محفوظة";
    cookieStatusLabel.textContent = "تمت قراءة التفضيلات الحالية من الكوكيز.";
  } else {
    cookieWelcomeLabel.textContent = "أهلًا بكِ!";
    cookieThemeText.textContent = "اختاري تفضيلاتك لتظهر هنا.";
    cookieStateLabel.textContent = "غير محفوظة";
  }
}

saveCookieButton.addEventListener("click", () => {
  const chosenName = cookieNameField.value.trim() || "زائرة";
  const chosenTheme = cookieThemeField.value;
  const chosenDuration = Number(cookieDurationField.value);

  createCookie("webspace_user", chosenName, chosenDuration);
  createCookie("webspace_theme", chosenTheme, chosenDuration);

  cookieStatusLabel.textContent = "تم حفظ تفضيلاتك بنجاح.";
  refreshCookieDisplay();
});

readCookieButton.addEventListener("click", refreshCookieDisplay);

deleteCookieButton.addEventListener("click", () => {
  createCookie("webspace_user", "", 0);
  createCookie("webspace_theme", "", 0);
  cookieNameField.value = "";
  cookieStatusLabel.textContent = "تم حذف الكوكيز.";
  refreshCookieDisplay();
});

const rememberedTheme = findCookie("webspace_theme");
if (rememberedTheme === "soft") {
  document.body.style.background = "#f5fbf8";
}
refreshCookieDisplay();
