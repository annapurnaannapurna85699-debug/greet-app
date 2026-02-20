# Greeting Web Application

A modern, interactive greeting web application with animated celebrations.

## Features

- ✅ Clean, centered UI design
- ✅ Name input with validation
- ✅ Dynamic greeting message display
- ✅ Three different background animations:
  - Confetti animation
  - Party popper effect
  - Glowing burst effect
- ✅ Random animation selection on each greet
- ✅ Animations clear properly without overlapping
- ✅ Enter key support for quick greeting

## Project Structure

```
greets/
├── index.html          # Main application HTML
├── styles.css          # Styling and animations
├── app.js              # Application logic
├── tests.html          # Test suite
└── README.md           # This file
```

## How to Run (Without npm)

### Option 1: Direct File Opening (Windows)

1. Navigate to the project folder:
   ```powershell
   cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
   ```

2. Open `index.html` in your default browser:
   ```powershell
   start index.html
   ```
   Or simply double-click `index.html` in File Explorer.

### Option 2: Using Python HTTP Server

If you have Python installed:

1. Navigate to the project folder:
   ```powershell
   cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
   ```

2. Start a simple HTTP server:

   **Python 3:**
   ```powershell
   python -m http.server 8000
   ```

   **Python 2:**
   ```powershell
   python -m SimpleHTTPServer 8000
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### Option 3: Using PHP Built-in Server

If you have PHP installed:

1. Navigate to the project folder:
   ```powershell
   cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
   ```

2. Start PHP server:
   ```powershell
   php -S localhost:8000
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### Option 4: Using Node.js http-server (if Node.js is installed but you don't want npm)

If you have Node.js installed but prefer not to use npm:

1. Navigate to the project folder:
   ```powershell
   cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
   ```

2. Use Node.js directly:
   ```powershell
   node -e "require('http').createServer((req,res)=>{const fs=require('fs');const path=require('path');let filePath='.'+req.url;if(filePath==='./')filePath='./index.html';fs.readFile(filePath,(err,data)=>{if(err){res.writeHead(404);res.end('Not Found');}else{res.writeHead(200);res.end(data);}});}).listen(8000,()=>console.log('Server running at http://localhost:8000'));"
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

## Running Tests

To verify all features work correctly:

1. Open `tests.html` in your browser using any of the methods above
2. Click the "Run All Tests" button
3. Review the test results

Or use the same server method and navigate to:
```
http://localhost:8000/tests.html
```

## Usage

1. Enter your name in the text input field
2. Click the "Greet" button or press Enter
3. Watch the greeting message appear with a random animation
4. Try multiple times to see different animations!

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Technical Details

- Pure HTML, CSS, and JavaScript (no dependencies)
- CSS animations for visual effects
- Responsive design
- Modern ES6+ JavaScript
- Clean, maintainable code structure
