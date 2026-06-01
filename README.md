# Chat Navigator - Chrome Extension (Manifest V3)

A lightweight Chrome extension that helps you navigate long AI chat conversations by showing a searchable list of message summaries and allowing you to jump directly to any message.

## Features

✨ **Message Detection**
- Automatically scans chat pages for user messages
- Detects new messages in real-time using MutationObserver
- Avoids duplicate entries

🔍 **Search & Filter**
- Search messages by content
- Filter results instantly
- Clean, minimal UI

🚀 **Quick Navigation**
- Click any message to jump directly to it in the chat
- Smooth scrolling to center the target message
- Visual highlight on the selected message

📱 **Multi-Platform Support**
- Built-in support for ChatGPT, Claude, Google Bard
- Easy to extend for other AI chat platforms
- Platform auto-detection

💾 **Smart Caching**
- Stores message index in Chrome storage
- Refreshes automatically when page changes
- Clear cache option available

## Project Structure

```
chat-navigator/
├── manifest.json              # Manifest V3 configuration
├── service-worker.js          # Background service worker
├── content-script.js          # Content script for page injection
├── popup.html                 # Popup UI markup
├── popup.js                   # Popup interaction logic
├── popup.css                  # Popup styling
├── utils/
│   ├── detector.js           # Message detection and indexing
│   └── storage.js            # Chrome storage management
├── images/                    # Icons (to be added)
└── README.md                  # This file
```

## Installation

### 1. Clone or Download
Download this extension folder to your computer.

### 2. Load in Chrome

1. Open Chrome and navigate to **chrome://extensions/**
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Select the `chat-navigator` folder
5. The extension should now appear in your extensions list

### 3. Verify Installation

1. Go to ChatGPT, Claude, or another supported AI chat site
2. Click the Chat Navigator icon in your Chrome toolbar
3. You should see a popup with message summaries

## Usage

### Viewing Messages
- Open the Chat Navigator popup by clicking the extension icon
- All user messages from the current conversation appear in the list
- Each message shows a numbered entry with a summary

### Searching
- Type in the search box to filter messages
- Results update instantly as you type
- Clear the search box to see all messages

### Jumping to a Message
- Click any message in the list
- The page scrolls smoothly to that message
- The message is highlighted with a yellow background temporarily

### Refreshing
- Click the 🔄 button to manually refresh the message list
- New messages are detected automatically

### Clearing Cache
- Click the ✕ button to clear the message index
- Use this if messages seem out of sync

## Supported Platforms

### Built-in Support
- ✅ **ChatGPT** (chatgpt.com, chat.openai.com)
- ✅ **Claude** (claude.ai)
- ✅ **Google Bard** (bard.google.com)

### Adding New Platforms

To add support for a new AI chat platform:

1. Open `utils/detector.js`
2. Add your platform to the `detectPlatform()` method:
   ```javascript
   if (url.includes('your-platform.com')) {
     return 'your-platform';
   }
   ```
3. Add selectors in `getSelectors()`:
   ```javascript
   case 'your-platform':
     return {
       messageContainer: '[your-selector]',
       messageText: '[text-selector]',
       conversationContainer: '[container-selector]',
       allMessages: '[all-messages-selector]'
     };
   ```
4. Update `manifest.json` to include the new domain in `host_permissions` and `content_scripts[0].matches`

## How It Works

### Content Script (`content-script.js`)
- Runs on supported chat pages
- Uses the `MessageDetector` class to scan for user messages
- Sets up a `MutationObserver` to detect new messages dynamically
- Communicates with the popup and service worker via `chrome.runtime.sendMessage()`

### Message Detection (`utils/detector.js`)
- Platform-specific CSS selectors to locate message elements
- Text extraction and deduplication
- Automatic summary generation (first sentence or first 50 chars)
- Smooth scrolling to target messages
- Search and filtering capabilities

### Popup UI (`popup.html`, `popup.js`, `popup.css`)
- Displays a clean, minimal interface
- Lists all detected messages with summaries
- Real-time search filtering
- Click-to-jump navigation
- Shows detected platform and message count

### Service Worker (`service-worker.js`)
- Manages background tasks
- Handles message communication between popup and content script
- Stores messages in `chrome.storage.local`

## Manifest V3 Details

This extension uses Chrome's latest **Manifest V3** format:
- **Service workers** instead of background pages
- **Content scripts** with dynamic injection support
- **Host permissions** for selective site access
- **Action popup** for user interaction

## Permissions Explained

- **storage**: Stores message index in Chrome's local storage
- **scripting**: Injects content script into chat pages
- **Host permissions**: Only runs on specified chat websites

## Troubleshooting

### Messages Not Appearing
1. Ensure you're on a supported chat platform
2. Try clicking the 🔄 refresh button
3. Check the browser console for errors (F12 → Console)
4. Try clearing the cache with the ✕ button

### Extension Icon Not Showing
1. Make sure the extension is enabled in `chrome://extensions/`
2. Pin the extension to your toolbar (click the puzzle icon)

### Scroll Not Working
1. Some chat platforms dynamically load content
2. Try waiting a moment for the page to fully load
3. Ensure the message is visible on the page

### Support for Other Platforms
1. Check the browser console for error messages
2. Inspect the page (F12) to find the correct CSS selectors
3. Update `utils/detector.js` with the correct selectors
4. Test the extension on the new platform

## Privacy & Security

- ✅ No data is collected or sent to external servers
- ✅ Message summaries are only stored locally
- ✅ Extension only accesses specified chat websites
- ✅ Fully open-source code

## Performance

- ⚡ Lightweight content script (~2KB)
- ⚡ Efficient DOM querying with platform-specific selectors
- ⚡ Debounced message detection (500ms minimum between updates)
- ⚡ Minimal memory footprint

## Development

### To modify the extension:

1. Edit files as needed
2. Go to `chrome://extensions/`
3. Click the **Reload** button on the Chat Navigator extension
4. Test your changes

### Code Style
- Clear, readable JavaScript
- Consistent naming conventions
- Commented sections for easy understanding
- Modular design for easy extension

## Known Limitations

- Only works with supported platforms (can be extended)
- Requires page reload to reset the index
- Very long chats (1000+ messages) may use noticeable memory
- Some chats with complex rendering may need custom selectors

## Future Enhancements

- [ ] Keyboard shortcuts for quick navigation
- [ ] Message bookmarking
- [ ] Export conversation summaries
- [ ] Dark mode for popup
- [ ] Message categorization
- [ ] Integration with more AI platforms
- [ ] Sidebar panel option
- [ ] Settings page for customization

## License

This extension is open-source and available for personal use.

## Support

For issues or feature requests, refer to the code comments or extend the `MessageDetector` class for new platforms.

---

**Happy chatting and navigating!** 🚀
