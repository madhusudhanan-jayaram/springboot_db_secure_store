# Secure Data Store Application

A full-stack application for securely storing sensitive information with AES-256 encryption, built with Spring Boot backend and Angular frontend.

## Features

### Security Features
- **AES-256 Encryption**: All sensitive data is automatically encrypted before storing in database
- **Automatic Decryption**: Data is decrypted when retrieved for authorized viewing
- **Field-level Encryption**: Sensitive information and additional notes are encrypted at the field level
- **Database Security**: Encrypted data is stored as Base64 encoded strings in the database

### Application Features
- **CRUD Operations**: Create, read, update, and delete sensitive data entries
- **Category Management**: Organize data by categories (Banking, Credentials, Personal, etc.)
- **Search Functionality**: Search across titles and descriptions
- **Filter by Category**: Filter data by specific categories
- **Responsive UI**: Modern Angular Material design that works on desktop and mobile
- **Real-time Validation**: Form validation with helpful error messages

## Technology Stack

### Backend (Spring Boot)
- **Java 17** with Spring Boot 3.2.0
- **Spring Security** for authentication and authorization
- **Spring Data JPA** for database operations
- **H2 Database** (in-memory, easily switchable to PostgreSQL/MySQL)
- **Custom Encryption Service** using AES-256
- **JPA Attribute Converters** for automatic encryption/decryption
- **RESTful APIs** with proper error handling

### Frontend (Angular)
- **Angular 17** with standalone components
- **Angular Material** for modern UI components
- **Reactive Forms** for form validation
- **RxJS** for reactive programming
- **TypeScript** for type safety
- **Responsive Design** with CSS Grid and Flexbox

## Project Structure

```
springboot_db_secure_store/
├── backend/                                # Spring Boot Backend
│   ├── pom.xml                            # Maven dependencies
│   ├── mvnw, mvnw.cmd                     # Maven wrapper scripts
│   ├── .mvn/wrapper/                      # Maven wrapper files
│   └── src/main/java/com/secure/store/
│       ├── SecureDataStoreApplication.java     # Main Spring Boot application
│       ├── config/
│       │   ├── DataLoader.java                 # Sample data loader
│       │   └── SecurityConfig.java             # Security configuration
│       ├── controller/
│       │   └── SensitiveDataController.java    # REST API endpoints
│       ├── converter/
│       │   └── EncryptionConverter.java        # JPA encryption converter
│       ├── dto/
│       │   ├── SensitiveDataRequest.java       # Request DTO
│       │   └── SensitiveDataResponse.java      # Response DTO
│       ├── entity/
│       │   └── SensitiveData.java              # JPA entity with encryption
│       ├── exception/
│       │   └── GlobalExceptionHandler.java     # Global error handling
│       ├── repository/
│       │   └── SensitiveDataRepository.java    # Data access layer
│       └── service/
│           ├── EncryptionService.java          # AES encryption service
│           └── SensitiveDataService.java       # Business logic
├── frontend/                              # Angular Frontend
│   ├── package.json                       # Node.js dependencies
│   ├── angular.json                       # Angular configuration
│   └── src/app/
│       ├── components/
│       │   ├── dashboard/                  # Main dashboard component
│       │   └── sensitive-data-form/        # Create/Edit form component
│       ├── models/
│       │   └── sensitive-data.model.ts     # TypeScript interfaces
│       └── services/
│           └── sensitive-data.service.ts   # Angular HTTP service
├── start.bat                              # Start both backend and frontend
├── start-backend.bat                      # Start only backend
├── start-frontend.bat                     # Start only frontend
└── README.md
```

## Setup Instructions

### Prerequisites
- **Java 17** or later
- **Node.js 18** or later
- **npm** or **yarn**
- **Git** (optional)

### Backend Setup (Spring Boot)

1. **Navigate to the backend directory**:
   ```bash
   cd springboot_db_secure_store/backend
   ```

2. **Run the Spring Boot application**:
   ```bash
   ./mvnw spring-boot:run
   ```
   Or on Windows:
   ```cmd
   mvnw.cmd spring-boot:run
   ```

