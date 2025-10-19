package com.secure.store.service;

import com.secure.store.dto.SensitiveDataRequest;
import com.secure.store.dto.SensitiveDataResponse;
import com.secure.store.entity.SensitiveData;
import com.secure.store.repository.SensitiveDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class SensitiveDataService {

    @Autowired
    private SensitiveDataRepository sensitiveDataRepository;

    @Transactional(readOnly = true)
    public List<SensitiveDataResponse> getAllSensitiveData() {
        List<SensitiveData> dataList = sensitiveDataRepository.findByOrderByCreatedAtDesc();
        return dataList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<SensitiveDataResponse> getSensitiveDataById(Long id) {
        return sensitiveDataRepository.findById(id)
                .map(this::convertToResponse);
    }

    public SensitiveDataResponse createSensitiveData(SensitiveDataRequest request) {
        SensitiveData entity = convertToEntity(request);
        entity.setCreatedAt(LocalDateTime.now());
        SensitiveData savedEntity = sensitiveDataRepository.save(entity);
        return convertToResponse(savedEntity);
    }

    public Optional<SensitiveDataResponse> updateSensitiveData(Long id, SensitiveDataRequest request) {
        return sensitiveDataRepository.findById(id)
                .map(existingEntity -> {
                    updateEntityFromRequest(existingEntity, request);
                    existingEntity.setUpdatedAt(LocalDateTime.now());
                    SensitiveData updatedEntity = sensitiveDataRepository.save(existingEntity);
                    return convertToResponse(updatedEntity);
                });
    }

    public boolean deleteSensitiveData(Long id) {
        if (sensitiveDataRepository.existsById(id)) {
            sensitiveDataRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Transactional(readOnly = true)
    public List<SensitiveDataResponse> getSensitiveDataByCategory(String category) {
        List<SensitiveData> dataList = sensitiveDataRepository.findByCategory(category);
        return dataList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<SensitiveDataResponse> searchSensitiveData(String keyword) {
        List<SensitiveData> dataList = sensitiveDataRepository.findByTitleOrDescriptionContaining(keyword);
        return dataList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<String> getAllCategories() {
        return sensitiveDataRepository.findDistinctCategories();
    }

    @Transactional(readOnly = true)
    public Long getCountByCategory(String category) {
        return sensitiveDataRepository.countByCategory(category);
    }

    // Helper methods for entity/DTO conversion
    private SensitiveDataResponse convertToResponse(SensitiveData entity) {
        SensitiveDataResponse response = new SensitiveDataResponse();
        response.setId(entity.getId());
        response.setTitle(entity.getTitle());
        response.setDescription(entity.getDescription());
        response.setSensitiveInfo(entity.getSensitiveInfo()); // This will be automatically decrypted
        response.setAdditionalNotes(entity.getAdditionalNotes()); // This will be automatically decrypted
        response.setCategory(entity.getCategory());
        response.setCreatedAt(entity.getCreatedAt());
        response.setUpdatedAt(entity.getUpdatedAt());
        response.setCreatedBy(entity.getCreatedBy());
        return response;
    }

    private SensitiveData convertToEntity(SensitiveDataRequest request) {
        SensitiveData entity = new SensitiveData();
        entity.setTitle(request.getTitle());
        entity.setDescription(request.getDescription());
        entity.setSensitiveInfo(request.getSensitiveInfo()); // This will be automatically encrypted
        entity.setAdditionalNotes(request.getAdditionalNotes()); // This will be automatically encrypted
        entity.setCategory(request.getCategory());
        entity.setCreatedBy(request.getCreatedBy());
        return entity;
    }

    private void updateEntityFromRequest(SensitiveData entity, SensitiveDataRequest request) {
        entity.setTitle(request.getTitle());
        entity.setDescription(request.getDescription());
        entity.setSensitiveInfo(request.getSensitiveInfo()); // This will be automatically encrypted
        entity.setAdditionalNotes(request.getAdditionalNotes()); // This will be automatically encrypted
        entity.setCategory(request.getCategory());
        // Note: We don't update createdBy, only the original creator should remain
    }
}