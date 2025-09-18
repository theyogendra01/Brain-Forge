# Brain Forge - Interactive Quiz Application

A modern, responsive quiz application built with React that features dynamic question loading, AI-powered explanations, and a beautiful user interface with light/dark mode support.

## Features

- 🎯 **Dynamic Quiz Questions**: Fetches questions from Open Trivia Database API
- 🌙 **Dark/Light Mode**: Toggle between professional themes
- ⏱️ **Timer System**: 30-second countdown for each question
- 🤖 **AI Explanations**: Get detailed explanations using Gemini API
- 📱 **Responsive Design**: Works seamlessly on all devices
- 🎨 **Beautiful UI**: Modern design with smooth animations
- 📊 **Results Tracking**: Detailed performance analysis and sharing
- 🔄 **Fallback System**: Built-in questions when API is unavailable

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Tailwind CSS with custom CSS
- **API**: Open Trivia Database + Gemini AI
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Gemini API key (optional, for AI explanations)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd brain-forge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

1. **Select Category**: Choose from various quiz categories or select "Any Category"
2. **Start Quiz**: Click "Start Quiz" to begin
3. **Answer Questions**: You have 30 seconds per question
4. **Get Explanations**: Click "Explain Answer" for AI-powered insights
5. **View Results**: See your score and personalized feedback
6. **Share Results**: Copy your results to clipboard

## Deployment to GitHub Pages

1. **Create a GitHub repository**
   - Create a new repository on GitHub
   - Initialize it with a README if you haven't already created one

2. **Update package.json**
   - Change the homepage field in package.json:
     ```json
     "homepage": "https://YOUR_GITHUB_USERNAME.github.io/REPOSITORY_NAME",
     ```
   - Replace YOUR_GITHUB_USERNAME with your actual GitHub username
   - Replace REPOSITORY_NAME with your repository name

3. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/REPOSITORY_NAME.git
   git push -u origin main
   ```

4. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

5. **Access your deployed app**
   - Your app will be available at: https://YOUR_GITHUB_USERNAME.github.io/REPOSITORY_NAME

## Project Structure

```
src/
├── components/          # React components
│   ├── HomeScreen.js   # Landing page with category selection
│   ├── Quiz.js         # Main quiz interface
│   └── ResultsScreen.js # Results and feedback display
├── data/               # Static data and configurations
│   ├── categories.js   # Quiz categories and fallback questions
│   └── backgrounds.js  # Background images for quiz
├── utils/              # Utility functions
│   ├── api.js         # API calls and external services
│   └── helpers.js     # Helper functions
├── App.js             # Main application component
├── index.js           # Application entry point
└── index.css          # Global styles and themes
```

## API Configuration

### Open Trivia Database
- **Endpoint**: `https://opentdb.com/api.php`
- **Usage**: Automatically fetches questions based on selected category
- **Fallback**: Built-in questions when API is unavailable

### Gemini AI (Optional)
- **Purpose**: Provides intelligent explanations for quiz answers
- **Setup**: Add your API key to `.env` file
- **Fallback**: Graceful degradation when API is unavailable

## Customization

### Adding New Categories
Edit `src/data/categories.js` to add new quiz categories:
```javascript
{ id: 999, name: "Your Category" }
```

### Modifying Fallback Questions
Update the `fallbackQuestions` array in `src/data/categories.js`

### Changing Background Images
Modify the `BACKGROUND_IMAGES` array in `src/data/backgrounds.js`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue on GitHub or contact the development team.

---

**Note**: The Gemini API integration is optional. The application will work without it, but AI explanations will not be available.
