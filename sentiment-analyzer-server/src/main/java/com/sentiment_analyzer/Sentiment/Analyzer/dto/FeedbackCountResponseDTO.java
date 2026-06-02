package com.sentiment_analyzer.Sentiment.Analyzer.dto;

public record FeedbackCountResponseDTO(
        Integer count,
        Integer positiveCount,
        Integer negativeCount,
        Integer neutralCount,
        Integer feedbackCountInCurrentMonth,

        double countPercentage
) {
}
