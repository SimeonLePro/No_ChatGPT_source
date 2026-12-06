# 🧹 No ChatGPT Source

A lightweight Tampermonkey userscript that automatically removes ChatGPT tracking parameters from URLs across websites.

## ✨ Features

- Automatically detects ChatGPT tracking parameters.
- Removes parameters such as `utm_source=chatgpt.com`.
- Works across websites, not just ChatGPT.
- Cleans URLs without reloading the page.
- Lightweight, simple and open-source.

## 📸 Example

**Before:**
```text
https://example.com/page?utm_source=chatgpt.com
```

**After:**
```text
https://example.com/page
```

## 📦 Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open the userscript file.
3. Copy the script into a new Tampermonkey script.
4. Save it.
5. Enjoy cleaner URLs!

## ⚙️ How does it work?

The script checks the current URL when a page loads.

If it finds a tracking parameter starting with `utm_` whose value contains `chatgpt`, it removes that parameter using the History API.

No page reload is required.

## 🛡️ Privacy

- No data collection.
- No external requests.
- No analytics.
- No tracking.

## ⚠️ Limitations

This script removes tracking parameters from the visible browser URL. It cannot undo tracking information already received by a website.

## 📄 License

MIT License

---

Made with 🧱 by **SimLePro_01**.
