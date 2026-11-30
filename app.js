const query = document.querySelector("#query");
const kind = document.querySelector("#kind");
const year = document.querySelector("#year");
const cards = document.querySelector("#cards");
const count = document.querySelector("#count");
const resetFilters = document.querySelector("#reset-filters");
const quiz = document.querySelector("#quiz");
const set = document.querySelector("#set");
const questions = document.querySelector("#questions");
const score = document.querySelector("#score");

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").trim();
}

function renderCatalog() {
  const terms = normalize(query.value).split(/\s+/).filter(Boolean);
  const matches = catalog.filter((item) => {
    const searchable = normalize([item.title, item.source, item.note, item.year].join(" "));
    return terms.every((term) => searchable.includes(term))
      && (!kind.value || item.kind === kind.value)
      && (!year.value || String(item.year) === year.value);
  });
  count.textContent = matches.length + " tài liệu";
  resetFilters.hidden = !(query.value || kind.value || year.value);
  cards.replaceChildren();
  for (const item of matches) {
    const card = element("article", "", "card");
    const source = item.year ? item.year + " · " + item.source : item.source;
    const link = element("a", "Mở tài liệu");
    link.href = item.url;
    link.setAttribute("aria-label", "Mở tài liệu " + item.title);
    card.append(element("span", item.kind, "tag"), element("h3", item.title),
      element("p", source), element("p", item.note), link);
    cards.append(card);
  }
  if (!matches.length) {
    cards.append(element("p", "Không tìm thấy tài liệu. Em có thể đổi từ khóa hoặc xóa bộ lọc.", "empty"));
  }
}

for (const value of [...new Set(catalog.map((item) => item.year).filter(Boolean))].sort((a, b) => b - a)) {
  year.add(new Option(value, value));
}
query.addEventListener("input", renderCatalog);
kind.addEventListener("change", renderCatalog);
year.addEventListener("change", renderCatalog);
resetFilters.addEventListener("click", () => {
  query.value = kind.value = year.value = "";
  renderCatalog();
  query.focus();
});
renderCatalog();

for (const [index, entry] of quizzes.entries()) {
  set.add(new Option(entry.title, index));
}

function renderQuiz() {
  questions.replaceChildren();
  score.textContent = "";
  quizzes[Number(set.value)].questions.forEach((question, index) => {
    const field = document.createElement("fieldset");
    const name = "question-" + index;
    field.append(element("legend", (index + 1) + ". " + question.prompt));
    question.options.forEach((option, optionIndex) => {
      const label = element("label", "", "answer");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = name;
      input.value = optionIndex;
      input.required = optionIndex === 0;
      label.append(input, option);
      field.append(label);
    });
    const feedback = element("p", "", "feedback");
    feedback.hidden = true;
    field.append(feedback);
    questions.append(field);
  });
}

set.addEventListener("change", renderQuiz);
quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(quiz);
  let total = 0;
  const current = quizzes[Number(set.value)].questions;
  current.forEach((question, index) => {
    const correct = answers.get("question-" + index) === String(question.correct);
    total += Number(correct);
    const feedback = questions.children[index].querySelector(".feedback");
    const verdict = correct ? "Đúng. " : "Đáp án đúng là " + question.options[question.correct] + ". ";
    feedback.textContent = verdict + question.explain;
    feedback.hidden = false;
  });
  score.textContent = "Đúng " + total + "/" + current.length + " câu.";
});
quiz.addEventListener("change", (event) => {
  if (event.target.type !== "radio") return;
  score.textContent = "";
  for (const feedback of questions.querySelectorAll(".feedback")) feedback.hidden = true;
});
quiz.addEventListener("reset", (event) => {
  event.preventDefault();
  renderQuiz();
});
renderQuiz();

function drawGraph() {
  const canvas = document.querySelector("#graph");
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  const originX = 270;
  const originY = 173;
  const unit = 79;

  context.fillStyle = "#173b35";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "#32544d";
  context.beginPath();
  for (let x = 20; x < width; x += 25) {
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let y = 23; y < height; y += 25) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.stroke();

  context.strokeStyle = "#7fa99d";
  context.beginPath();
  context.moveTo(20, originY);
  context.lineTo(width - 20, originY);
  context.moveTo(originX, 20);
  context.lineTo(originX, height - 20);
  context.stroke();

  context.strokeStyle = "#d4f7b2";
  context.lineWidth = 4;
  context.beginPath();
  for (let px = 0; px <= width; px++) {
    const x = (px - originX) / unit;
    const py = originY - 49 * (x ** 3 - 3 * x);
    if (px === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.stroke();

  context.fillStyle = "#d4f7b2";
  for (const [x, y] of [[-1, 2], [1, -2]]) {
    context.beginPath();
    context.arc(originX + unit * x, originY - 49 * y, 6, 0, 2 * Math.PI);
    context.fill();
  }
  context.font = "20px Georgia";
  context.fillText("y = x³ − 3x", 24, 37);
  context.font = "italic 18px Georgia";
  context.fillText("x", width - 33, originY - 9);
  context.fillText("y", originX + 10, 33);
}
drawGraph();
