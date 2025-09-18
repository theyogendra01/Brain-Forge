import React, { useState, useEffect, useCallback } from 'react';
import Quiz from './components/Quiz';
import HomeScreen from './components/HomeScreen';
import ResultsScreen from './components/ResultsScreen';
import { QUIZ_CATEGORIES } from './data/categories';
import { fallbackQuestions } from './data/categories';
import { decodeHtmlEntities, shuffleArray } from './utils/helpers';
import { callGeminiApi } from './utils/api';

const App = () => {
    // State to manage the current screen: 'home', 'quiz', 'results'
    const [currentScreen, setCurrentScreen] = useState('home');
    // State to store the fetched quiz questions
    const [questions, setQuestions] = useState([]);
    // State to track the user's score
    const [score, setScore] = useState(0);
    // State to store the total time taken for the quiz
    const [quizTimeTaken, setQuizTimeTaken] = useState(0);
    // State for the selected category ID from the dropdown
    const [selectedCategoryId, setSelectedCategoryId] = useState(QUIZ_CATEGORIES[0].id);
    // State to manage loading status of questions
    const [isLoading, setIsLoading] = useState(false);
    // State to manage any error messages
    const [error, setError] = useState(null);
    // State for personalized quiz summary from Gemini API
    const [quizSummary, setQuizSummary] = useState(null);
    // State for loading status of quiz summary
    const [isSummarizing, setIsSummarizing] = useState(false);
    // State for copy confirmation message
    const [showCopyConfirmation, setShowCopyConfirmation] = useState(false);
    // State for night mode
    const [isNightMode, setIsNightMode] = useState(true); // Default to dark mode
    // State for showing exit confirmation modal
    const [showExitConfirm, setShowExitConfirm] = useState(false);

    // Effect to apply/remove dark-mode class on body
    useEffect(() => {
        if (isNightMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [isNightMode]);

    // Function to fetch questions from Open Trivia Database API
    const fetchQuestions = useCallback(async (categoryId) => {
        setIsLoading(true);
        setError(null);
        let apiUrl = `https://opentdb.com/api.php?amount=10&type=multiple`;

        // Handle specific themed categories by adjusting API call or filtering later
        if (categoryId === 'pop_culture') {
            apiUrl += `&category=12`; // Music (as a proxy for pop culture)
        } else if (categoryId === 'tech_trends') {
            apiUrl += `&category=18`; // Computer Science
        } else if (categoryId !== 0) { // If a specific category is selected (not 'Any Category')
            apiUrl += `&category=${categoryId}`;
        }

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();

            if (data.response_code === 0 && data.results.length > 0) {
                // Process fetched questions
                const processedQuestions = data.results.map(q => {
                    const incorrectAnswers = q.incorrect_answers.map(decodeHtmlEntities);
                    const correctAnswer = decodeHtmlEntities(q.correct_answer);
                    const allAnswers = shuffleArray([...incorrectAnswers, correctAnswer]);

                    return {
                        question: decodeHtmlEntities(q.question),
                        options: allAnswers,
                        correctAnswer: correctAnswer,
                        category: decodeHtmlEntities(q.category),
                        difficulty: decodeHtmlEntities(q.difficulty)
                    };
                });
                setQuestions(processedQuestions);
            } else {
                // API returned no results or an error code, use fallback
                console.warn("API did not return enough questions or had an error. Using fallback questions.");
                setQuestions(fallbackQuestions);
                setError("Could not fetch enough questions from the API. Using fallback questions.");
            }
        } catch (e) {
            console.error("Error fetching questions:", e);
            setError("Failed to fetch questions. Please check your internet connection. Using fallback questions.");
            setQuestions(fallbackQuestions); // Fallback on network error
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Function to start the quiz
    const startQuiz = async () => {
        await fetchQuestions(selectedCategoryId);
        setCurrentScreen('quiz');
        setScore(0);
        setQuizTimeTaken(0);
        setQuizSummary(null); // Clear previous summary
        setShowCopyConfirmation(false); // Hide copy confirmation
    };

    // Function called when the quiz ends (all questions answered or time out)
    const handleQuizEnd = (finalScore, timeTaken) => {
        setScore(finalScore);
        setQuizTimeTaken(timeTaken);
        setCurrentScreen('results');
    };

    // Function to restart the quiz (go back to home screen)
    const restartQuiz = () => {
        setCurrentScreen('home');
        setQuestions([]);
        setScore(0);
        setQuizTimeTaken(0);
        setSelectedCategoryId(QUIZ_CATEGORIES[0].id); // Reset category selection
        setQuizSummary(null); // Clear previous summary
        setShowCopyConfirmation(false); // Hide copy confirmation
    };

    // Function to handle home button click (show confirmation)
    const handleGoHomeConfirm = () => {
        setShowExitConfirm(true);
    };

    // Function to confirm exit
    const confirmExit = () => {
        setShowExitConfirm(false);
        restartQuiz(); // Go to home screen
    };

    // Function to cancel exit
    const cancelExit = () => {
        setShowExitConfirm(false);
    };

    // Function to get personalized quiz summary from Gemini API
    const getQuizSummary = async () => {
        setIsSummarizing(true);
        setQuizSummary(null);
        const percentage = questions.length > 0 ? ((score / questions.length) * 100).toFixed(1) : 0;

        const prompt = `The user completed a quiz on Brain Forge and scored ${score} out of ${questions.length} questions, which is ${percentage}%.
                        Provide a brief, encouraging, and personalized summary of their performance.
                        Suggest one area they might learn more about based on general quiz trivia (e.g., technology, pop culture, history, science, games).
                        Keep it concise, friendly, and under 100 words.`;

        try {
            const text = await callGeminiApi(prompt);
            setQuizSummary(text);
        } catch (e) {
            console.error("Error fetching quiz summary from Gemini:", e);
            setQuizSummary("Failed to generate personalized feedback. Please try again later.");
        } finally {
            setIsSummarizing(false);
        }
    };

    // Function to handle sharing the score
    const shareScore = () => {
        const percentage = questions.length > 0 ? ((score / questions.length) * 100).toFixed(1) : 0;
        const shareText = `I scored ${score} out of ${questions.length} (${percentage}%) on the Brain Forge app in ${quizTimeTaken} seconds! Can you beat my score? #BrainForge #FrontendDev`;

        // Use document.execCommand('copy') for better compatibility in iframes
        const textArea = document.createElement("textarea");
        textArea.value = shareText;
        textArea.style.position = "fixed"; // Avoid scrolling to bottom
        textArea.style.opacity = "0"; // Make it invisible
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            setShowCopyConfirmation(true);
            setTimeout(() => setShowCopyConfirmation(false), 3000); // Hide after 3 seconds
        } catch (err) {
            console.error('Failed to copy text using document.execCommand:', err);
            // No alert, just log the error as per instructions
        }
        document.body.removeChild(textArea);
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center">
            {/* Night Mode Toggle Button */}
            <button
                onClick={() => setIsNightMode(prev => !prev)}
                className={`fixed top-4 right-4 p-3 rounded-full shadow-lg text-xl transition-colors duration-300 focus:outline-none focus:ring-4
                    ${isNightMode ? 'bg-indigo-700 text-white hover:bg-indigo-800 focus:ring-indigo-300' : 'bg-purple-500 text-white hover:bg-purple-600 focus:ring-purple-300'}`}
                aria-label={isNightMode ? "Switch to Light Mode" : "Switch to Night Mode"}
            >
                <i className={`fas ${isNightMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>

            {currentScreen === 'home' &&
                <HomeScreen
                    isLoading={isLoading}
                    isNightMode={isNightMode}
                    selectedCategoryId={selectedCategoryId}
                    setSelectedCategoryId={setSelectedCategoryId}
                    startQuiz={startQuiz}
                    error={error}
                />
            }

            {currentScreen === 'quiz' && questions.length > 0 && (
                <Quiz
                    questions={questions}
                    onQuizEnd={handleQuizEnd}
                    isNightMode={isNightMode}
                    onGoHome={handleGoHomeConfirm}
                />
            )}

            {currentScreen === 'results' &&
                <ResultsScreen
                    score={score}
                    questions={questions}
                    quizTimeTaken={quizTimeTaken}
                    isNightMode={isNightMode}
                    shareScore={shareScore}
                    getQuizSummary={getQuizSummary}
                    isSummarizing={isSummarizing}
                    quizSummary={quizSummary}
                    restartQuiz={restartQuiz}
                />
            }

            {/* Copy Confirmation Message */}
            {showCopyConfirmation && (
                <div className="copy-confirmation">
                    Score copied to clipboard!
                </div>
            )}

            {/* Exit Confirmation Modal */}
            {showExitConfirm && (
                <div className="modal-overlay">
                    <div className={`modal-content ${isNightMode ? 'dark-mode-card' : 'light-mode-card'}`}>
                        <p className={`${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-primary'}`}>
                            Are you sure you want to exit the quiz? Your current progress will be lost.
                        </p>
                        <div className="modal-buttons">
                            <button onClick={confirmExit} className="confirm-yes">Yes, Exit</button>
                            <button onClick={cancelExit} className="confirm-cancel">Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;