console.log("Firefox content script loaded!");

// Example: Add a custom style to the page
const style = document.createElement('style');
style.textContent = `
    .firefox-extension-highlight {
        background-color: yellow !important;
        border: 2px solid orange !important;
    }
`;
document.head.appendChild(style);

// Example: Send message to background script
browser.runtime.sendMessage({
    type: "contentScriptLoaded",
    url: window.location.href
}).then(response => {
    console.log("Background script response:", response);
});

// Handle messages from popup
browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // Handle the message
    sendResponse({ response: "Content script received the message" });
});