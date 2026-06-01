/**
 * Chat Navigator - Popup Script
 * Manages the popup UI and interaction
 */

let allMessages = [];
let filteredMessages = [];
let activeMessageId = null;

/**
 * Initialize popup
 */
async function initPopup() {
  setupEventListeners();
  await loadMessages();
  updateMessageCount();
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
  const searchInput = document.getElementById('search-input');
  const refreshBtn = document.getElementById('refresh-btn');
  const clearBtn = document.getElementById('clear-btn');
  const clearSearchBtn = document.getElementById('clear-search-btn');

  searchInput.addEventListener('input', (e) => {
    handleSearch(e.target.value);
  });

  // Clear search quickly
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      handleSearch('');
      searchInput.focus();
    });
  }

  refreshBtn.addEventListener('click', () => {
    loadMessages();
  });

  clearBtn.addEventListener('click', () => {
    if (confirm('Clear all cached messages?')) {
      clearMessages();
    }
  });
}

/**
 * Load messages from content script
 */
async function loadMessages() {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    // Inject detector.js if not already present
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['utils/detector.js']
    }).catch(() => {
      // File might already be loaded, ignore error
    });

    // Request messages from content script
    chrome.tabs.sendMessage(
      tab.id,
      { action: 'getMessages' },
      (response) => {
        if (response && response.messages) {
          allMessages = response.messages;
          filteredMessages = [...allMessages];

          // Detect platform
          const detector = new MessageDetector();
          const platformBadge = document.getElementById('platform-badge');
          platformBadge.textContent = detector.platform;

          renderMessages();
          updateMessageCount();
        }
      }
    );
  } catch (error) {
    console.error('Error loading messages:', error);
    showEmptyState('Unable to load messages. Make sure Chat Navigator content script is active.');
  }
}

/**
 * Handle search/filter
 */
function handleSearch(query) {
  if (!query.trim()) {
    filteredMessages = [...allMessages];
  } else {
    const lowerQuery = query.toLowerCase();
    filteredMessages = allMessages.filter(msg =>
      msg.text.toLowerCase().includes(lowerQuery) ||
      msg.summary.toLowerCase().includes(lowerQuery)
    );
  }

  renderMessages();
  updateMessageCount();
}

/**
 * Render messages to the list
 */
function renderMessages() {
  const messagesList = document.getElementById('messages-list');
  const emptyState = document.getElementById('empty-state');

  if (filteredMessages.length === 0) {
    messagesList.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';
  messagesList.innerHTML = filteredMessages.map((msg, index) => `
    <div class="message-item" data-message-id="${msg.id}" role="button" tabindex="0">
      <div class="message-number">${index + 1}</div>
      <div class="message-content">
        <div class="message-summary">${escapeHtml(msg.summary)}</div>
        <div class="message-meta">${formatTime(msg.timestamp)}</div>
      </div>
      <div class="message-actions">
        <button class="jump-btn" title="Jump to message" aria-label="Jump to message">→</button>
      </div>
    </div>
  `).join('');

  // Add event listeners to message items
  messagesList.querySelectorAll('.message-item').forEach(item => {
    const jumpBtn = item.querySelector('.jump-btn');
    jumpBtn.addEventListener('click', () => {
      const messageId = item.dataset.messageId;
      jumpToMessage(messageId);
    });

    // Also allow clicking anywhere on the item
    item.addEventListener('click', (e) => {
      if (e.target !== jumpBtn) {
        const messageId = item.dataset.messageId;
        jumpToMessage(messageId);
      }
    });

    // Keyboard accessibility: Enter / Space to activate
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const messageId = item.dataset.messageId;
        jumpToMessage(messageId);
      }
    });
  });
}

/**
 * Jump to a specific message in the chat
 */
async function jumpToMessage(messageId) {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    chrome.tabs.sendMessage(
      tab.id,
      {
        action: 'scrollToMessage',
        messageId: messageId
      },
      (response) => {
        if (response && response.success) {
          // Highlight the message item
          document.querySelectorAll('.message-item').forEach(item => {
            item.classList.remove('active');
          });
          const selectedItem = document.querySelector(
            `[data-message-id="${messageId}"]`
          );
          if (selectedItem) {
            selectedItem.classList.add('active');
            activeMessageId = messageId;
          }
        }
      }
    );
  } catch (error) {
    console.error('Error jumping to message:', error);
  }
}

/**
 * Clear cached messages
 */
async function clearMessages() {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    chrome.tabs.sendMessage(
      tab.id,
      { action: 'clearCache' },
      () => {
        allMessages = [];
        filteredMessages = [];
        document.getElementById('search-input').value = '';
        renderMessages();
        updateMessageCount();
      }
    );
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
}

/**
 * Update message count display
 */
function updateMessageCount() {
  const countDisplay = document.getElementById('count-display');
  if (filteredMessages.length === allMessages.length) {
    countDisplay.textContent = `${filteredMessages.length} message${filteredMessages.length !== 1 ? 's' : ''}`;
  } else {
    countDisplay.textContent = `${filteredMessages.length} of ${allMessages.length}`;
  }
}

/**
 * Show empty state message
 */
function showEmptyState(message) {
  const emptyState = document.getElementById('empty-state');
  const messagesList = document.getElementById('messages-list');
  messagesList.innerHTML = '';
  emptyState.innerHTML = `<p>${message}</p>`;
  emptyState.style.display = 'block';
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
  if (!text && text !== 0) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

/**
 * Format timestamp to readable time
 */
function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Listen for updates from content script
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'messagesUpdated') {
    allMessages = request.messages;
    handleSearch(document.getElementById('search-input').value);
  }
});

// Initialize when popup opens
document.addEventListener('DOMContentLoaded', initPopup);
