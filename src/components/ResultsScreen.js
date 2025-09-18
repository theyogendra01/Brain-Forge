import React, { useState } from 'react';

const ResultsScreen = ({ score, questions, quizTimeTaken, quizSummary, restartQuiz, onGoHome, isNightMode, shareScore, getQuizSummary, isSummarizing }) => {
    const [showCopyConfirmation, setShowCopyConfirmation] = useState(false);

    // Calculate percentage score
    const percentage = Math.round((score / questions.length) * 100);

    // Format quiz time (seconds) to minutes and seconds
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}m ${remainingSeconds}s`;
    };

    // Handle share button click
    const handleShare = () => {
        shareScore();
        setShowCopyConfirmation(true);
        setTimeout(() => setShowCopyConfirmation(false), 3000);
    };

    return (
        <div className="results-container">
            <div className={`results-card ${isNightMode ? 'dark-mode-card' : 'light-mode-card'}`}>
                {/* Results Header */}
                <h2 className={`results-title ${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-primary'}`}>
                    Quiz Results
                </h2>

                {/* Score Display */}
                <div className="score-container">
                    <div className={`score-circle ${isNightMode ? 'dark-mode-score-circle' : 'light-mode-score-circle'}`}>
                        <span className={`percentage-text ${isNightMode ? 'dark-mode-text-accent' : 'light-mode-text-accent'}`}>
                            {percentage}%
                        </span>
                    </div>
                    <p className={`score-text ${isNightMode ? 'dark-mode-text-secondary' : 'light-mode-text-secondary'}`}>
                        You scored {score} out of {questions.length}
                    </p>
                    <p className={`time-text ${isNightMode ? 'dark-mode-text-secondary' : 'light-mode-text-secondary'}`}>
                        Time taken: {formatTime(quizTimeTaken)}
                    </p>
                </div>

                {/* AI-Generated Summary */}
                {quizSummary && (
                    <div className={`summary-box ${isNightMode ? 'dark-mode-summary-box' : 'light-mode-summary-box'}`}>
                        <h3 className={`summary-title ${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-primary'}`}>
                            Your Performance Summary:
                        </h3>
                        <p className={`summary-content ${isNightMode ? 'dark-mode-text-secondary' : 'light-mode-text-secondary'}`}>
                            {quizSummary}
                        </p>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="action-buttons">
                    <button
                        onClick={handleShare}
                        className={`share-button ${isNightMode ? 'dark-mode-button-secondary' : 'light-mode-button-secondary'}`}
                        aria-label="Share Results"
                    >
                        <i className="fas fa-share-alt icon-margin"></i> Share Results
                    </button>
                    <button
                        onClick={restartQuiz}
                        className={`play-again-button ${isNightMode ? 'dark-mode-button-primary' : 'light-mode-button-primary'}`}
                        aria-label="Play Again"
                    >
                        <i className="fas fa-redo icon-margin"></i> Play Again
                    </button>
                </div>

                {/* Home Button */}
                <button
                    onClick={onGoHome}
                    className={`home-return-button ${isNightMode ? 'dark-mode-home-button-alt' : 'light-mode-home-button-alt'}`}
                    aria-label="Go to Home Screen"
                >
                    <i className="fas fa-home icon-margin"></i> Return to Home
                </button>
            </div>

            {/* Copy Confirmation Message */}
            {showCopyConfirmation && (
                <div className="copy-confirmation-message">
                    <i className="fas fa-check-circle mr-2"></i> Results copied to clipboard!
                </div>
            )}
        </div>
    );
};

export default ResultsScreen;