# Troubleshooting & Debugging Guide

## Common Issues and Solutions

### Issue 1: Extension Icon Not Visible

**Symptoms**: 
- Can't find Chat Navigator in toolbar
- Extension shows as disabled in chrome://extensions/

**Solutions**:

1. **Check if enabled**:
   - Go to `chrome://extensions/`
   - Look for "Chat Navigator"
   - Toggle should be ON (blue)

2. **Pin to toolbar**:
   - Click the puzzle icon in top right
   - Find "Chat Navigator"
   - Click pin icon next to it

3. **Reinstall extension**:
   - Go to `chrome://extensions/`
   - Remove Chat Navigator
   - Go back to step 3 in Quick Start and reload unpacked

---

### Issue 2: "No Messages Found" in Popup

**Symptoms**:
- Popup opens but shows empty list
- Message count shows "0 messages"

**Diagnosis**:

1. **Check if you're on a supported platform**:
   - Look at the bottom of popup
   - Should say "Detected: chatgpt" or "Detected: claude"
   - If "unknown", platform not supported

2. **Check if page fully loaded**:
   - Close popup
   - Wait 3-5 seconds for chat to load
   - Open popup again

3. **Try manual refresh**:
   - Click 🔄 button in popup
   - Wait 2 seconds

4. **Check browser console**:
   - Press F12 to open DevTools
   - Go to "Console" tab
   - Look for red errors
   - Screenshot errors for debugging

**Debug Steps**:
```javascript
// In browser console (F12), run:

// Check if content script loaded
typeof MessageDetector // Should be 'function'

// Check detected platform
new MessageDetector().platform // Should be 'chatgpt' etc

// Manually scan for messages
const detector = new MessageDetector();
const msgs = detector.scanMessages();
console.log(`Found ${msgs.length} messages`);
```

---

### Issue 3: "Scroll to Message" Doesn't Work

**Symptoms**:
- Click a message but nothing happens
- No scroll animation
- Page stays in same position

**Causes**:
1. Message element no longer exists
2. Smooth scroll not supported (rare)
3. Content dynamically reloaded after detection

**Solutions**:

1. **Refresh and try again**:
   - Click 🔄 button in popup
   - Try clicking the message again

2. **Check if message is visible**:
   - Messages on different pages won't scroll into view
   - Some chats hide old messages (load on scroll)
   - Try a recent message first

3. **For dynamically loading chats**:
   - This is normal behavior
   - Reload the page to fix
   - Extension will re-index messages

**Debug**:
```javascript
// In console, check if element still exists:
const msg = new MessageDetector().messages[0];
console.log('Element exists:', !!msg.element.parentElement);
```

---

### Issue 4: Search/Filter Not Working

**Symptoms**:
- Typing in search box doesn't filter
- All messages still show
- Results change unexpectedly

**Solutions**:

1. **Check if search is enabled**:
   - Clear the search box
   - All messages should reappear

2. **Try different search terms**:
   - Search is case-insensitive
   - Searches both summary and full text
   - Try partial words: "python" will match "python code"

3. **Verify popup connection**:
   - Close and reopen popup
   - Try searching again

**Debug**:
```javascript
// In extension popup console (Inspect popup → Console):
// Try searching manually:
const detector = new MessageDetector();
const results = detector.searchMessages('test');
console.log(results);
```

---

### Issue 5: Extension Slows Down Chat Page

**Symptoms**:
- Chat becomes sluggish after using extension
- High CPU usage
- Page gets laggy

**Possible Causes**:
1. MutationObserver too aggressive
2. Too many messages (500+)
3. Large message text stored

**Solutions**:

1. **Clear cache**:
   - Click ✕ button in popup
   - This resets the detector

2. **For very long chats**:
   - Reload page
   - This resets memory
   - Start new conversation if possible

3. **Verify it's the extension**:
   - Disable Chat Navigator at chrome://extensions/
   - Check if page is still slow
   - If not, it's the extension

**If Problem Persists**:
- MutationObserver might need tuning
- Contact support or check GitHub issues
- The debounce is set to 500ms minimum

---

### Issue 6: Extension Not Detecting New Messages

**Symptoms**:
- You send a message but it doesn't appear in list
- Old messages show but new ones don't
- Count doesn't increase

**Causes**:
1. DOM structure changed
2. MutationObserver missed the event
3. New messages use different selectors

**Solutions**:

1. **Manual refresh**:
   - Click 🔄 button in popup
   - Should show new message

2. **Close and reopen popup**:
   - Popup reconnects to content script
   - Usually triggers a fresh scan

3. **Reload page**:
   - Press F5 or Ctrl+R
   - Extension will re-initialize
   - All messages will be re-indexed

4. **If still missing**:
   - Platform may have updated
   - See Platform Detection Debugging below

---

### Issue 7: Platform Not Detected (Shows "unknown")

**Symptoms**:
- Popup shows "Detected: unknown"
- No messages found on supported platform

**This means**: The URL detection didn't work

**Debug Steps**:

1. **Check the URL**:
   - Are you really on a supported site?
   - Check against manifest.json
   - Look at browser address bar

2. **Check platform detection**:
   ```javascript
   // In console:
   window.location.href // Should match supported URL
   new MessageDetector().platform // Check detected platform
   ```

3. **Add your URL to manifest.json**:
   - If URL is different than expected
   - E.g., "https://mychat.openai.com" instead of "https://chatgpt.com"
   - Update `host_permissions` and `content_scripts.matches`
   - Reload extension

---

## Debugging Tools & Techniques

### Using Browser DevTools

**For Content Script Debugging**:
1. Right-click on chat page → "Inspect"
2. DevTools opens
3. Go to "Console" tab
4. Commands run in content script context

