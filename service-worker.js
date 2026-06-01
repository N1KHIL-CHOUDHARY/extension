/**
 * Chat Navigator - Service Worker (Manifest V3)
 * Handles background tasks and message communication
 */

// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Chat Navigator installed');
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveMessages') {
    // Save indexed messages to storage
    chrome.storage.local.set(
      {
        messages: request.messages,
        url: sender.url,
        timestamp: Date.now()
      },
      () => {
        sendResponse({ status: 'saved' });
      }
    );
    return true; // Keep channel open for async response
  }

  if (request.action === 'getMessages') {
    // Retrieve stored messages
    chrome.storage.local.get(['messages', 'url'], (result) => {
      // Only return if URL matches (prevents stale data from other pages)
      if (result.url === sender.url) {
        sendResponse({ messages: result.messages || [] });
      } else {
        sendResponse({ messages: [] });
      }
    });
    return true;
  }

  if (request.action === 'clearMessages') {
    // Clear stored messages
    chrome.storage.local.remove(['messages', 'url'], () => {
      sendResponse({ status: 'cleared' });
    });
    return true;
  }
});
