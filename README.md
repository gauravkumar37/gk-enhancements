# GK Enhancements

A Chrome extension that enhances your browsing experience with productivity features including automatic text copying, middle-click paste, smart tab focusing, and Google Search helpers.

## Features

### 🖱️ Auto-Copy Selected Text
Automatically copies text to the clipboard as soon as you select it with your mouse - no need to press `Ctrl+C`!

- Works on all websites
- Smart enough to exclude text selections in input fields, textareas, and code editors (CodeMirror, Monaco, etc.)
- Ignores accidental single-character selections

### 📋 Middle-Click Paste
Paste clipboard content with a middle mouse button click (like Linux terminal behavior).

- Works in text inputs, textareas, and contenteditable elements
- Supports various code editors (CodeMirror, Monaco, Databricks)
- Automatically disabled on Linux (except Firefox) since most browsers already support this natively
- Prevents default middle-click autoscroll when clicking in editable fields

### 🎯 Smart Tab Focusing
Automatically focuses newly opened foreground tabs for a smoother browsing experience.

- **Default behavior**: New tabs open and automatically gain focus
- **Hold Shift**: Opens link in background tab while keeping current tab active
- Works with links opened via `Ctrl+Click` or middle-click
- Ignores Chrome internal pages (chrome://)

### 🔍 Google Search Helpers
Enhanced Google Search functionality to make searching more efficient.

#### Quick Quote Wrapping
Easily wrap search terms in quotes for exact phrase matching:

- **Select text** in Google's search box and press `"` (quote key)
- Automatically wraps selected text with double quotes
- Press `"` again to remove quotes
- Smart handling of trailing spaces

**Example**: Select `chrome extension` → press `"` → becomes `"chrome extension"`

## Installation

### From Source

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked"
5. Select the extension directory

## Permissions

This extension requires the following permissions:

- **clipboardRead**: To paste clipboard content on middle-click
- **clipboardWrite**: To copy selected text automatically
- **tabs**: To manage tab focus behavior

## Browser Compatibility

- Chrome, Chromium, and Chromium-based browsers (Edge, Brave, Opera, Vivaldi)
- Manifest V2

## Privacy

This extension operates entirely locally on your browser. It does not:
- Send any data to external servers
- Track your browsing history
- Store any personal information
- Require user accounts or authentication

## License and Liability

This is a personal productivity extension. Feel free to modify and customize it for your own use. Although I use this as my daily driver but it can contain bugs, so use it at your own risk. I am not liable for any issues that may arise from using this extension.

## Contributing

Contributions, issues, and feature requests are welcome!

## Support

If you encounter any issues or have suggestions, please open an issue on the repository.

---

**Made with ❤️ by Gaurav Kumar**
