const sessionNameField = document.getElementById("sessionName");
const sessionNotesField = document.getElementById("sessionNotes");
const sessionCounterLabel = document.getElementById("sessionCounter");
const sessionStatusLabel = document.getElementById("sessionStatus");
const sessionClearButton = document.getElementById("clearSession");
const sessionHintButton = document.getElementById("refreshHint");

const sessionVisits = Number(sessionStorage.getItem("webspace_visits") || 0) + 1;
sessionStorage.setItem("webspace_visits", sessionVisits);
sessionCounterLabel.textContent = sessionVisits;

sessionNameField.value = sessionStorage.getItem("webspace_name") || "";
sessionNotesField.value = sessionStorage.getItem("webspace_notes") || "";

function saveSessionDraft() {
  sessionStorage.setItem("webspace_name", sessionNameField.value);
  sessionStorage.setItem("webspace_notes", sessionNotesField.value);
  sessionStatusLabel.textContent = "تم حفظ المسودة تلقائيًا في جلسة التبويب.";
}

sessionNameField.addEventListener("input", saveSessionDraft);
sessionNotesField.addEventListener("input", saveSessionDraft);

sessionClearButton.addEventListener("click", () => {
  sessionStorage.removeItem("webspace_name");
  sessionStorage.removeItem("webspace_notes");
  sessionNameField.value = "";
  sessionNotesField.value = "";
  sessionStatusLabel.textContent = "تم مسح المسودة. عدّاد الزيارات لم يتأثر.";
});

sessionHintButton.addEventListener("click", () => {
  sessionStatusLabel.textContent = "اكتبي بياناتك ثم حدّثي الصفحة باستخدام F5. ستبقى البيانات في التبويب نفسه.";
});
