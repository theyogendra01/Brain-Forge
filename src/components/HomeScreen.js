import React from 'react';
import { QUIZ_CATEGORIES } from '../data/categories';

const HomeScreen = ({ startQuiz, isNightMode, selectedCategoryId, setSelectedCategoryId, isLoading, error }) => {
    // Use the selectedCategoryId prop instead of local state

    return (
        <div className="home-container">
            <div className={`quiz-card ${isNightMode ? 'dark-mode-card' : 'light-mode-card'}`}>


                {/* Quiz Title */}
                <h1 className={`quiz-title ${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-primary'}`}>
                    <span className="bounce-letter delay-0">Q</span>
                    <span className="bounce-letter delay-1">u</span>
                    <span className="bounce-letter delay-2">i</span>
                    <span className="bounce-letter delay-3">z</span>
                    <span className="bounce-letter delay-4">M</span>
                    <span className="bounce-letter delay-5">a</span>
                    <span className="bounce-letter delay-6">s</span>
                    <span className="bounce-letter delay-7">t</span>
                    <span className="bounce-letter delay-8">e</span>
                    <span className="bounce-letter delay-9">r</span>
                </h1>

                {/* Category Selection */}
                <div className="category-selector">
                    <label htmlFor="category" className={`category-label ${isNightMode ? 'dark-mode-text-secondary' : 'light-mode-text-secondary'}`}>
                        Select Category:
                    </label>
                    <select
                        id="category"
                        value={selectedCategoryId}
                        onChange={(e) => setSelectedCategoryId(e.target.value)}
                        className={`category-select ${isNightMode ? 'dark-mode-input' : 'light-mode-input'}`}
                        aria-label="Quiz Category"
                        disabled={isLoading}
                    >
                        <option value="any">Any Category</option>
                        {QUIZ_CATEGORIES.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Start Quiz Button */}
                <button
                    onClick={() => startQuiz()}
                    className={`start-button ${isNightMode ? 'dark-mode-button-primary' : 'light-mode-button-primary'}`}
                    aria-label="Start Quiz"
                    disabled={isLoading}
                >
                    {isLoading ? 'Loading...' : 'Start Quiz'}
                </button>

                {/* Error message */}
                {error && <div className="error-message">{error}</div>}

                {/* Instructions */}
                <div className={`features-box ${isNightMode ? 'dark-mode-instruction-box' : 'light-mode-instruction-box'}`}>
                    <h2 className={`features-title ${isNightMode ? 'dark-mode-text-primary' : 'light-mode-text-primary'}`}>How to Play:</h2>
                    <ul className={`features-list ${isNightMode ? 'dark-mode-text-secondary' : 'light-mode-text-secondary'}`}>
                        <li>Select a category or choose "Any Category" for a mix of questions</li>
                        <li>You'll have 30 seconds to answer each question</li>
                        <li>Get explanations for answers using AI</li>
                        <li>See your final score and personalized feedback at the end</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default HomeScreen;