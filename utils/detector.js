/**
 * Message Detector - Identifies user messages on various AI chat platforms
 */

class MessageDetector {
  constructor() {
    this.messages = [];
    this.observers = [];
    this.platform = this.detectPlatform();
  }

  /**
   * Detect which chat platform we're on
   */
  detectPlatform() {
    const url = window.location.href;
    if (url.includes('chatgpt.com') || url.includes('chat.openai.com')) {
      return 'chatgpt';
    } else if (url.includes('claude.ai')) {
      return 'claude';
    } else if (url.includes('bard.google.com')) {
      return 'bard';
    }
    return 'unknown';
  }

  /**
   * Get platform-specific selectors
   */
  getSelectors() {
    switch (this.platform) {
      case 'chatgpt':
        return {
          messageContainer: '[data-message-author-role="user"]',
          messageText: 'div[data-message-id] p, div[data-message-id] span',
          conversationContainer: '[role="main"]',
          allMessages: 'div[data-message-author-role]'
        };
      case 'claude':
        return {
          messageContainer: '.user-message, [class*="user-message"]',
          messageText: 'p, span',
          conversationContainer: '[role="main"]',
          allMessages: 'div[class*="message"]'
        };
      case 'bard':
        return {
          messageContainer: '[data-message-type="user"]',
          messageText: 'p, span',
          conversationContainer: 'div[role="main"]',
          allMessages: 'div[data-message-type]'
        };
      default:
        // ChatGPT fallback
        return {
          messageContainer: '[data-message-author-role="user"]',
          messageText: 'div[data-message-id] p, div[data-message-id] span',
          conversationContainer: '[role="main"]',
          allMessages: 'div[data-message-author-role]'
        };
    }
  }

  /**
   * Extract text content from a message element
   */
  extractText(element) {
    const selectors = this.getSelectors();
    
    // Try to find text within the message
    const textElements = element.querySelectorAll(selectors.messageText);
    let fullText = '';

    textElements.forEach((el) => {
      fullText += el.innerText + ' ';
    });

    return fullText.trim().substring(0, 200); // Limit to first 200 chars
  }

  /**
   * Generate a summary from message text
   */
  generateSummary(text) {
    if (!text) return 'Empty message';
    
    // If text is short enough, use it as summary
    if (text.length <= 50) {
      return text;
    }
    
    // Otherwise, take first sentence or first 50 chars
    const firstSentence = text.split(/[.!?]/)[0].trim();
    if (firstSentence.length > 0 && firstSentence.length <= 60) {
      return firstSentence;
    }
    
    return text.substring(0, 50) + '...';
  }

  /**
   * Scan page for all user messages
   */
  scanMessages() {
    const selectors = this.getSelectors();
    const elements = document.querySelectorAll(selectors.messageContainer);
    const newMessages = [];
    const seenTexts = new Set(this.messages.map(m => m.text)); // Track duplicates

    elements.forEach((element, index) => {
      const text = this.extractText(element);
      
      // Avoid duplicates
      if (text && !seenTexts.has(text)) {
        const message = {
          id: `msg-${Date.now()}-${index}`,
          index: newMessages.length,
          text: text,
          summary: this.generateSummary(text),
          element: element,
          timestamp: Date.now()
        };
        newMessages.push(message);
        seenTexts.add(text);
      }
    });

    this.messages = newMessages;
    return newMessages;
  }

  /**
   * Get a specific message by ID
   */
  getMessage(messageId) {
    return this.messages.find(m => m.id === messageId);
  }

  /**
   * Set up MutationObserver to detect new messages
   */
  observeForNewMessages(callback) {
    const selectors = this.getSelectors();
    const container = document.querySelector(selectors.conversationContainer);

    if (!container) {
      console.warn('Chat Navigator: Could not find conversation container');
      return;
    }

    const observer = new MutationObserver((mutations) => {
      let shouldUpdate = false;

      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          // Check if new message elements were added
          const newElements = mutation.addedNodes;
          for (const node of newElements) {
            if (node.nodeType === Node.ELEMENT_NODE) {
              if (node.matches(selectors.messageContainer) ||
                  node.querySelector(selectors.messageContainer)) {
                shouldUpdate = true;
                break;
              }
            }
          }
        }
      }

      if (shouldUpdate) {
        // Debounce to avoid multiple rapid updates
        clearTimeout(this.updateTimeout);
        this.updateTimeout = setTimeout(() => {
          const messages = this.scanMessages();
          callback(messages);
        }, 500);
      }
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: false
    });

    this.observers.push(observer);
    return observer;
  }

  /**
   * Stop observing for changes
   */
  stopObserving() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }

  /**
   * Scroll to a specific message smoothly
   */
  scrollToMessage(messageId) {
    const message = this.getMessage(messageId);
    if (!message || !message.element) {
      console.warn('Message not found:', messageId);
      return false;
    }

    // Scroll the element into view with smooth behavior
    message.element.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    // Add a visual highlight temporarily
    this.highlightMessage(message.element);
    return true;
  }

  /**
   * Add temporary visual highlight to a message
   */
  highlightMessage(element) {
    const originalBg = element.style.backgroundColor;
    element.style.backgroundColor = '#fff3cd';
    element.style.transition = 'background-color 0.3s ease';

    setTimeout(() => {
      element.style.backgroundColor = originalBg;
    }, 2000);
  }

  /**
   * Filter messages by search query
   */
  searchMessages(query) {
    if (!query.trim()) {
      return this.messages;
    }

    const lowercaseQuery = query.toLowerCase();
    return this.messages.filter(msg =>
      msg.text.toLowerCase().includes(lowercaseQuery) ||
      msg.summary.toLowerCase().includes(lowercaseQuery)
    );
  }
}

// Export for use in content script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MessageDetector;
}