**For Popup Debugging**:
1. Right-click extension icon
2. Select "Inspect popup"
3. DevTools opens for popup window
4. Console shows popup logs

**For Service Worker Debugging**:
1. Go to `chrome://extensions/`
2. Find Chat Navigator
3. Click "Service Worker" link under extension name
4. DevTools opens for service worker

### Useful Console Commands

```javascript
// Check if content script is active
typeof MessageDetector
// Output: "function" = loaded, "undefined" = not loaded

// Get all detected messages
new MessageDetector().scanMessages()
// Output: Array of message objects

// Check total message count
new MessageDetector().scanMessages().length

// Get specific message text
new MessageDetector().messages[0].text

// Test platform detection
window.location.href
new MessageDetector().platform

// Test DOM selectors
const sel = new MessageDetector().getSelectors();
document.querySelectorAll(sel.messageContainer)
// Should return all user message elements

// Search test
new MessageDetector().searchMessages('keyword')
```

### Logging Tips

**Add debug logging to content-script.js**:
```javascript
const DEBUG = true;

function log(message) {
  if (DEBUG) {
    console.log('[Chat Navigator]', message);
  }
}

// Then use it:
log('Content script loaded');
log(`Found ${messages.length} messages`);
```

**Enable logging**:
1. Edit `content-script.js`
2. Change `const DEBUG = true;`
3. Reload extension
4. Open console to see logs

---

## Platform-Specific Debugging

### ChatGPT Issues

**Problem**: Messages not detected
```javascript
// Check if selectors are correct:
document.querySelectorAll('[data-message-author-role="user"]')
// Should return all user messages

// If empty, selectors changed. Find new ones:
// Right-click message → Inspect
// Look for new identifying attributes
```

**Problem**: Old messages disappear
```javascript
// This is normal - ChatGPT hides old messages
// Scroll up to load them
// Then refresh extension
```

### Claude Issues

**Problem**: Different UI after updates
```javascript
// Claude changes frequently
// If messages not detected, run:
document.querySelectorAll('[class*="user-message"]')
// Look for new message container class
```

### Bard Issues

**Problem**: Messages appear as assistant messages
```javascript
// Check selector matches user messages only:
document.querySelectorAll('[data-message-type="user"]')
// Should NOT include assistant responses
```

---

## Advanced Debugging

### Memory Profiling

**Check memory usage**:
1. Open DevTools (F12)
2. Go to "Memory" tab
3. Take a snapshot
4. Look for detector instances
5. Compare before/after using extension

### Performance Profiling

**Check if extension causes slowdowns**:
1. Open DevTools (F12)
2. Go to "Performance" tab
3. Record for 5 seconds
4. Look for long tasks from extension

### Network Monitoring

**Chat Navigator should use NO network requests**:
1. Go to "Network" tab
2. Use extension
3. Should see no outgoing requests
4. If you do, report it (privacy concern!)

---

## Reporting Issues

### What to Include

If extension not working:

1. **Exact error message** (from console)
2. **Browser and version** (e.g., Chrome 120.0)
3. **Platform you're on** (ChatGPT, Claude, etc.)
4. **Steps to reproduce**
5. **What you expected to happen**
6. **Screenshots** (if helpful)

### How to Get Error Info

1. Press F12 to open DevTools
2. Go to "Console" tab
3. Look for red error messages
4. Copy the full error text
5. Screenshot the console

---

## Quick Fixes (Try These First)

1. **Extension not working**: Reload extension at `chrome://extensions/`
2. **No messages showing**: Click 🔄 button
3. **Scroll not working**: Try refreshing page
4. **Search broken**: Close and reopen popup
5. **Everything broken**: Reload the chat page

---

## Getting Help

### Resources

- **Chrome Extension Docs**: https://developer.chrome.com/docs/extensions/
- **MDN Web Docs**: https://developer.mozilla.org/
- **Browser Console**: Press F12 → Console tab

### Debugging Workflow

```
Issue Occurs
     ↓
Open Console (F12)
     ↓
Any red errors?
├─ Yes → Copy error, search error message online
└─ No → Continue
     ↓
Try Quick Fixes (see above)
     ↓
Still broken?
     ├─ Check if on supported platform
     ├─ Check if content script loaded (typeof MessageDetector)
     ├─ Try refreshing page
     └─ Try reloading extension
```

---

## Performance Tuning

### If Extension Feels Slow

**Option 1**: Reduce update frequency
```javascript
// In content-script.js, increase interval:
clearInterval(updateInterval);
updateInterval = setInterval(() => {
  detector.scanMessages();
}, 60000); // Changed from 30000 to 60000 (2 minutes)
```

**Option 2**: Limit message text length
```javascript
// In detector.js, reduce substring:
return text.substring(0, 100) + '...'; // Changed from 200 to 100
```

**Option 3**: Optimize selectors
- Use more specific selectors
- Avoid universal selectors (*)
- Test selector performance in console

---

## FAQs

**Q: Will this slow down my chat?**
A: Minimal impact. MutationObserver is lightweight. For 100+ messages, you might notice 1-2% slowdown.

**Q: Does it store my data?**
A: Only locally in chrome.storage. Nothing leaves your computer.

**Q: Can I use it on other sites?**
A: Yes, by adding platform detection and selectors. See PLATFORM_GUIDE.md

**Q: Why is my message count changing?**
A: Search filters results. The first number is filtered count, second is total.

**Q: Do I need the icon files?**
A: No, extension works without them. Icons are cosmetic only.

**Q: Can I export my messages?**
A: Not yet, but you can copy from the popup manually.
