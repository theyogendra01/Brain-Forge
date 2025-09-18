import React, { useState, useEffect, useRef, useCallback } from 'react';
import { callGeminiApi } from '../utils/api';

const QUESTION_TIMER_SECONDS = 30; // Timer for each question

const Quiz = ({ questions, onQuizEnd, isNightMode, onGoHome }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [questionTimeRemaining, setQuestionTimeRemaining] = useState(30);
    const [explanation, setExplanation] = useState(null);
    const [isExplaining, setIsExplaining] = useState(false);
    const [hasAnswered, setHasAnswered] = useState(false);

    const questionTimerRef = useRef(null);
    const quizStartTimeRef = useRef(Date.now());
    const answerProcessedRef = useRef(false);

    const handleTimeUp = useCallback(() => {
        if (!hasAnswered) {
            setSelectedAnswer('timed_out');
            setHasAnswered(true);
            answerProcessedRef.current = true;
        }
    }, [hasAnswered]);

    // Reset timer and state for each new question
    useEffect(() => {
        setQuestionTimeRemaining(QUESTION_TIMER_SECONDS);
        setSelectedAnswer(null);
        setExplanation(null);
        setHasAnswered(false);
        answerProcessedRef.current = false;

        // Start timer for this question
        questionTimerRef.current = setInterval(() => {
            setQuestionTimeRemaining(prevTime => {
                if (prevTime <= 1) {
                    // Time's up for this question
                    if (questionTimerRef.current) {
                        clearInterval(questionTimerRef.current);
                    }

                    if (!hasAnswered) {
                        handleTimeUp();
                    }
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => {
            if (questionTimerRef.current) {
                clearInterval(questionTimerRef.current);
            }
        };
    }, [currentQuestionIndex, hasAnswered, handleTimeUp]);

    // Check if quiz is complete
    useEffect(() => {
        if (currentQuestionIndex >= questions.length) {
            const totalTimeTaken = Math.floor((Date.now() - quizStartTimeRef.current) / 1000);
            onQuizEnd(score, totalTimeTaken);
            return;
        }
    }, [currentQuestionIndex, questions.length, score, onQuizEnd]);

    const handleAnswerClick = (answer) => {
        // Prevent multiple clicks on the same question
        if (hasAnswered || answerProcessedRef.current) {
            return;
        }

        // Stop the timer immediately upon answer selection
        if (questionTimerRef.current) {
            clearInterval(questionTimerRef.current);
        }

        setSelectedAnswer(answer);
        setHasAnswered(true);
        answerProcessedRef.current = true;

        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = answer === currentQuestion.correctAnswer;

        if (isCorrect) {
            setScore(prevScore => prevScore + 1);
        }
    };

    // Function to get explanation from Gemini API
    const getExplanation = async () => {
        if (isExplaining) return;

        setIsExplaining(true);
        setExplanation(null);

        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

        let prompt = `Explain why "${currentQuestion.correctAnswer}" is the correct answer to the question "${currentQuestion.question}".`;
        if (!isCorrect && selectedAnswer !== null && selectedAnswer !== 'timed_out') {
            prompt += ` Also, briefly explain why "${selectedAnswer}" was incorrect.`;
        }
        prompt += ` Keep the explanation concise and informative.`;

        try {
            const text = await callGeminiApi(prompt);
            setExplanation(text);
        } catch (e) {
            console.error("Error fetching explanation from Gemini:", e);
            setExplanation("Failed to load explanation. Please try again later.");
        } finally {
            setIsExplaining(false);
        }
    };

    // Function to move to the next question
    const moveToNextQuestion = () => {
        setExplanation(null);
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    };

    // Render loading state if questions are not yet available
    if (questions.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className={`text-xl ${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-secondary'}`}>Loading quiz...</p>
            </div>
        );
    }

    // Get the current question
    const currentQuestion = questions[currentQuestionIndex];

    // Safety check
    if (!currentQuestion) {
        return null;
    }

    // Calculate progress bar width
    const progressBarWidth = (questionTimeRemaining / QUESTION_TIMER_SECONDS) * 100;




    return (
        <div className="quiz-container">
            {/* Home Button */}
            <button
                onClick={onGoHome}
                className={`home-button ${isNightMode ? 'dark-mode-home-button' : 'light-mode-home-button'}`}
                aria-label="Go to Home Screen"
            >
                <i className="fas fa-home"></i>
            </button>

            <div className={`quiz-card ${isNightMode ? 'dark-mode-card' : 'light-mode-card'}`}>
                {/* Quiz Header */}
                <div className="quiz-header">
                    <div className="score-display">
                        <span className="score-label">Score</span>
                        <span className={`score-value ${isNightMode ? 'dark-mode-text-accent' : 'light-mode-text-accent'}`}>{score}</span>
                    </div>
                    <div className="question-info">
                        <span className="question-label">Question</span>
                        <span className={`question-number ${isNightMode ? 'dark-mode-text-accent' : 'light-mode-text-accent'}`}>
                            {currentQuestionIndex + 1} / {questions.length}
                        </span>
                    </div>
                </div>

                {/* Timer Progress Bar */}
                <div className="timer-section">
                    <div className={`progress-bar-container ${isNightMode ? 'dark-mode-progress-track' : 'light-mode-progress-track'}`}>
                        <div
                            className={`progress-bar-fill ${isNightMode ? 'dark-mode-progress-fill' : 'light-mode-progress-fill'}`}
                            style={{ width: `${progressBarWidth}%` }}
                        ></div>
                    </div>
                    <p className={`timer-text ${isNightMode ? 'dark-mode-text-accent' : 'light-mode-text-accent'}`}>
                        {questionTimeRemaining}s
                    </p>
                </div>

                {/* Question Display */}
                <div className="question-section">
                    <h3 className={`question-text ${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-primary'}`}>
                        {currentQuestion.question}
                    </h3>
                </div>

                {/* Options Buttons */}
                <div className="options-grid">
                    {currentQuestion.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswerClick(option)}
                            disabled={hasAnswered}
                            className={`
                                option-button
                                ${isNightMode ? 'dark-mode-option-button' : 'light-mode-option-button'}
                                ${hasAnswered
                                    ? (option === currentQuestion.correctAnswer
                                        ? 'correct-answer'
                                        : (option === selectedAnswer && selectedAnswer !== 'timed_out'
                                            ? 'incorrect-answer'
                                            : 'disabled-option'
                                        )
                                    )
                                    : 'active-option'
                                }
                            `}
                            aria-pressed={selectedAnswer === option}
                            aria-label={`Option ${index + 1}: ${option}`}
                        >
                            <span className="option-text">{option}</span>
                        </button>
                    ))}
                </div>

                {/* Action Buttons */}
                {hasAnswered && (
                    <div className="action-buttons">
                        <button
                            onClick={getExplanation}
                            disabled={isExplaining}
                            className={`explain-button ${isNightMode ? 'dark-mode-button-secondary' : 'light-mode-button-secondary'}`}
                            aria-label="Get Explanation"
                        >
                            {isExplaining ? (
                                <span className="loading-spinner">
                                    <i className="fas fa-spinner fa-spin"></i>
                                    Loading...
                                </span>
                            ) : (
                                <>
                                    <i className="fas fa-lightbulb"></i>
                                    Explain Answer
                                </>
                            )}
                        </button>
                        <button
                            onClick={moveToNextQuestion}
                            className={`next-button ${isNightMode ? 'dark-mode-button-primary' : 'light-mode-button-primary'}`}
                            aria-label={currentQuestionIndex === questions.length - 1 ? "See Results" : "Next Question"}
                        >
                            {currentQuestionIndex === questions.length - 1 ? (
                                <>
                                    <i className="fas fa-trophy"></i>
                                    See Results
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-arrow-right"></i>
                                    Next Question
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* Explanation Display */}
                {explanation && (
                    <div className={`explanation-box ${isNightMode ? 'dark-mode-explanation-box' : 'light-mode-explanation-box'}`}>
                        <div className="explanation-header">
                            <i className="fas fa-info-circle"></i>
                            <h4>Explanation</h4>
                        </div>
                        <p className="explanation-text">{explanation}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Quiz;