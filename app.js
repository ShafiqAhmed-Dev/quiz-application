const questions = [
  { q: "Which HTTP method is normally used to retrieve data?", options: ["GET","POST","PUT","DELETE"], answer: 0 },
  { q: "Which technology is used to style HTML pages?", options: ["SQL","CSS","C#","JSON"], answer: 1 },
  { q: "What does API commonly stand for?", options: ["Application Programming Interface","Advanced Program Internet","Application Page Input","Automated Program Integration"], answer: 0 },
  { q: "Which JavaScript keyword declares a constant?", options: ["var","let","const","fixed"], answer: 2 },
  { q: "Which status code means Not Found?", options: ["200","301","404","500"], answer: 2 }
];

let current = 0, score = 0, selected = null;
const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const next = document.querySelector("#next");
const result = document.querySelector("#result");

function render() {
  selected = null;
  next.disabled = true;
  const item = questions[current];
  questionEl.innerHTML = `<h2>${current + 1}. ${item.q}</h2>`;
  optionsEl.innerHTML = item.options.map((x, i) =>
    `<button class="option" data-index="${i}">${x}</button>`).join("");

  optionsEl.querySelectorAll(".option").forEach(btn => btn.addEventListener("click", () => {
    optionsEl.querySelectorAll(".option").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    selected = Number(btn.dataset.index);
    next.disabled = false;
  }));
}

next.addEventListener("click", () => {
  if (selected === questions[current].answer) score++;
  current++;
  if (current < questions.length) render();
  else {
    questionEl.innerHTML = "<h2>Quiz complete</h2>";
    optionsEl.innerHTML = "";
    next.remove();
    result.textContent = `Your score: ${score}/${questions.length}`;
  }
});

render();
