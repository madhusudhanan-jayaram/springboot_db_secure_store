package com.secure.store.controller;

import com.secure.store.dto.SensitiveDataRequest;
import com.secure.store.dto.SensitiveDataResponse;
import com.secure.store.service.SensitiveDataService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/sensitive-data")
@CrossOrigin(origins = "http://localhost:4200")
public class SensitiveDataController {

    @Autowired
    private SensitiveDataService sensitiveDataService;

    @GetMapping
    public ResponseEntity<List<SensitiveDataResponse>> getAllSensitiveData() {
        List<SensitiveDataResponse> dataList = sensitiveDataService.getAllSensitiveData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SensitiveDataResponse> getSensitiveDataById(@PathVariable Long id) {
        Optional<SensitiveDataResponse> data = sensitiveDataService.getSensitiveDataById(id);
        return data.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<SensitiveDataResponse> createSensitiveData(
            @Valid @RequestBody SensitiveDataRequest request) {
        SensitiveDataResponse createdData = sensitiveDataService.createSensitiveData(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdData);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SensitiveDataResponse> updateSensitiveData(
            @PathVariable Long id,
            @Valid @RequestBody SensitiveDataRequest request) {
        Optional<SensitiveDataResponse> updatedData = sensitiveDataService.updateSensitiveData(id, request);
        return updatedData.map(ResponseEntity::ok)
                         .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSensitiveData(@PathVariable Long id) {
        boolean deleted = sensitiveDataService.deleteSensitiveData(id);
        return deleted ? ResponseEntity.noContent().build()
                      : ResponseEntity.notFound().build();
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<SensitiveDataResponse>> getSensitiveDataByCategory(
            @PathVariable String category) {
        List<SensitiveDataResponse> dataList = sensitiveDataService.getSensitiveDataByCategory(category);
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/search")
    public ResponseEntity<List<SensitiveDataResponse>> searchSensitiveData(
            @RequestParam String keyword) {
        List<SensitiveDataResponse> dataList = sensitiveDataService.searchSensitiveData(keyword);
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategories() {
        List<String> categories = sensitiveDataService.getAllCategories();
        return ResponseEntity.ok(categories);
    }

    @GetMapping("/category/{category}/count")
    public ResponseEntity<Long> getCountByCategory(@PathVariable String category) {
        Long count = sensitiveDataService.getCountByCategory(category);
        return ResponseEntity.ok(count);
    }
}