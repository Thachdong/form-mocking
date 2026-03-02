// src/utils/chrome-message.js
// Utility functions để gửi message giữa content script, popup, và background

/**
 * Gửi message đến background script
 * @param {Object} message - Message object
 * @returns {Promise} Promise với response từ background
 */
export function sendToBackground(message) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve(response);
      }
    });
  });
}

/**
 * Gửi message đến tất cả content scripts
 * @param {Object} message - Message object
 * @returns {Promise} Promise với responses
 */
export function sendToAllTabs(message) {
  return new Promise((resolve, reject) => {
    chrome.tabs.query({}, (tabs) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
        return;
      }

      const responses = [];
      let count = 0;

      tabs.forEach((tab) => {
        chrome.tabs.sendMessage(tab.id, message, (response) => {
          count++;
          if (response) {
            responses.push(response);
          }

          if (count === tabs.length) {
            resolve(responses);
          }
        });
      });
    });
  });
}

/**
 * Lấy active tab hiện tại
 * @returns {Promise} Promise với active tab object
 */
export function getActiveTab() {
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve(tabs[0]);
      }
    });
  });
}

/**
 * Lưu dữ liệu vào chrome.storage.local
 * @param {Object} data - Data to save
 * @returns {Promise}
 */
export function saveData(data) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set(data, () => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve();
      }
    });
  });
}

/**
 * Lấy dữ liệu từ chrome.storage.local
 * @param {string|string[]} keys - Keys to retrieve
 * @returns {Promise}
 */
export function getData(keys) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(keys, (result) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve(result);
      }
    });
  });
}
