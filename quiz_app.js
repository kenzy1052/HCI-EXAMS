// Quiz Application JavaScript

class QuizApp {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.userAnswers = [];
        this.isAnswered = false;
        
        this.initializeElements();
        this.bindEvents();
        this.loadQuestions();
    }
    
    initializeElements() {
        // Screens
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        
        // Buttons
        this.startQuizBtn = document.getElementById('start-quiz');
        this.submitAnswerBtn = document.getElementById('submit-answer');
        this.nextQuestionBtn = document.getElementById('next-question');
        this.restartQuizBtn = document.getElementById('restart-quiz');
        
        // Question elements
        this.questionCard = document.getElementById('question-card');
        this.questionType = document.getElementById('question-type');
        this.questionId = document.getElementById('question-id');
        this.questionText = document.getElementById('question-text');
        
        // Answer elements
        this.multipleChoiceOptions = document.getElementById('multiple-choice-options');
        this.fillBlankInput = document.getElementById('fill-blank-input');
        this.fillBlankAnswer = document.getElementById('fill-blank-answer');
        this.trueFalseOptions = document.getElementById('true-false-options');
        this.matchingOptions = document.getElementById('matching-options');
        this.matchingSelect = document.getElementById('matching-select');
        
        // Progress elements
        this.progressBar = document.getElementById('progress-bar');
        this.currentQuestionSpan = document.getElementById('current-question');
        this.totalQuestionsSpan = document.getElementById('total-questions');
        this.correctCountSpan = document.getElementById('correct-count');
        this.incorrectCountSpan = document.getElementById('incorrect-count');
        
        // Feedback elements
        this.feedbackCard = document.getElementById('feedback-card');
        this.feedbackContent = document.getElementById('feedback-content');
        
        // Results elements
        this.resultsIcon = document.getElementById('results-icon');
        this.finalScore = document.getElementById('final-score');
        this.finalCorrect = document.getElementById('final-correct');
        this.finalIncorrect = document.getElementById('final-incorrect');
        this.performanceMessage = document.getElementById('performance-message');
    }
    
    bindEvents() {
        this.startQuizBtn.addEventListener('click', () => this.startQuiz());
        this.submitAnswerBtn.addEventListener('click', () => this.submitAnswer());
        this.nextQuestionBtn.addEventListener('click', () => this.nextQuestion());
        this.restartQuizBtn.addEventListener('click', () => this.restartQuiz());
        
        // Enter key support for fill-in-the-blank
        this.fillBlankAnswer.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.isAnswered) {
                this.submitAnswer();
            }
        });
    }
    
    loadQuestions() {
        this.questions = createShuffledQuiz();
        this.totalQuestionsSpan.textContent = this.questions.length;
    }
    
    startQuiz() {
        this.welcomeScreen.classList.add('hidden');
        this.quizScreen.classList.remove('hidden');
        this.showQuestion();
    }
    
    showQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        this.isAnswered = false;
        
        // Update progress
        this.updateProgress();
        
        // Hide all answer types
        this.hideAllAnswerTypes();
        
        // Show feedback card as hidden
        this.feedbackCard.classList.add('hidden');
        
        // Update question info
        this.questionType.textContent = this.formatQuestionType(question.type);
        this.questionId.textContent = question.id;
        this.questionText.textContent = question.question;
        
        // Show appropriate answer type
        this.showAnswerType(question);
        
        // Reset submit button
        this.submitAnswerBtn.disabled = false;
        this.submitAnswerBtn.textContent = 'Submit Answer';
        this.submitAnswerBtn.className = 'bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200';
    }
    
    hideAllAnswerTypes() {
        this.multipleChoiceOptions.classList.add('hidden');
        this.fillBlankInput.classList.add('hidden');
        this.trueFalseOptions.classList.add('hidden');
        this.matchingOptions.classList.add('hidden');
    }
    
    showAnswerType(question) {
        switch (question.type) {
            case 'multiple-choice':
                this.showMultipleChoice(question);
                break;
            case 'fill-in-the-blank':
                this.showFillInTheBlank();
                break;
            case 'true-false':
                this.showTrueFalse();
                break;
            case 'matching':
                this.showMatching(question);
                break;
        }
    }
    
    showMultipleChoice(question) {
        this.multipleChoiceOptions.classList.remove('hidden');
        this.multipleChoiceOptions.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-button w-full text-left py-4 px-6 rounded-lg font-medium';
            button.innerHTML = `<span class="font-medium">${String.fromCharCode(65 + index)}.</span> ${option}`;
            button.dataset.value = option;
            
            button.addEventListener('click', () => {
                // Remove selected class from all options
                this.multipleChoiceOptions.querySelectorAll('.option-button').forEach(btn => {
                    btn.classList.remove('selected');
                });
                // Add selected class to clicked option
                button.classList.add('selected');
            });
            
            this.multipleChoiceOptions.appendChild(button);
        });
    }
    
    showFillInTheBlank() {
        this.fillBlankInput.classList.remove('hidden');
        this.fillBlankAnswer.value = '';
        this.fillBlankAnswer.focus();
    }
    
    showTrueFalse() {
        this.trueFalseOptions.classList.remove('hidden');
        
        // Reset button states
        this.trueFalseOptions.querySelectorAll('.option-button').forEach(btn => {
            btn.classList.remove('selected');
            btn.addEventListener('click', () => {
                // Remove selected class from all options
                this.trueFalseOptions.querySelectorAll('.option-button').forEach(b => {
                    b.classList.remove('selected');
                });
                // Add selected class to clicked option
                btn.classList.add('selected');
            });
        });
    }
    
    showMatching(question) {
        this.matchingOptions.classList.remove('hidden');
        this.matchingSelect.innerHTML = '<option value="">Choose an answer...</option>';
        
        question.options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option;
            optionElement.textContent = option;
            this.matchingSelect.appendChild(optionElement);
        });
    }
    
    submitAnswer() {
        if (this.isAnswered) return;
        
        const question = this.questions[this.currentQuestionIndex];
        const userAnswer = this.getUserAnswer(question);
        
        if (userAnswer === null || userAnswer === '') {
            this.showError('Please provide an answer before submitting.');
            return;
        }
        
        this.isAnswered = true;
        const isCorrect = this.checkAnswer(question, userAnswer);
        
        // Store user answer
        this.userAnswers.push({
            question: question,
            userAnswer: userAnswer,
            isCorrect: isCorrect
        });
        
        // Update score
        if (isCorrect) {
            this.correctAnswers++;
        } else {
            this.incorrectAnswers++;
        }
        
        // Update UI
        this.updateScore();
        this.showFeedback(question, userAnswer, isCorrect);
        this.highlightAnswers(question, userAnswer, isCorrect);
        
        // Disable submit button
        this.submitAnswerBtn.disabled = true;
        this.submitAnswerBtn.textContent = 'Answer Submitted';
        this.submitAnswerBtn.className = 'bg-gray-400 text-white px-6 py-3 rounded-lg font-medium cursor-not-allowed';
    }
    
    getUserAnswer(question) {
        switch (question.type) {
            case 'multiple-choice':
                const selectedOption = this.multipleChoiceOptions.querySelector('.option-button.selected');
                return selectedOption ? selectedOption.dataset.value : null;
            
            case 'fill-in-the-blank':
                return this.fillBlankAnswer.value.trim();
            
            case 'true-false':
                const selectedTF = this.trueFalseOptions.querySelector('.option-button.selected');
                return selectedTF ? selectedTF.dataset.value === 'true' : null;
            
            case 'matching':
                return this.matchingSelect.value;
            
            default:
                return null;
        }
    }
    
    checkAnswer(question, userAnswer) {
        switch (question.type) {
            case 'multiple-choice':
            case 'matching':
                return userAnswer === question.answer;
            
            case 'fill-in-the-blank':
                // Case-insensitive comparison with some flexibility
                const correctAnswer = question.answer.toLowerCase().trim();
                const userAnswerLower = userAnswer.toLowerCase().trim();
                
                // Exact match
                if (userAnswerLower === correctAnswer) return true;
                
                // Check if user answer contains the key terms
                const keyTerms = correctAnswer.split(/[,\s]+/).filter(term => term.length > 2);
                return keyTerms.some(term => userAnswerLower.includes(term));
            
            case 'true-false':
                return userAnswer === question.answer;
            
            default:
                return false;
        }
    }
    
    highlightAnswers(question, userAnswer, isCorrect) {
        switch (question.type) {
            case 'multiple-choice':
                this.multipleChoiceOptions.querySelectorAll('.option-button').forEach(btn => {
                    if (btn.dataset.value === question.answer) {
                        btn.classList.add('correct');
                    } else if (btn.classList.contains('selected') && !isCorrect) {
                        btn.classList.add('incorrect');
                    }
                });
                break;
            
            case 'true-false':
                this.trueFalseOptions.querySelectorAll('.option-button').forEach(btn => {
                    const btnValue = btn.dataset.value === 'true';
                    if (btnValue === question.answer) {
                        btn.classList.add('correct');
                    } else if (btn.classList.contains('selected') && !isCorrect) {
                        btn.classList.add('incorrect');
                    }
                });
                break;
        }
    }
    
    showFeedback(question, userAnswer, isCorrect) {
        const feedbackHTML = `
            <div class="flex items-start space-x-4">
                <div class="flex-shrink-0">
                    <div class="${isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'} w-12 h-12 rounded-full flex items-center justify-center">
                        <i class="fas ${isCorrect ? 'fa-check' : 'fa-times'} text-xl"></i>
                    </div>
                </div>
                <div class="flex-1">
                    <h4 class="text-lg font-semibold ${isCorrect ? 'text-green-800' : 'text-red-800'} mb-2">
                        ${isCorrect ? 'Correct!' : 'Incorrect'}
                    </h4>
                    <div class="space-y-2">
                        <p class="text-gray-700">
                            <span class="font-medium">Your answer:</span> 
                            <span class="${isCorrect ? 'text-green-600' : 'text-red-600'}">${this.formatAnswer(userAnswer)}</span>
                        </p>
                        <p class="text-gray-700">
                            <span class="font-medium">Correct answer:</span> 
                            <span class="text-green-600">${this.formatAnswer(question.answer)}</span>
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        this.feedbackContent.innerHTML = feedbackHTML;
        this.feedbackCard.classList.remove('hidden');
        
        // Scroll to feedback
        this.feedbackCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    formatAnswer(answer) {
        if (typeof answer === 'boolean') {
            return answer ? 'True' : 'False';
        }
        return answer;
    }
    
    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
        } else {
            this.showQuestion();
        }
    }
    
    showResults() {
        this.quizScreen.classList.add('hidden');
        this.resultsScreen.classList.remove('hidden');
        
        const percentage = Math.round((this.correctAnswers / this.questions.length) * 100);
        
        // Update results
        this.finalScore.textContent = `${percentage}%`;
        this.finalCorrect.textContent = this.correctAnswers;
        this.finalIncorrect.textContent = this.incorrectAnswers;
        
        // Set icon and message based on performance
        if (percentage >= 90) {
            this.resultsIcon.className = 'bg-green-100 text-green-600 w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center text-4xl';
            this.resultsIcon.innerHTML = '<i class="fas fa-trophy"></i>';
            this.performanceMessage.className = 'mb-8 p-6 rounded-xl bg-green-50 border border-green-200';
            this.performanceMessage.innerHTML = '<h3 class="font-bold text-green-800 mb-2">Excellent Performance!</h3><p class="text-green-700">Outstanding! You have demonstrated exceptional understanding of HCI concepts.</p>';
        } else if (percentage >= 80) {
            this.resultsIcon.className = 'bg-blue-100 text-blue-600 w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center text-4xl';
            this.resultsIcon.innerHTML = '<i class="fas fa-medal"></i>';
            this.performanceMessage.className = 'mb-8 p-6 rounded-xl bg-blue-50 border border-blue-200';
            this.performanceMessage.innerHTML = '<h3 class="font-bold text-blue-800 mb-2">Great Job!</h3><p class="text-blue-700">Very good performance! You have a solid understanding of HCI principles.</p>';
        } else if (percentage >= 70) {
            this.resultsIcon.className = 'bg-yellow-100 text-yellow-600 w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center text-4xl';
            this.resultsIcon.innerHTML = '<i class="fas fa-star"></i>';
            this.performanceMessage.className = 'mb-8 p-6 rounded-xl bg-yellow-50 border border-yellow-200';
            this.performanceMessage.innerHTML = '<h3 class="font-bold text-yellow-800 mb-2">Good Work!</h3><p class="text-yellow-700">Good performance! Consider reviewing some HCI concepts to improve further.</p>';
        } else {
            this.resultsIcon.className = 'bg-red-100 text-red-600 w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center text-4xl';
            this.resultsIcon.innerHTML = '<i class="fas fa-book"></i>';
            this.performanceMessage.className = 'mb-8 p-6 rounded-xl bg-red-50 border border-red-200';
            this.performanceMessage.innerHTML = '<h3 class="font-bold text-red-800 mb-2">Keep Learning!</h3><p class="text-red-700">There\'s room for improvement. Review the HCI materials and try again!</p>';
        }
    }
    
    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressBar.style.width = `${progress}%`;
        this.currentQuestionSpan.textContent = this.currentQuestionIndex + 1;
    }
    
    updateScore() {
        this.correctCountSpan.textContent = this.correctAnswers;
        this.incorrectCountSpan.textContent = this.incorrectAnswers;
    }
    
    formatQuestionType(type) {
        switch (type) {
            case 'multiple-choice':
                return 'Multiple Choice';
            case 'fill-in-the-blank':
                return 'Fill in the Blank';
            case 'true-false':
                return 'True/False';
            case 'matching':
                return 'Matching';
            default:
                return type;
        }
    }
    
    showError(message) {
        // Create temporary error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4';
        errorDiv.textContent = message;
        
        // Insert before submit button
        this.submitAnswerBtn.parentNode.insertBefore(errorDiv, this.submitAnswerBtn);
        
        // Remove after 3 seconds
        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }
    
    restartQuiz() {
        // Reset all variables
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.userAnswers = [];
        this.isAnswered = false;
        
        // Reload questions (shuffle again)
        this.loadQuestions();
        
        // Show welcome screen
        this.resultsScreen.classList.add('hidden');
        this.welcomeScreen.classList.remove('hidden');
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

