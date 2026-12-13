
const questions = [
  {
    text: 'Which tag is a heading?',
    choices: ['h1', 'p', 'div'],
    answer: 0
  },
  {
    text: 'Which language styles a page?',
    choices: ['CSS', 'SQL', 'C++'],
    answer: 0
  },
  {
    text: 'How many days in a week?',
    choices: ['5', '7', '9'],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

function render() {
  document.getElementById('question').textContent =
    questions[index].text;

  document.getElementById('feedback').textContent = '';
  document.getElementById('answers').innerHTML = '';

  answered = false;

  questions[index].choices.forEach((choice, i) => {
    const button = document.createElement('button');

    button.textContent = choice;

    button.onclick = () => {
      if (answered) return;

      answered = true;

      if (i === questions[index].answer) {
        score++;
        document.getElementById('feedback').textContent =
          'Correct!';
      } else {
        document.getElementById('feedback').textContent =
          'Incorrect!';
      }

      document.querySelectorAll('#answers button').forEach(btn => {
        btn.disabled = true;
      });
    };

    document.getElementById('answers').appendChild(button);
  });
}

document.getElementById('next').onclick = () => {
  if (!answered) {
    document.getElementById('feedback').textContent =
      'Please select an answer first!';
    return;
  }

  index++;

  if (index < questions.length) {
    render();
  } else {
    document.getElementById('question').textContent =
      'Quiz Completed!';

    document.getElementById('answers').innerHTML = '';

    document.getElementById('feedback').textContent =
      `Your final score: ${score}/${questions.length}`;

    document.getElementById('next').disabled = true;
  }
};

render();
