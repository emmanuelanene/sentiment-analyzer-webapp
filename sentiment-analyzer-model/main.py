from fastapi import FastAPI
from pydantic import BaseModel
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from datetime import datetime, timedelta
from dateutil import tz
from deep_translator import GoogleTranslator

# Initialize FastAPI app and sentiment analyzer
app = FastAPI()
analyzer = SentimentIntensityAnalyzer()

# Pydantic model for input
class FeedbackInput(BaseModel):
    feedback_text: str

# Get human-friendly timestamp
def get_friendly_timestamp(date_to_check: datetime):
    local_timezone = tz.tzlocal()

    now = datetime.now(tz=local_timezone)

    provided_date = date_to_check.astimezone(local_timezone)

    date_difference = (now.date() - provided_date.date()).days


    if date_difference == 0:
        return "Today"
    elif date_difference == 1:
        return "Yesterday"
    elif date_difference < 7:
        return f"{date_difference} day(s) ago"
    elif date_difference < 30:
        weeks = date_difference // 7
        return f"{weeks} week(s) ago"
    else:
        months = date_difference // 30
        return f"{months} month(s) ago"


@app.post("/analyze")
async def analyze_feedback(data: FeedbackInput):
    original_text = data.feedback_text

    translated = GoogleTranslator(source='auto', target='en').translate(original_text)


    scores = analyzer.polarity_scores(translated)
    compound = scores["compound"]


    if compound > 0.05:
        sentiment = "Positive"
    elif compound < -0.05:
        sentiment = "Negative"
    else:
        sentiment = "Neutral"

    timestamp = datetime.now(tz=tz.tzlocal())

    return {
        "original_text": original_text,
        "translated_text": translated,
        "sentiment": sentiment,
        "scores": scores,
        "timestamp": timestamp
    }


@app.get("/")
async def greet ():
    return {
        "message": "Hello World"
    }








