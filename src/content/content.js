// content.js
// Content script chạy trong context của trang web
// Có thể access DOM nhưng không thể access window object trực tiếp

console.log("Content script loaded");

// Lắng nghe message từ popup hoặc background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Message received in content script:", message);

  if (message.type === "GET_PAGE_DATA") {
    // Lấy dữ liệu từ trang hiện tại
    const pageData = {
      title: document.title,
      url: window.location.href,
      html: document.documentElement.innerHTML.substring(0, 500), // Lấy 500 ký tự đầu
    };

    sendResponse({
      status: "success",
      data: pageData,
    });
    return true;
  }

  if (message.type === "MODIFY_PAGE") {
    // Ví dụ: Thay đổi nội dung trang
    const element = document.createElement("div");
    element.textContent = message.content || "Modified by extension";
    element.style.cssText =
      "position:fixed;top:10px;right:10px;background:yellow;padding:10px;z-index:9999;";
    document.body.appendChild(element);

    sendResponse({ status: "success", message: "Page modified" });
    return true;
  }
});

// Inject script vào page context nếu cần
function injectScript() {
  const script = document.createElement("script");
  script.textContent = `
    window.extensionReady = true;
    console.log('Extension script injected into page context');
  `;
  (document.head || document.documentElement).appendChild(script);
}

// Call khi document ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", injectScript);
} else {
  injectScript();
}
