package com.sentiment_analyzer.Sentiment.Analyzer.exceptions;

public class PaymentProcessingException extends RuntimeException{
    public PaymentProcessingException(String message) {
        super(message);
    }
}
