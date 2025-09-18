// Quiz categories from the Open Trivia Database
export const QUIZ_CATEGORIES = [
    { id: 9, name: "General Knowledge" },
    { id: 10, name: "Entertainment: Books" },
    { id: 11, name: "Entertainment: Film" },
    { id: 12, name: "Entertainment: Music" },
    { id: 13, name: "Entertainment: Musicals & Theatres" },
    { id: 14, name: "Entertainment: Television" },
    { id: 15, name: "Entertainment: Video Games" },
    { id: 16, name: "Entertainment: Board Games" },
    { id: 17, name: "Science & Nature" },
    { id: 18, name: "Science: Computers" },
    { id: 19, name: "Science: Mathematics" },
    { id: 20, name: "Mythology" },
    { id: 21, name: "Sports" },
    { id: 22, name: "Geography" },
    { id: 23, name: "History" },
    { id: 24, name: "Politics" },
    { id: 25, name: "Art" },
    { id: 26, name: "Celebrities" },
    { id: 27, name: "Animals" },
    { id: 28, name: "Vehicles" },
    { id: 29, name: "Entertainment: Comics" },
    { id: 30, name: "Science: Gadgets" },
    { id: 31, name: "Entertainment: Japanese Anime & Manga" },
    { id: 32, name: "Entertainment: Cartoon & Animations" }
];

// Fallback questions in case the API fails
export const fallbackQuestions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        correctAnswer: "Paris",
        category: "Geography",
        difficulty: "easy"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Mars", "Venus", "Jupiter", "Saturn"],
        correctAnswer: "Mars",
        category: "Science & Nature",
        difficulty: "easy"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
        correctAnswer: "William Shakespeare",
        category: "Entertainment: Books",
        difficulty: "easy"
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Fe", "Cu"],
        correctAnswer: "Au",
        category: "Science & Nature",
        difficulty: "medium"
    },
    {
        question: "Which country is home to the kangaroo?",
        options: ["Australia", "New Zealand", "South Africa", "Brazil"],
        correctAnswer: "Australia",
        category: "Animals",
        difficulty: "easy"
    },
    {
        question: "In which year did World War II end?",
        options: ["1945", "1939", "1918", "1941"],
        correctAnswer: "1945",
        category: "History",
        difficulty: "medium"
    },
    {
        question: "What is the largest organ in the human body?",
        options: ["Skin", "Liver", "Heart", "Brain"],
        correctAnswer: "Skin",
        category: "Science & Nature",
        difficulty: "medium"
    },
    {
        question: "Which famous scientist developed the theory of relativity?",
        options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Stephen Hawking"],
        correctAnswer: "Albert Einstein",
        category: "Science & Nature",
        difficulty: "medium"
    },
    {
        question: "What is the tallest mountain in the world?",
        options: ["Mount Everest", "K2", "Kangchenjunga", "Makalu"],
        correctAnswer: "Mount Everest",
        category: "Geography",
        difficulty: "easy"
    },
    {
        question: "Which programming language was developed by James Gosling at Sun Microsystems?",
        options: ["Java", "Python", "C++", "JavaScript"],
        correctAnswer: "Java",
        category: "Science: Computers",
        difficulty: "medium"
    }
];