3. **Alternative - Use the start script** (Windows):
   ```cmd
   cd springboot_db_secure_store
   start-backend.bat
   ```

4. **The backend will start on**: `http://localhost:8080`

5. **Access H2 Console** (for development): `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:testdb`
   - Username: `sa`
   - Password: `password`

### Frontend Setup (Angular)

1. **Navigate to frontend directory**:
   ```bash
   cd springboot_db_secure_store/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   Or:
   ```bash
   ng serve
   ```

4. **Alternative - Use the start script** (Windows):
   ```cmd
   cd springboot_db_secure_store
   start-frontend.bat
   ```

5. **The frontend will start on**: `http://localhost:4200`

## API Endpoints

### Sensitive Data Management
- `GET /api/sensitive-data` - Get all sensitive data
- `GET /api/sensitive-data/{id}` - Get specific data by ID
- `POST /api/sensitive-data` - Create new sensitive data
- `PUT /api/sensitive-data/{id}` - Update existing data
- `DELETE /api/sensitive-data/{id}` - Delete data

### Additional Endpoints
- `GET /api/sensitive-data/category/{category}` - Get data by category
- `GET /api/sensitive-data/search?keyword={keyword}` - Search data
- `GET /api/sensitive-data/categories` - Get all categories
- `GET /api/sensitive-data/category/{category}/count` - Get count by category

## Usage Guide

### Adding New Data
1. Click "Add New Data" button
2. Fill in the required fields:
   - **Title**: Descriptive name for the data
   - **Description**: What this sensitive data is for
   - **Sensitive Information**: The actual sensitive data (will be encrypted)
   - **Additional Notes**: Optional encrypted notes
   - **Category**: Select or leave blank
   - **Created By**: Your identifier

### Viewing Data
- All data is displayed on the dashboard
- Sensitive information is automatically decrypted for viewing
- Use search and filter options to find specific data

### Security Notes
- All "Sensitive Information" and "Additional Notes" fields are automatically encrypted
- Encryption happens transparently using AES-256
- Data is stored encrypted in the database
- Only authorized application access can decrypt the data

## Configuration

### Encryption Configuration
Edit `application.properties` to change encryption settings:
```properties
# Encryption key (should be 32 bytes for AES-256)
app.encryption.secret-key=MySecretEncryptionKey123456789012
```

### Database Configuration
Switch from H2 to PostgreSQL/MySQL by updating:
```properties
# PostgreSQL example
spring.datasource.url=jdbc:postgresql://localhost:5432/secure_store
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

### CORS Configuration
Update allowed origins in `application.properties`:
```properties
app.cors.allowed-origins=http://localhost:4200,https://yourdomain.com
```

## Development

### Running Tests
```bash
# Backend tests
./mvnw test

# Frontend tests
cd frontend
npm test
```

### Building for Production
```bash
# Backend
./mvnw clean package

# Frontend
cd frontend
npm run build
```

## Sample Data

The application comes with sample encrypted data including:
- Bank account information
- Email credentials  
- Social security numbers
- Credit card details
- Database connection strings

All sample data is automatically encrypted when loaded into the database.

## Security Best Practices

1. **Change Default Encryption Key**: Update the encryption key in production
2. **Use HTTPS**: Always use HTTPS in production environments
3. **Database Security**: Use proper database security measures
4. **Access Control**: Implement proper authentication and authorization
5. **Key Management**: Store encryption keys securely (consider using key management services)

## Troubleshooting

### Common Issues

1. **Port Already in Use**:
   - Change server port in `application.properties`: `server.port=8081`
   - Or kill the process using the port

2. **CORS Issues**:
   - Verify `app.cors.allowed-origins` setting
   - Check that frontend is running on the allowed origin

3. **Encryption Errors**:
   - Ensure encryption key is exactly 32 characters
   - Verify key consistency between application restarts

4. **Database Connection Issues**:
   - Check database URL and credentials
   - Ensure database server is running (for non-H2 databases)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).