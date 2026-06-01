# Quick Start Guide

## Installation (3 Steps)

### Step 1: Prepare the Extension
The extension folder is ready at: `d:\PROJECTS\chrome extension`

### Step 2: Open Chrome Extensions Page
1. Open Google Chrome
2. Type this in the address bar: `chrome://extensions/`
3. Press Enter

### Step 3: Load the Extension
1. Look for the **"Load unpacked"** button in the top left
2. Click it
3. Navigate to `d:\PROJECTS\chrome extension` and select the folder
4. Click **"Select Folder"**

Done! The extension should now appear in your extensions list with a purple icon.

---

## Using Chat Navigator

### First Time
1. Go to **ChatGPT** (chatgpt.com) or **Claude** (claude.ai)
2. Start a conversation or open an existing chat
3. Click the Chat Navigator icon in your Chrome toolbar (top right)
4. A popup should open showing your messages

### Main Actions

| Action | How |
|--------|-----|
| **View messages** | Click the extension icon |
| **Search** | Type in the search box |
| **Jump to message** | Click any message in the list |
| **Refresh** | Click the 🔄 button |
| **Clear cache** | Click the ✕ button |

### Example Workflow

1. Open a long ChatGPT conversation
2. Click Chat Navigator icon
3. Search for "python code"
4. Click a matching message
5. Chat page scrolls to that message ✨

---

## Supported Platforms

✅ ChatGPT (chatgpt.com, chat.openai.com)
✅ Claude (claude.ai)
✅ Google Bard (bard.google.com)

(More can be added by editing `utils/detector.js`)

---

## Troubleshooting

**Q: I don't see the extension icon**
- A: Enable the extension in `chrome://extensions/` and pin it to your toolbar

**Q: Messages aren't showing**
- A: Click the 🔄 button to refresh. Make sure you're on a supported platform.

**Q: Scroll didn't work**
- A: Wait for the page to fully load. Some chats load content slowly.

**Q: I want to add support for another AI chat site**
- A: Edit `utils/detector.js` and add the new platform's CSS selectors

---

## File Structure Reference

```
chrome extension/
├── manifest.json                 ← Extension configuration
├── service-worker.js             ← Background tasks
├── content-script.js             ← Runs on chat pages
├── popup.html / .js / .css       ← The popup UI
├── utils/
│   ├── detector.js              ← Message detection logic
│   └── storage.js               ← Data storage
└── README.md                     ← Full documentation
```

---

## Next Steps

1. ✅ Installation complete!
2. Go to ChatGPT and test it out
3. For other platforms, see README.md for instructions

Enjoy navigating your chats! 🎉
