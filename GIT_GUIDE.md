# Git Setup and Usage Guide

## 🚀 **Quick Git Setup**

### **1. Initialize Git (if not already done)**
```bash
git init
```

### **2. Add all files**
```bash
git add .
```

### **3. Initial commit**
```bash
git commit -m "Initial commit: Secure Data Store with Spring Boot backend and Angular frontend"
```

### **4. Add remote repository (replace with your repo URL)**
```bash
git remote add origin https://github.com/madhusudhanan-jayaram/springboot_db_secure_store.git
```

### **5. Push to remote**
```bash
git push -u origin main
```

## 📁 **What's Ignored by .gitignore**

### **Root Level (`/.gitignore`):**
- IDE files (.vscode/, .idea/)
- OS files (.DS_Store, Thumbs.db)
- Environment files (.env)
- Security files (private keys, production configs)
- Build artifacts (target/, dist/, node_modules/)

### **Backend (`/backend/.gitignore`):**
- Maven build files (`target/`)
- Compiled Java classes (`*.class`)
- IDE project files (`.idea/`, `.eclipse/`)
- Application config files (`application-prod.properties`)
- H2 database files (`*.db`)
- Security keystores and certificates

### **Frontend (`/frontend/.gitignore`):**
- Node modules (`node_modules/`)
- Build output (`dist/`, `build/`)
- Angular cache (`.angular/cache`)
- Environment files (`environment.prod.ts`)
- Coverage reports (`/coverage`)
- Package lock files (`package-lock.json`)

## 🔒 **Security Best Practices**

### **Files that should NEVER be committed:**
- `application-prod.properties` (production database credentials)
- `application-production.properties`
- `.env` files (environment variables)
- Private keys (`private-key*`, `keystore.*`)
- Production environment files (`environment.prod.ts`)

### **Safe to commit:**
- `application.properties` (development config with default values)
- `environment.ts` (development environment)
- Source code files
- Configuration templates
- Documentation

## 📝 **Common Git Commands for This Project**

### **Daily Development**
```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Add new feature: description"

# Push changes
git push

# Pull latest changes
git pull
```

### **Branch Management**
```bash
# Create new feature branch
git checkout -b feature/new-encryption-method

# Switch branches
git checkout main
git checkout feature/new-encryption-method

# Merge feature branch
git checkout main
git merge feature/new-encryption-method

# Delete feature branch
git branch -d feature/new-encryption-method
```

### **Backend Development**
```bash
# Add only backend changes
git add backend/

# Commit backend changes
git commit -m "Backend: Add new encryption algorithm"
```

### **Frontend Development**
```bash
# Add only frontend changes
git add frontend/

# Commit frontend changes
git commit -m "Frontend: Improve dashboard UI"
```

## 🏗️ **Project Structure in Git**

```
springboot_db_secure_store/           # Root repository
├── .gitignore                        # ✅ Root-level ignore rules
├── README.md                         # ✅ Project documentation
├── QUICKSTART.md                     # ✅ Quick start guide
├── backend/                          # ✅ Spring Boot backend
│   ├── .gitignore                   # ✅ Backend-specific ignores
│   ├── pom.xml                      # ✅ Maven configuration
│   ├── src/                         # ✅ Java source code
│   └── target/                      # ❌ IGNORED - Build output
├── frontend/                         # ✅ Angular frontend
│   ├── .gitignore                   # ✅ Frontend-specific ignores
│   ├── package.json                 # ✅ NPM dependencies
│   ├── src/                         # ✅ TypeScript source code
│   ├── node_modules/                # ❌ IGNORED - Dependencies
│   └── dist/                        # ❌ IGNORED - Build output
└── *.bat                            # ✅ Start scripts
```

## 🔄 **Typical Development Workflow**

### **1. Start Development Session**
```bash
git pull                              # Get latest changes
git checkout -b feature/my-feature    # Create feature branch
```

### **2. Develop & Test**
```bash
# Make changes to code
# Test backend: .\start-backend.bat
# Test frontend: .\start-frontend.bat
```

### **3. Commit Changes**
```bash
git add .
git commit -m "Feature: Add data validation"
```

### **4. Push & Merge**
```bash
git push -u origin feature/my-feature  # Push feature branch
# Create pull request on GitHub
# After approval, merge to main
```

## 🚨 **Important Notes**

1. **Never commit sensitive data** - The .gitignore files protect against this
2. **Always test before committing** - Use the start scripts to verify functionality
3. **Use meaningful commit messages** - Help your team understand changes
4. **Keep branches small** - Easier to review and merge
5. **Regular commits** - Don't wait too long between commits

## 🆘 **Troubleshooting**

### **Accidentally committed sensitive files:**
```bash
# Remove from tracking but keep locally
git rm --cached backend/src/main/resources/application-prod.properties

# Add to .gitignore and commit
echo "application-prod.properties" >> backend/.gitignore
git add backend/.gitignore
git commit -m "Add production config to gitignore"
```

### **Large files accidentally committed:**
```bash
# Remove large files from git history
git filter-branch --force --index-filter 'git rm --cached --ignore-unmatch backend/target/large-file.jar'
```

### **Merge conflicts:**
```bash
# Pull latest changes
git pull

# Resolve conflicts in files
# Then add and commit
git add .
git commit -m "Resolve merge conflicts"
```

This project is now properly configured for Git with comprehensive .gitignore files protecting sensitive information while allowing proper version control of your source code!