// The supplied question array contains three practice questions.
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days are in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const restartButton = document.getElementById('restart');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');
const progressCountEl = document.getElementById('progress-count');
const progressBar = document.getElementById('progress-bar');

function render() {
  const current = questions[index];
  questionEl.textContent = current.text;
  answersEl.replaceChildren();
  feedbackEl.textContent = '';
  scoreEl.textContent = '';
  answered = false;
  nextButton.disabled = true;
  nextButton.hidden = false;
  nextButton.textContent = index === questions.length - 1 ? 'Show final score' : 'Next question';
  progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
  progressCountEl.textContent = `${index} answered`;
  progressBar.style.width = `${(index / questions.length) * 100}%`;

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = choice;
    button.addEventListener('click', () => chooseAnswer(choiceIndex));
    answersEl.append(button);
  });
}

function chooseAnswer(choiceIndex) {
  // Ignore any further answer clicks for this question.
  if (answered) return;
  answered = true;

  const current = questions[index];
  const buttons = answersEl.querySelectorAll('button');
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === current.answer) button.classList.add('correct');
    if (i === choiceIndex && choiceIndex !== current.answer) button.classList.add('incorrect');
  });

  if (choiceIndex === current.answer) {
    score += 1;
    feedbackEl.textContent = 'Correct! Well done.';
  } else {
    feedbackEl.textContent = `Not quite. The correct answer is ${current.choices[current.answer]}.`;
  }

  progressCountEl.textContent = `${index + 1} answered`;
  nextButton.disabled = false;
}

nextButton.addEventListener('click', () => {
  // Do not move forward until the current question has one answer.
  if (!answered) return;

  if (index < questions.length - 1) {
    index += 1;
    render();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  questionEl.textContent = 'Quiz complete!';
  answersEl.replaceChildren();
  feedbackEl.textContent = 'You have answered all three questions.';
  progressEl.textContent = 'Completed';
  progressCountEl.textContent = `${questions.length} answered`;
  progressBar.style.width = '100%';
  nextButton.hidden = true;
  restartButton.hidden = false;
  scoreEl.textContent = `Your score: ${score} out of ${questions.length}`;
}

restartButton.addEventListener('click', () => {
  index = 0;
  score = 0;
  restartButton.hidden = true;
  render();
});

render();
