document.addEventListener('DOMContentLoaded', function () {
    const statusDiv = document.getElementById('status');

    // Show alert button
    document.getElementById('alertBtn').addEventListener('click', function () {
        alert('Firefox Extension Alert!');
        statusDiv.textContent = 'Alert shown';
    });

    // Highlight page button
    document.getElementById('highlightBtn').addEventListener('click', function () {
        browser.tabs.query({ active: true, currentWindow: true }).then(tabs => {
            const activeTab = tabs[0];
            return browser.tabs.sendMessage(activeTab.id, {
                action: 'highlight',
                selector: 'h1, h2, h3'
            });
        }).then(response => {
            statusDiv.textContent = 'Page highlighted';
        }).catch(error => {
            statusDiv.textContent = 'Error: ' + error.message;
        });
    });

    // Get page info button
    document.getElementById('getInfoBtn').addEventListener('click', function () {
        browser.tabs.query({ active: true, currentWindow: true }).then(tabs => {
            const activeTab = tabs[0];
            const info = {
                title: activeTab.title,
                url: activeTab.url,
                id: activeTab.id
            };
            statusDiv.textContent = `Page: ${info.title}`;
            console.log('Page info:', info);
        });
    });

    // Send message to background script
    browser.runtime.sendMessage({
        type: "popupOpened",
        timestamp: Date.now()
    }).then(response => {
        console.log("Background response:", response);
    });
}); 