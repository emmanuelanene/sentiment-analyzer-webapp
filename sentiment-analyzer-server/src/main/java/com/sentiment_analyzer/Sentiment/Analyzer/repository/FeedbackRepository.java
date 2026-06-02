package com.sentiment_analyzer.Sentiment.Analyzer.repository;

import com.sentiment_analyzer.Sentiment.Analyzer.entity.Feedback;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;


@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, UUID>, PagingAndSortingRepository<Feedback, UUID> {

    @Query("SELECT f FROM Feedback f WHERE f.user.userId = :userId")
    List<Feedback> findFeedbacksByUserId(
            @Param("userId") UUID userId,
            Pageable pageable
    );

    @Query("SELECT f FROM Feedback f WHERE f.user.userId = :userId AND f.sentiment = :sentiment")
    List<Feedback> findFeedbacksByUserIdAndSentiment(
            @Param("userId") UUID userId,
            @Param("sentiment") String sentiment,
            Pageable pageable
    );


    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.user.userId = :userId")
    Integer countFeedbacksByUserId(@Param("userId") UUID userId);


    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.sentiment = 'Positive' AND f.user.userId = :userId")
    Integer countPositiveFeedbacksByUserId(@Param("userId") UUID userId);


    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.sentiment = 'Negative' AND f.user.userId = :userId")
    Integer countNegativeFeedbacksByUserId(@Param("userId") UUID userId);


    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.sentiment = 'Neutral' AND f.user.userId = :userId")
    Integer countNeutralFeedbacksByUserId(@Param("userId") UUID userId);


    @Query("""
                SELECT COUNT(f)
                FROM Feedback f
                WHERE FUNCTION('MONTH', f.createdAt) = FUNCTION('MONTH', CURRENT_DATE)
                  AND FUNCTION('YEAR', f.createdAt) = FUNCTION('YEAR', CURRENT_DATE)
                  AND f.user.userId = :userId
            """)
    Integer countFeedbacksByUserIdInCurrentMonth(@Param("userId") UUID userId);


    @Modifying
    @Transactional
    @Query("DELETE FROM Feedback f WHERE f.user.userId = :userId")
    int deleteFeedbacksByUserId(@Param("userId") UUID userId);


    @Query("""
                SELECT COUNT(f) FROM Feedback f
                WHERE FUNCTION('MONTH', f.createdAt) = :month
                  AND FUNCTION('YEAR', f.createdAt) = :year
                  AND f.user.userId = :userId
            """)
    int countFeedbacksByUserIdInMonth(
            @Param("userId") UUID userId,
            @Param("month") int month,
            @Param("year") int year
    );


    @Query("""
            SELECT COUNT(f) FROM Feedback f
            WHERE FUNCTION('MONTH', f.createdAt) = :month
              AND FUNCTION('YEAR', f.createdAt) = :year
              AND f.sentiment = :sentiment
              AND f.user.userId = :userId
            """)
    int countFeedbacksByUserIdInMonthAndSentiment(
            @Param("userId") UUID userId,
            @Param("month") int month,
            @Param("year") int year,
            @Param("sentiment") String sentiment
    );
}


