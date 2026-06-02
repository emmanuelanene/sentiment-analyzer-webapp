package com.sentiment_analyzer.Sentiment.Analyzer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.sentiment_analyzer.Sentiment.Analyzer.repository")
@EntityScan(basePackages = "com.sentiment_analyzer.Sentiment.Analyzer.entity")
public class SentimentAnalyzerApplication {
	public static void main(String[] args) {
		SpringApplication.run(SentimentAnalyzerApplication.class, args);
	}
}