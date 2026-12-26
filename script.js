const dateEl = document.getElementById("todayDate");
if (dateEl) dateEl.textContent = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date());

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
menuBtn?.addEventListener("click", () => sidebar.classList.toggle("open"));

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("startLearning")?.addEventListener("click", () => {
  showToast("Your Python loops learning path is ready. This is a prototype demo.");
  document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth", block: "center" });
});

const answers = document.querySelectorAll(".answer-option");
const feedback = document.getElementById("quizFeedback");
answers.forEach(button => {
  button.addEventListener("click", () => {
    answers.forEach(item => {
      item.classList.remove("correct", "incorrect");
      item.disabled = false;
    });
    if (button.dataset.answer === "for") {
      button.classList.add("correct");
      feedback.textContent = "Correct! A for loop is commonly used to iterate over a sequence or a known range.";
    } else {
      button.classList.add("incorrect");
      document.querySelector('[data-answer="for"]').classList.add("correct");
      feedback.textContent = "Not quite. The correct answer is a for loop. It is useful when iterating through a sequence or range.";
    }
    answers.forEach(item => item.disabled = true);
  });
});

document.getElementById("resetQuiz")?.addEventListener("click", () => {
  answers.forEach(item => {
    item.classList.remove("correct", "incorrect");
    item.disabled = false;
  });
  feedback.textContent = "";
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    if (window.innerWidth <= 760) sidebar.classList.remove("open");
  });
});
