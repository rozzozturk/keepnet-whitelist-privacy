# Keepnet Whitelist Assistant - Chrome Extension

A Chrome extension that provides step-by-step guidance for configuring Office 365 whitelist settings for Keepnet phishing simulations and training emails.

## Features

- **Bilingual Support**: Switch between English and Turkish
- **Step-by-Step Guidance**: Interactive overlay with detailed instructions for each configuration step
- **Automatic Screenshots**: Capture screenshots at each step for documentation
- **Progress Tracking**: Track completion status across all 7 configuration steps
- **Report Generation**: Generate HTML reports with all screenshots and configuration details
- **Office 365 Integration**: Works directly within Microsoft 365 admin portals

## Installation

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the `extension` folder
5. The Keepnet Whitelist Assistant icon will appear in your extensions toolbar

## Usage

1. Navigate to any Office 365 admin portal (admin.microsoft.com, security.microsoft.com, etc.)
2. Click the Keepnet Whitelist Assistant icon in your toolbar
3. Click "Start Guide" to begin the configuration process
4. Follow the step-by-step instructions in the overlay panel
5. Click "Capture Screenshot" at each step to document your progress
6. Use "Next" to move through the steps
7. When complete, click "Download Report" to generate a documentation report

## Configuration Steps

The extension guides you through 7 essential whitelist configuration steps:

1. **Third-party Phishing Simulations** - Configure phishing simulation settings
2. **Threat Policies** - Whitelist sender IP addresses
3. **Safe Links** - Configure URL protection
4. **Spam Filter Bypass** - Create bypass rules
5. **ATP Link Bypass** - Skip safe links processing
6. **ATP Attachment Bypass** - Skip attachment scanning
7. **Verification** - Test and verify configuration

## Keepnet IP Addresses

The following IP addresses need to be whitelisted:
- 149.72.161.59
- 149.72.42.201
- 149.72.154.87

## Technical Details

- **Manifest Version**: 3
- **Permissions**: activeTab, storage, tabs, scripting
- **Host Permissions**: Microsoft 365 admin domains
- **Content Scripts**: Injected into Office 365 admin pages
- **Background Service Worker**: Handles screenshot capture and report generation

## Development

### File Structure
\`\`\`
extension/
├── manifest.json          # Extension configuration
├── popup.html            # Extension popup UI
├── popup.css             # Popup styles
├── popup.js              # Popup logic
├── content.js            # Content script for page interaction
├── content.css           # Overlay styles
├── background.js         # Service worker for screenshots
├── icons/                # Extension icons
└── README.md            # This file
\`\`\`

### Building

No build process required. The extension runs directly from source files.

### Testing

1. Load the extension in Chrome
2. Navigate to Office 365 admin portal
3. Test each step of the guide
4. Verify screenshot capture
5. Test report generation

## Support

For issues or questions, please contact your Keepnet support team.

## License

Proprietary - Keepnet Labs
