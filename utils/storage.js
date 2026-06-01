/**
 * Storage Utility - Manages chrome.storage for message persistence
 */

class StorageManager {
  /**
   * Save messages to chrome.storage
   */
  static async saveMessages(messages) {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        {
          action: 'saveMessages',
          messages: messages
        },
        (response) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Retrieve messages from chrome.storage
   */
  static async getMessages() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        {
          action: 'getMessages'
        },
        (response) => {
          resolve(response.messages || []);
        }
      );
    });
  }

  /**
   * Clear stored messages
   */
  static async clearMessages() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        {
          action: 'clearMessages'
        },
        (response) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Format a message for storage/display
   */
  static formatMessage(message) {
    return {
      id: message.id,
      index: message.index,
      text: message.text,
      summary: message.summary,
      timestamp: message.timestamp
    };
  }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = StorageManager;
}
