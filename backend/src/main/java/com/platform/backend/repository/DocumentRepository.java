package com.platform.backend.repository;

import com.platform.backend.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByProjectIdOrderByUploadedAtDesc(Long projectId);
}
