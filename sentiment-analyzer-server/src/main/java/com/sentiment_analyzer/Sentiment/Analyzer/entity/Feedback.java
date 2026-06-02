package com.sentiment_analyzer.Sentiment.Analyzer.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Table(name = "feedbacks")
@JsonIgnoreProperties(ignoreUnknown = false)
public class Feedback implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID feedbackId;
    private String feedbackText;
    private String sentiment;
    private Double sentimentScore;
    private Double positiveScore;
    private Double negativeScore;
    private Double neutralScore;
    private String timestamp;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "userId")
    @JsonBackReference
    private User user;

}


