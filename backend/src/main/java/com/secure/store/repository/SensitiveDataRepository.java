package com.secure.store.repository;

import com.secure.store.entity.SensitiveData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SensitiveDataRepository extends JpaRepository<SensitiveData, Long> {
    
    List<SensitiveData> findByCategory(String category);
    
    List<SensitiveData> findByCreatedBy(String createdBy);
    
    @Query("SELECT DISTINCT s.category FROM SensitiveData s WHERE s.category IS NOT NULL")
    List<String> findDistinctCategories();
    
    @Query("SELECT s FROM SensitiveData s WHERE s.title LIKE %:keyword% OR s.description LIKE %:keyword%")
    List<SensitiveData> findByTitleOrDescriptionContaining(@Param("keyword") String keyword);
    
    List<SensitiveData> findByOrderByCreatedAtDesc();
    
    Long countByCategory(String category);
}