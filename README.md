# 🏥 Primary Care Automate Update Data

A lightweight Chrome Extension designed to automate repetitive form updates in structured Primary Care web systems.

Built for efficiency, accuracy, and workflow acceleration.

---

## ✨ Features

- ⚙️ One-click automated update process
- ⏸ Pause & Resume functionality
- 🛑 Stop process anytime
- 🎯 Smart form autofill with validation logic
- 🎨 Visual field highlighting during automation
- 🔄 Automatic iteration through update items

---

## 🧠 How It Works

The extension:

1. Detects update buttons on the page
2. Opens the update modal
3. Validates and autofills required fields
4. Submits the form
5. Proceeds to the next available item

All actions are performed with delay control and DOM visibility detection to ensure stability.

---

## 🛠 Installation (Local Development)

1. Clone this repository
2. Rename `manifest.local.json` → `manifest.json`
3. Replace the URL in `matches` with your target domain
4. Open Chrome → `chrome://extensions`
5. Enable Developer Mode
6. Click **Load unpacked**
7. Select this folder

---

## 🔐 Security Note

The public repository does not include any real production domain.

Sensitive URLs are intentionally excluded to maintain security.

---

## 📦 Tech Stack

- Manifest V3
- Vanilla JavaScript
- DOM MutationObserver
- Chrome Extension API

---

## 👨‍💻 Author

Developed by **Adhitya Maulana Wijaya**
GitHub: https://github.com/AdhityaMaulana11
LinkedIn: https://www.linkedin.com/in/adhitya-maulana-wijaya-b11534292/

---

## ⚠ Disclaimer

This tool is intended for internal workflow automation only.  
Use responsibly according to your organization's policy.
