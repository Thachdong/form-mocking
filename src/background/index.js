// background/index.js
// Service Worker cho Chrome Extension
// Được chạy ở background và có access tới Chrome APIs

console.log("Background service worker loaded");

// Event: Extension được cài đặt hoặc cập nhật
chrome.runtime.onInstalled.addListener((details) => {
  console.log("onInstalled", details);
  if (details.reason === "INSTALL") {
    // Tùy chọn: Mở trang welcome khi cài đặt
    // chrome.tabs.create({ url: 'welcome.html' });
  }
});

// Event: Nhận message từ content script hoặc popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Message received in background:", message, "from:", sender);

  // Xử lý các loại message khác nhau
  if (message.type === "PING") {
    sendResponse({
      type: "PONG",
      timestamp: Date.now(),
      data: "Background is alive!",
    });
    return true;
  }

  if (message.type === "GET_DATA") {
    // Có thể fetch data từ API hoặc localStorage
    sendResponse({
      status: "success",
      data: {
        /* data here */
      },
    });
    return true;
  }
});

// Event: Khi active tab thay đổi
chrome.tabs.onActivated.addListener((activeInfo) => {
  console.log("Tab activated:", activeInfo.tabId);
});

// Event: Khi content script connect
chrome.runtime.onConnect.addListener((port) => {
  console.log("Port connected:", port.name);

  port.onMessage.addListener((msg) => {
    console.log("Long-lived connection message:", msg);
  });
});
