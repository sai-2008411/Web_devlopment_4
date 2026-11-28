

const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who was the first President of the United States?",
        answer: "george washington"
    },
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "javascript"
    }
];

function runQuiz() {
    let score = 0; 

    
    for (let i = 0; i < quizQuestions.length; i++) {
    
        const userAnswer = prompt(quizQuestions[i].question);

        
        const normalizedAnswer = userAnswer.toLowerCase().trim();

        
        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}


runQuiz();
