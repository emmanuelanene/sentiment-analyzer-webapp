package com.sentiment_analyzer.Sentiment.Analyzer.exceptions;

public class NotFoundException extends RuntimeException{
    public NotFoundException(String message){
        super(message);
    }
}
