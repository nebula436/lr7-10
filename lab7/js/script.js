const container = document.createElement('div');
container.className = 'container';


const questionBox = document.createElement('div');
questionBox.className = 'question-box';


const questionInput = document.createElement('input');
questionInput.type = 'text';
questionInput.setAttribute('aria-label', 'Введіть запитання');
questionInput.maxLength = 200;
questionInput.value = 'В чому сенс життя?';
questionBox.appendChild(questionInput);
container.appendChild(questionBox);


const ballContainer = document.createElement('div');
ballContainer.className = 'ball-container';
ballContainer.setAttribute('role', 'button');
ballContainer.setAttribute('tabindex', '0');
ballContainer.setAttribute('aria-label', 'Отримати відповідь');


const answerText = document.createElement('span');
answerText.className = 'answer-text';
answerText.setAttribute('aria-live', 'polite');
answerText.textContent = 'Yes';


ballContainer.appendChild(answerText);
container.appendChild(ballContainer);


document.body.appendChild(container);


const answers = ['Yes', 'No', 'Maybe', 'Ask later', 'Definitely', 'Never'];


function getAnswer() {
    if (questionInput.value.trim() === '') {
        alert('Будь ласка, введіть запитання!');
        questionInput.focus();
        return;
    }

    const randomIndex = Math.floor(Math.random() * answers.length);
    answerText.textContent = answers[randomIndex];
}


ballContainer.addEventListener('click', getAnswer);

ballContainer.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        getAnswer();
    }
});
questionInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') getAnswer();
});
