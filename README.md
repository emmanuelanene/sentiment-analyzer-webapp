# Global Feedback Analyzer

Global Feedback Analyzer is a full-stack sentiment analysis web application that allows users to input feedback and receive AI-driven sentiment insights. The platform provides detailed analysis, including positivity, negativity, and neutrality of reviews, and presents results in visually appealing charts. Admins can track, manage, and analyze all user feedback efficiently.

## Features

### Multi-Sentiment Analysis
Detects positive, negative, neutral, and mixed sentiments, including combinations such as:
- Positive + Negative
- Positive + Neutral
- Negative + Neutral

### Frontend
Developed with React and modern libraries to create an intuitive and responsive user interface.

### AI Integration
Uses a FastAPI backend with Hugging Face AI models for sentiment analysis.

### Backend Services
Built with Java Spring Boot for secure and scalable backend operations.

### Database
MySQL stores all feedback and sentiment data.

### Authentication
OAuth 2 integration for Google account login.

### Data Visualization
- Pie charts displaying sentiment breakdown per review
- Dashboard for historical review analysis
- Full-period analytics graphs for comprehensive insights

### Review Management
Admins can delete reviews and monitor overall feedback trends.

### Containerization
FastAPI backend runs inside a Docker container for easier deployment and consistency.


## Tech Stack

| Layer | Technology |
|------|------|
| Frontend | React, Chart Libraries, CSS/HTML |
| Backend | Java Spring Boot |
| AI/ML | FastAPI, Hugging Face Pretrained Models |
| Database | MySQL |
| Authentication | OAuth 2 (Google Login) |
| DevOps | Docker |


## How It Works

1. User logs in with a Google account.
2. User submits feedback or a review on the dashboard.
3. User clicks **Analyze**, and the AI model predicts sentiment.
4. Sentiment results are displayed in a pie chart.
5. Feedback and analysis are saved in the database for future reference.
6. Admins can access historical data, delete reviews, and view comprehensive analytics.

## Setup & Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/global-feedback-analyzer.git
cd global-feedback-analyzer
```

### 2. Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

### 3. Backend Setup (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
```

### 4. AI/ML FastAPI Setup with Docker

```bash
cd ai

docker build -t feedback-analyzer .

docker run -p 8000:8000 feedback-analyzer
```

### 5. Database Configuration

- Configure MySQL with the correct credentials in `application.properties` (Spring Boot).
- Create the required database schema for storing reviews and analysis.


## Authentication

- Google OAuth 2 provides secure login functionality for users.
- Admin panel access is restricted to authorized users.

## Data Visualization

- **Pie Charts:** Display sentiment breakdown for each review.
- **Analytics Dashboard:** Visualize sentiment trends over time to monitor changes and patterns.
- **Admin Management:** Delete or manage reviews directly from the dashboard.


## Project Structure

```text
global-feedback-analyzer/
├── frontend/      # React application
├── backend/       # Spring Boot backend
├── ai/            # FastAPI sentiment analyzer
├── database/      # MySQL schema and configuration
└── README.md
```

## Contributions

Contributions are welcome. Feel free to submit pull requests for bug fixes, feature enhancements, or general improvements.

## License

MIT License © [Your Name]