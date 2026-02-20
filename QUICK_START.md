# Quick Start Guide - Run Without npm

## Simplest Method (Recommended)

### Windows:
```powershell
# Navigate to project folder
cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"

# Open directly in browser
start index.html
```

Or simply **double-click `index.html`** in File Explorer!

---

## Alternative Methods

### Method 1: Python HTTP Server
```powershell
cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
python -m http.server 8000
```
Then open: **http://localhost:8000**

### Method 2: PHP Server
```powershell
cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
php -S localhost:8000
```
Then open: **http://localhost:8000**

### Method 3: Use the Batch File
```powershell
cd "c:\Users\DELL\OneDrive\Desktop\Installation of PostgreSQL on Mac OS _ EDB_files\greets"
.\run.bat
```

---

## Running Tests

After opening the app, open `tests.html` in the same way:
- Double-click `tests.html`, or
- Navigate to `http://localhost:8000/tests.html` if using a server

Click "Run All Tests" to verify all features work correctly.

---

## Features Verified

✅ Label "Enter Your Name" displays  
✅ Input field with placeholder "Type your name here"  
✅ "Greet" button works  
✅ Greeting message displays "Hello [name]"  
✅ Empty name validation  
✅ Whitespace trimming  
✅ Enter key support  
✅ Confetti animation  
✅ Party popper animation  
✅ Glowing burst animation  
✅ Random animation selection  
✅ Animations don't overlap  
✅ UI is centered and attractive  

---

## Troubleshooting

**If animations don't show:**
- Make sure you're using a modern browser (Chrome, Firefox, Edge)
- Check browser console for errors (F12)

**If tests fail:**
- Make sure both `index.html` and `tests.html` are in the same folder
- Ensure `app.js` and `styles.css` are present
- Try refreshing the page
