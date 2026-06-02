package com.sentiment_analyzer.Sentiment.Analyzer.exceptions;

public class BadRequestException extends RuntimeException{

    public BadRequestException(String message) {
        super(message);
    }
}
