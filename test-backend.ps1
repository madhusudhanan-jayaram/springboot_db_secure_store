# Backend API Testing Commands

## Test 1: Get All Sensitive Data
Invoke-RestMethod -Uri "http://localhost:8080/api/sensitive-data" -Method GET

## Test 2: Get Specific Data by ID
Invoke-RestMethod -Uri "http://localhost:8080/api/sensitive-data/1" -Method GET

## Test 3: Get All Categories
Invoke-RestMethod -Uri "http://localhost:8080/api/sensitive-data/categories" -Method GET

## Test 4: Search Data
Invoke-RestMethod -Uri "http://localhost:8080/api/sensitive-data/search?keyword=bank" -Method GET

## Test 5: Filter by Category
Invoke-RestMethod -Uri "http://localhost:8080/api/sensitive-data/category/Banking" -Method GET

## Test 6: Create New Data (POST)
$body = @{
    title = "Test Data"
    description = "Testing the API"
    sensitiveInfo = "This is secret test information"
    category = "Testing"
    createdBy = "Tester"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/sensitive-data" -Method POST -Body $body -ContentType "application/json"

## Test 7: Health Check (Basic connectivity)
Invoke-RestMethod -Uri "http://localhost:8080/actuator/health" -Method GET