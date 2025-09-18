// Utility functions moved to helpers.js to avoid duplication

// Helper function for delay
const delayPromise = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Function to make a single API call attempt
const makeApiCallAttempt = async (prompt) => {
    // Replace this with your actual API key and endpoint
    const apiKey = 'AIzaSyAs7Jy9ozuht0jxO5ss5VDPVzgRiY2W2Gc'; // Your Gemini API key
    const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

    const response = await fetch(`${apiUrl}?key=${apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        { text: prompt }
                    ]
                }
            ],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 800,
            }
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error('Gemini API error:', errorData);
        throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Extract the generated text from the response
    if (data.candidates && data.candidates[0] && data.candidates[0].content &&
        data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
        return data.candidates[0].content.parts[0].text;
    } else {
        console.error('Unexpected API response structure:', data);
        throw new Error('Unexpected API response structure');
    }
};

// Function to call the Gemini API with retry logic
export const callGeminiApi = async (prompt, maxRetries = 3, initialDelay = 1000) => {
    let retries = 0;
    let currentDelay = initialDelay;

    while (retries < maxRetries) {
        try {
            return await makeApiCallAttempt(prompt);
        } catch (error) {
            console.error(`Attempt ${retries + 1} failed:`, error);
            retries++;

            if (retries >= maxRetries) {
                throw new Error(`Failed after ${maxRetries} attempts: ${error.message}`);
            }

            // Exponential backoff
            await delayPromise(currentDelay);
            currentDelay *= 2; // Double the delay for the next retry
        }
    }
};

// This function was removed as it's not used in the application