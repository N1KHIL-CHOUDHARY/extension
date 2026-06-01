/**
 * Adding Support for New AI Chat Platforms
 * 
 * This file shows how to extend Chat Navigator to support new platforms.
 */

// STEP 1: Update manifest.json
// Add the new domain to host_permissions and content_scripts matches:
/*
"host_permissions": [
  "https://chatgpt.com/*",
  "https://chat.openai.com/*",
  "https://claude.ai/*",
  "https://bard.google.com/*",
  "https://your-new-platform.com/*"  // ADD HERE
],
"content_scripts": [
  {
    "matches": [
      "https://chatgpt.com/*",
      "https://chat.openai.com/*",
      "https://claude.ai/*",
      "https://bard.google.com/*",
      "https://your-new-platform.com/*"  // ADD HERE
    ],
    ...
  }
]
*/

// STEP 2: Find the CSS selectors for the new platform
// 
// How to find selectors:
// 1. Open the platform in Chrome
// 2. Right-click on a user message → "Inspect" (F12)
// 3. Look for unique attributes or classes
// 4. Test selectors in console: document.querySelectorAll('[selector]')
//
// Key elements to identify:
// - messageContainer: The entire message element
// - messageText: Where the text content is
// - conversationContainer: The main chat area
// - allMessages: All message elements on the page

// STEP 3: Update utils/detector.js

// Add to detectPlatform() method:
/*
detectPlatform() {
  const url = window.location.href;
  if (url.includes('chatgpt.com') || url.includes('chat.openai.com')) {
    return 'chatgpt';
  } else if (url.includes('claude.ai')) {
    return 'claude';
  } else if (url.includes('bard.google.com')) {
    return 'bard';
  } else if (url.includes('your-new-platform.com')) {  // ADD HERE
    return 'your-platform';
  }
  return 'unknown';
}
*/

// Add to getSelectors() method:
/*
getSelectors() {
  switch (this.platform) {
    case 'chatgpt':
      return {
        messageContainer: '[data-message-author-role="user"]',
        messageText: 'div[data-message-id] p, div[data-message-id] span',
        conversationContainer: '[role="main"]',
        allMessages: 'div[data-message-author-role]'
      };
    
    case 'your-platform':  // ADD HERE
      return {
        messageContainer: '[your-user-message-selector]',
        messageText: '[your-text-selector]',
        conversationContainer: '[your-container-selector]',
        allMessages: '[your-all-messages-selector]'
      };
    
    default:
      return { /* ... */ };
  }
}
*/

// STEP 4: Test the extension

// 1. Reload the extension at chrome://extensions/
// 2. Go to the new platform
// 3. Click Chat Navigator icon
// 4. Check browser console (F12) for messages like:
//    "Chat Navigator initialized for your-platform"
// 5. Send a message and verify it appears in the popup
// 6. Test jumping to messages

// COMMON SELECTORS TO TRY:

// For finding user messages:
// [data-message-author-role="user"]     // ChatGPT style
// [class*="user-message"]               // Variant
// [data-role="user"]                    // Alternative
// .user-message                         // Simple class
// [data-sender="user"]                  // Generic

// For finding text content:
// p                                     // Paragraph tags
// span                                  // Span tags
// [class*="text-content"]               // Text container
// [role="textbox"]                      // Accessible role

// For finding the main container:
// [role="main"]                         // Main content area
// [class*="conversation"]               // Conversation container
// .chat-container                       // Generic chat
// main                                  // HTML5 main element

// DEBUGGING TIPS:

// 1. Check if elements are found:
//    Open console (F12) and run:
//    document.querySelectorAll('[your-selector]')
//    Should show the element(s)

// 2. Extract text from an element:
//    const el = document.querySelector('[selector]');
//    console.log(el.innerText);

// 3. Monitor MutationObserver:
//    Add console.log in the observer callback to see updates

// 4. Check platform detection:
//    Open console and run:
//    new MessageDetector().platform
//    Should return your platform name

// TESTING CHECKLIST:

// [] Extension loads without errors
// [] Correct platform is detected
// [] Messages are found and indexed
// [] Search filtering works
// [] Clicking a message scrolls to it
// [] New messages are detected
// [] No page UI is broken

// EXAMPLE: Adding Support for Replicate.com

/*
// 1. Update manifest.json
"https://replicate.com/*"

// 2. Find selectors by inspecting:
// - User messages are in: [data-testid="conversation-item"][data-author="user"]
// - Text is in: .prose p
// - Container is: [role="main"]

// 3. Add to detector.js detectPlatform():
} else if (url.includes('replicate.com')) {
  return 'replicate';
}

// 4. Add to detector.js getSelectors():
case 'replicate':
  return {
    messageContainer: '[data-testid="conversation-item"][data-author="user"]',
    messageText: '.prose p',
    conversationContainer: '[role="main"]',
    allMessages: '[data-testid="conversation-item"]'
  };

// 5. Test and verify it works!
*/

// Need help? Check these resources:
// - MDN: CSS Selectors - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors
// - Chrome DevTools: https://developer.chrome.com/docs/devtools/
// - CSS Attribute Selectors: https://developer.mozilla.org/en-US/docs/Web/CSS/Attribute_selectors
