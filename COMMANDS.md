# 🚀 Wedding Planner - Commands Reference

This document provides all the commands you need to run, build, and deploy your wedding planner application, along with detailed explanations.

## 📋 Table of Contents

1. [Prerequisites Installation](#prerequisites-installation)
2. [Project Setup](#project-setup)
3. [Development Commands](#development-commands)
4. [Build Commands](#build-commands)
5. [Deployment Commands](#deployment-commands)
6. [Git Commands](#git-commands)
7. [Troubleshooting Commands](#troubleshooting-commands)

---

## Prerequisites Installation

### Install Node.js and npm

**Ubuntu/Debian:**
```bash
# Update package list
sudo apt update

# Install Node.js (v18 LTS recommended)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

**macOS:**
```bash
# Using Homebrew
brew install node

# Verify installation
node --version
npm --version
```

**Windows:**
- Download installer from https://nodejs.org/
- Run the installer
- Verify in Command Prompt:
  ```cmd
  node --version
  npm --version
  ```

---

## Project Setup

### 1. Clone the Repository

```bash
# Clone your repository
git clone https://github.com/Mariyatta-Louis/wed-planner.git

# Navigate into the project directory
cd wed-planner
```

**Explanation:**
- `git clone` downloads the repository from GitHub to your local machine
- `cd wed-planner` changes your current directory to the project folder

### 2. Install Dependencies

```bash
npm install
```

**Explanation:**
- Reads `package.json` and installs all required packages
- Creates `node_modules` folder with all dependencies
- Generates `package-lock.json` for version locking
- This may take 2-5 minutes depending on your internet speed

**What gets installed:**
- React and React DOM
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)
- Lucide React (icons)
- date-fns (date utilities)
- And other development dependencies

---

## Development Commands

### Start Development Server

```bash
npm run dev
```

**Explanation:**
- Starts Vite development server
- Opens app at `http://localhost:5173` (or another port if 5173 is busy)
- Enables Hot Module Replacement (HMR) - changes reflect instantly
- Shows build errors and warnings in terminal
- Press `Ctrl+C` to stop the server

**What you'll see:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/wed-planner/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**Development Features:**
- ⚡ Instant hot reload
- 🔍 Source maps for debugging
- 📝 Detailed error messages
- 🎨 CSS hot reload

---

## Build Commands

### Build for Production

```bash
npm run build
```

**Explanation:**
- Creates optimized production build
- Output goes to `dist/` folder
- Minifies JavaScript and CSS
- Optimizes images and assets
- Generates source maps (optional)
- Takes 10-30 seconds typically

**What happens:**
1. Cleans previous build
2. Compiles React components
3. Processes Tailwind CSS
4. Bundles JavaScript
5. Optimizes assets
6. Generates `dist/` folder

**Output structure:**
```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── wedding-icon.svg
└── index.html
```

### Preview Production Build

```bash
npm run preview
```

**Explanation:**
- Serves the production build locally
- Opens at `http://localhost:4173`
- Tests production build before deployment
- Useful for catching production-only issues

**When to use:**
- Before deploying to GitHub Pages
- To test optimized build performance
- To verify all features work in production mode

---

## Deployment Commands

### Deploy to GitHub Pages (Automated)

```bash
npm run deploy
```

**Explanation:**
- Runs `npm run build` first
- Pushes `dist/` folder to `gh-pages` branch
- Automatically creates branch if it doesn't exist
- Takes 30-60 seconds

**What happens:**
1. Builds production version
2. Creates/updates `gh-pages` branch
3. Copies `dist/` contents to branch
4. Pushes to GitHub
5. GitHub Pages automatically deploys

**Prerequisites:**
- Git repository must be initialized
- Remote origin must be set
- You must have push access

### Manual Deployment Steps

If automated deployment fails, use these steps:

```bash
# 1. Build the project
npm run build

# 2. Navigate to dist folder
cd dist

# 3. Initialize git (if not already)
git init

# 4. Add all files
git add -A

# 5. Commit
git commit -m 'Deploy to GitHub Pages'

# 6. Push to gh-pages branch
git push -f git@github.com:Mariyatta-Louis/wed-planner.git main:gh-pages

# 7. Go back to project root
cd ..
```

---

## Git Commands

### Initial Setup

```bash
# Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Initialize repository (if not cloned)
git init

# Add remote
git remote add origin https://github.com/Mariyatta-Louis/wed-planner.git
```

### Regular Workflow

```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main
```

### Branch Management

```bash
# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# List branches
git branch

# Delete branch
git branch -d feature/new-feature
```

---

## Troubleshooting Commands

### Clear Cache and Reinstall

```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
npm install
```

### Fix Port Already in Use

```bash
# Find process using port 5173
lsof -i :5173

# Kill the process (replace PID with actual process ID)
kill -9 PID

# Or use a different port
npm run dev -- --port 3000
```

### Check for Updates

```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm update react
```

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check installed packages
npm list --depth=0

# Verify Vite installation
npx vite --version
```

### Build Troubleshooting

```bash
# Clean build
rm -rf dist

# Build with verbose output
npm run build -- --debug

# Check build size
npm run build -- --report
```

### Git Troubleshooting

```bash
# Check remote URL
git remote -v

# Reset to last commit
git reset --hard HEAD

# Discard local changes
git checkout -- .

# View commit history
git log --oneline

# Check current branch
git branch --show-current
```

---

## Environment-Specific Commands

### Linux/macOS

```bash
# Make script executable
chmod +x script.sh

# Run script
./script.sh

# View running processes
ps aux | grep node

# Kill all node processes
pkill -f node
```

### Windows (PowerShell)

```powershell
# View running processes
Get-Process node

# Kill process by ID
Stop-Process -Id PID

# Clear terminal
Clear-Host
```

---

## Useful npm Scripts Explained

### package.json scripts:

```json
{
  "scripts": {
    "dev": "vite",                    // Start dev server
    "build": "vite build",            // Build for production
    "preview": "vite preview",        // Preview production build
    "deploy": "npm run build && gh-pages -d dist"  // Build and deploy
  }
}
```

### Custom Commands You Can Add

```json
{
  "scripts": {
    "clean": "rm -rf dist node_modules",
    "reinstall": "npm run clean && npm install",
    "start": "npm run dev",
    "test": "echo 'No tests yet'"
  }
}
```

---

## Quick Reference

### Most Common Commands

```bash
# Start development
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy

# Install new package
npm install package-name

# Save and commit changes
git add .
git commit -m "message"
git push
```

### One-Time Setup

```bash
# 1. Install Node.js (see Prerequisites section)

# 2. Clone and setup
git clone https://github.com/Mariyatta-Louis/wed-planner.git
cd wed-planner
npm install

# 3. Start developing
npm run dev
```

### Deploy Workflow

```bash
# 1. Make changes and test locally
npm run dev

# 2. Build and preview
npm run build
npm run preview

# 3. Commit changes
git add .
git commit -m "Your changes"
git push

# 4. Deploy to GitHub Pages
npm run deploy
```

---

## Performance Tips

### Speed up npm install

```bash
# Use npm ci for faster clean install
npm ci

# Use npm install with cache
npm install --prefer-offline
```

### Optimize Build

```bash
# Build without source maps (smaller size)
npm run build -- --minify

# Analyze bundle size
npm run build -- --mode production
```

---

## Getting Help

### Check Documentation

```bash
# Vite help
npx vite --help

# npm help
npm help

# Git help
git --help
```

### Check Versions

```bash
# All versions at once
node --version && npm --version && git --version
```

---

## Notes

- Always run `npm install` after cloning or pulling changes
- Use `npm run dev` for development, not `npm run build`
- Commit your changes before deploying
- Test with `npm run preview` before deploying
- Keep Node.js and npm updated for best performance

---

**Need more help?** Check the main README.md or open an issue on GitHub!
