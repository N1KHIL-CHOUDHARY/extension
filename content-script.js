/**
 * Chat Navigator - Content Script
 * Runs on the chat page and detects messages
 */

// Initialize message detector
const detector = new MessageDetector();
let updateInterval;

/**
 * Initialize the content script
 */
function init() {
  console.log(`Chat Navigator initialized for ${detector.platform}`);

  // Initial scan
  detector.scanMessages();

  // Set up mutation observer for new messages
  detector.observeForNewMessages((messages) => {
    console.log(`Updated: ${messages.length} messages detected`);
    // Notify popup about new messages
    chrome.runtime.sendMessage({
      action: 'messagesUpdated',
      messages: messages
    }).catch(() => {
      // Popup might not be open, ignore error
    });
  });

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    handlePopupMessage(request, sendResponse);
  });

  // Periodic sync every 30 seconds
  updateInterval = setInterval(() => {
    detector.scanMessages();
  }, 30000);
}

/**
 * Handle messages from popup
 */
function handlePopupMessage(request, sendResponse) {
  switch (request.action) {
    case 'getMessages':
      sendResponse({
        messages: detector.messages
      });
      break;

    case 'scrollToMessage':
      const scrolled = detector.scrollToMessage(request.messageId);
      sendResponse({
        success: scrolled
      });
      break;

    case 'searchMessages':
      const results = detector.searchMessages(request.query);
      sendResponse({
        messages: results
      });
      break;

    case 'clearCache':
      detector.messages = [];
      detector.scanMessages();
      sendResponse({
        status: 'cleared'
      });
      break;

    default:
      sendResponse({
        error: 'Unknown action'
      });
  }
}

/**
 * Clean up on unload
 */
window.addEventListener('beforeunload', () => {
  detector.stopObserving();
  clearInterval(updateInterval);
});

// Start the script when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
