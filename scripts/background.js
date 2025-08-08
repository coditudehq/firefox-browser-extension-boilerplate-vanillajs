browser.runtime.onInstalled.addListener(() => {
    console.log("Firefox extension installed!");
});

// Handle messages from popup or content scripts
browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // Handle the message
    sendResponse({ response: "Background received the message" });
});