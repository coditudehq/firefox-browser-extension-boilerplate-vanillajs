# Firefox Extension Boilerplate

This is a minimal starting point for a Firefox WebExtension using Manifest V3.

## Features

- **Popup Interface**: A simple popup with buttons to interact with web pages
- **Content Script**: Injects into web pages to modify their appearance and behavior
- **Background Script**: Handles extension lifecycle and messaging
- **Page Highlighting**: Can highlight headings on web pages
- **Tab Information**: Retrieves information about the active tab

## Installation

### Temporary Installation (for development)

1. Open Firefox and navigate to `about:debugging`
2. Click on "This Firefox" in the sidebar
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from this extension directory

### Permanent Installation

1. Package the extension into a `.xpi` file
2. Install via `about:addons` or by dragging the `.xpi` file into Firefox

## Usage

1. Click the extension icon in the toolbar to open the popup
2. Use the buttons to:
   - Show an alert message
   - Highlight headings on the current page
   - Get information about the current tab

## Development

The extension uses the WebExtension API and is compatible with Firefox's Manifest V3 format.

### File Structure

- `manifest.json` - Extension configuration
- `scripts/background.js` - Background service worker
- `scripts/content.js` - Content script injected into web pages
- `popup/popup.html` - Popup interface
- `popup/popup.js` - Popup functionality
- `icons/` - Extension icons

## Permissions

- `activeTab` - Access to the currently active tab when the extension is triggered
