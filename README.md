# YouTube Arrow Key Fix

A UserScript that makes arrow keys and space behave consistently on YouTube for a more intuitive video control experience.

## Problem Statement

Have you ever encountered these frustrating issues while watching YouTube videos?

- **Focus Confusion**: When focus is on the volume slider, left/right arrow keys control volume instead of seeking through the video
- **Unintuitive Controls**: YouTube's bizarre J/K/L key mapping defies decades of media player conventions - arrow keys are universally expected for navigation, not obscure letter combinations
- **Inconsistent Behavior**: Arrow key functionality changes based on the current focus position, causing confusion

## Solution

YouTube Arrow Key Fix provides a more intuitive keyboard control experience:

### Key Mappings
| Key | Function |
|-----|----------|
| ← Left Arrow | Seek backward 3 seconds |
| → Right Arrow | Seek forward 3 seconds |
| ↑ Up Arrow | Volume up 5% |
| ↓ Down Arrow | Volume down 5% |
| Spacebar | Play/Pause |

### Smart Behavior
- **Input Protection**: Does not interfere when typing in text inputs, comment sections, or other editable areas
- **Video Focus Respect**: Maintains YouTube's native behavior when the video element is directly focused
- **Visual Feedback**: Volume adjustments are synchronized with the volume control bar

## Installation

### Method 1: Browser Extension

1. Install a UserScript manager (choose one):
   - [Tampermonkey](https://www.tampermonkey.net/) (Recommended)
   - [Greasemonkey](https://www.greasespot.net/) (Firefox - should work but not tested)
   - [Violentmonkey](https://violentmonkey.github.io/) (Should work but not tested)

2. Copy the contents of `youtube-arrow-key-fix.js`

3. Create a new script in your UserScript manager and paste the code

4. Save and enable the script

### Method 2: Browser Developer Tools

1. Press F12 to open Developer Tools on any YouTube page
2. Switch to the Console tab
3. Paste the script content and execute
4. **Note**: This method only works for the current tab and needs to be re-executed after page refresh

## Use Cases

This script is particularly useful for the following usage patterns:

- **Pre-adjusting Volume**: After setting volume with mouse, you can confidently use arrow keys for playback control
- **Long-form Viewing**: No need to remember J/K/L keys, just use more intuitive arrow keys
- **Multitasking**: Quickly control video with arrow keys while working on other tasks without looking at keyboard

## Security

- Script only runs on YouTube domain (`https://www.youtube.com/*`)
- No special permissions required (`@grant none`)
- Does not collect or transmit any personal data
- Completely open source, free to inspect and modify

## Customization

### Adjusting Seek Interval

You can easily customize the seek interval (how many seconds to skip forward/backward) by modifying the script:

1. Open the script file `youtube-arrow-key-fix.js`
2. Find this line near the beginning of the event listener function:
   ```javascript
   const seekInterval = 3;
   ```
3. Change the number `3` to your preferred number of seconds
4. Save the file and reload YouTube

**Examples:**
- For 5-second intervals: `const seekInterval = 5;`
- For 10-second intervals: `const seekInterval = 10;`
- For 30-second intervals: `const seekInterval = 30;`

### Adjusting Volume Step

You can also customize how much the volume changes with each up/down arrow press:

1. Find this line in the same location:
   ```javascript
   const volumePercentage = 5;
   ```
2. Change the number `5` to your preferred percentage
3. Save the file and reload YouTube

**Examples:**
- For smaller steps: `const volumePercentage = 2;` (2% per press)
- For larger steps: `const volumePercentage = 10;` (10% per press)

## Technical Details

### Core Mechanism
- Uses event capture phase to intercept keydown events
- Intelligently detects current focus state
- Only overrides YouTube's default behavior in safe situations

### Compatibility
- Supports all major browsers
- Compatible with YouTube interface updates
- Does not conflict with other YouTube extensions

---

**Making YouTube controls intuitive again!**
