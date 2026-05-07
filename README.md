# Chrono Age Calculator – Chrome Extension

> **Calculate your exact chronological age in years, months, days, weeks, and total days instantly from your browser toolbar.**

A fast and lightweight Chrome Extension that calculates chronological age instantly using real calendar logic. Powered by [chronoagecalculator.com](https://chronoagecalculator.com). Built with **Manifest V3** for performance and security.

---

## ✨ Features

- **Exact Chronological Age** — Real calendar math, not 30-day approximations
- **Comprehensive Output** — Years, Months, Days + Total Months, Total Weeks, Total Days
- **Leap Year Support** — Correctly handles Feb 29 and all month-length variations
- **Auto-Save DOB** — Remembers your last entered Date of Birth for quick re-use
- **Dark Mode** — Automatic system detection + manual toggle switch
- **Copy to Clipboard** — Copy results instantly with one click
- **Reset Button** — Instantly clear all inputs and results
- **Keyboard Friendly** — Press Enter to calculate from any input field
- **Accessibility** — Full ARIA labels for screen reader support

---

## 📸 Screenshots

> _Screenshots will be added here after first release._

| Light Mode | Dark Mode |
|---|---|
| ![Light Mode](light-mode.png) | ![Dark Mode](dark-mode.png) |

---

## 🚀 Installation (Load Unpacked)

1. Download the project  
   - Click the green **Code** button on GitHub  
   - Select **Download ZIP**  
   - Extract the folder  

2. Open Chrome Extensions page  
   - Go to: `chrome://extensions/`  

3. Enable Developer Mode  
   - Toggle ON (top-right corner)  

4. Load the extension  
   - Click **“Load unpacked”**  
   - Select the extracted project folder  

5. Start using it  
   - The extension icon will appear in your Chrome toolbar  
   - Click it to calculate your age instantly  

## 🔧 How It Works

1. Enter your **Date of Birth**
2. Optionally set a **Reference Date** (defaults to today)
3. Click **"Calculate Age"** (or press Enter)
4. View your exact age broken down into:
   - **Years**, **Months**, and **Days**
   - **Total Months**, **Total Weeks**, **Total Days**
5. Click **Copy** to copy results to your clipboard
6. Click the **Reset** button to start over

The calculation uses real calendar logic — counting full years, then full months, then remaining days, properly borrowing across month boundaries and accounting for varying month lengths and leap years.

---

## 📁 Project Structure

```
chronological-age-calculator-extension/
├── manifest.json      # Chrome Extension Manifest V3
├── popup.html         # Extension popup UI
├── popup.js           # Core calculation logic & event handling
├── style.css          # Modern CSS with dark mode support
├── icons/             # Extension icons (16, 48, 128px)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md          # This file
```

---

## 🌐 Links

- 🔗 **Full Online Calculator**: [chronoagecalculator.com](https://chronoagecalculator.com)
- 📖 **Learn to Calculate Age Manually**: [How to Calculate Chronological Age](https://chronoagecalculator.com/calculate-chronological-age-manually/)

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

**Made with ❤️ by chronoagecalculator (https://chronoagecalculator.com)**
