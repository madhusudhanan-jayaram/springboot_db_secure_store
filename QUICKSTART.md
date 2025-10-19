# Quick Start Guide - Secure Data Store

## Fastest Way to Get Started

### Option 1: Windows Batch Script (Recommended for Windows)
1. Open Command Prompt or PowerShell
2. Navigate to the project directory:
   ```cmd
   cd springboot_db_secure_store
   ```
3. Run the start script:
   ```cmd
   start.bat
   ```

This script will:
- Check for Java and Node.js
- Start the Spring Boot backend
- Wait 30 seconds
- Install frontend dependencies (if needed)
- Start the Angular frontend

### Option 2: Individual Start Scripts (Windows)
```cmd
# Start backend only
start-backend.bat

# Start frontend only (in another terminal)
start-frontend.bat
```

### Option 3: Manual Start (All Platforms)

#### Terminal 1 - Backend (Spring Boot)
```bash
cd springboot_db_secure_store/backend

# Windows
mvnw.cmd spring-boot:run

# Mac/Linux  
./mvnw spring-boot:run
```

#### Terminal 2 - Frontend (Angular)
```bash
cd springboot_db_secure_store/frontend

# Install dependencies (first time only)
npm install

# Start development server
npm start
```

## Access URLs
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080/api/sensitive-data
- **H2 Database Console**: http://localhost:8080/h2-console

## Test the Application
1. Open http://localhost:4200
2. You'll see sample encrypted data on the dashboard
3. Click "Add New Data" to create your own encrypted entries
4. All sensitive information is automatically encrypted in the database

## Sample Data
The application loads with these encrypted entries:
- Bank Account Information
- Email Account Credentials  
- Social Security Number
- Credit Card Information
- Database Connection String

## Quick Features Demo
1. **View Data**: See decrypted sensitive information on dashboard
2. **Add Data**: Click "Add New Data" and fill the form
3. **Search**: Use the search box to find data by title/description
4. **Filter**: Use category dropdown to filter data
5. **Edit**: Click "Edit" on any data card
6. **Delete**: Click "Delete" to remove data (with confirmation)

## Security Verification
To verify encryption is working:
1. Go to H2 Console: http://localhost:8080/h2-console
2. Use connection details from README
3. Query: `SELECT * FROM SENSITIVE_DATA`
4. You'll see encrypted values in SENSITIVE_INFO and ADDITIONAL_NOTES columns

## Troubleshooting
- **Port conflicts**: Change ports in application.properties and package.json
- **Java not found**: Install Java 17+ and add to PATH
- **Node.js not found**: Install Node.js 18+ and add to PATH
- **CORS errors**: Verify frontend URL matches backend CORS settings

## Next Steps
- Read the full README.md for detailed configuration
- Customize encryption keys for production
- Switch to production database (PostgreSQL/MySQL)
- Add authentication and authorization