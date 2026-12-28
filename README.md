# Mastering HTML, Keyboard Navigation & Accessibility

A hands on project for learning semantic HTML and web accessibility. The goal is to build a website that demonstrates every HTML elements and attributes and shows how people navigate them with a keyboard or screen reader.

## What it will cover

The goal is to master HTML by building and testing a website from scratch.

- Explore every HTML element and attribute.
- Use semantic HTML to give content a clear structure and meaning.
- Make all controls and navigation usable with a keyboard.
- Test how screen readers announce headings, links, forms, and other content.

## How to try it

Open `index.html` in your browser.

For the attribute examples that need a server, run `node server.js` from the project folder and open [http://localhost:8000/](http://localhost:8000/). The example server listens only on your computer, limits uploads to 1 MB, and does not save them. Stop it with Ctrl+C.

## Keyboard navigation

Press Tab when a page opens to reveal the skip link, then press Enter to move to the main content. Use Tab and Shift+Tab to move through controls, Enter to follow links, and Space or Enter to activate buttons. Use the arrow keys to explore controls such as radio groups and scrollable examples. Press Escape to close a modal dialog.

## HTML discovery

Select **Discover HTML** (or **Discovery** on smaller screens) in the top-right corner and turn discovery mode on. Point at an element to see its opening tag and attributes. Long attribute values are shortened in the label. Click the element or rest the mouse over it briefly to mark its element and attributes as found. Hovering over a code example also counts the HTML shown in it. Supporting elements without a visible box, such as a video's track, count when you discover their parent.

Found items are shown in green. Hovering over a new discovery or clicking an element plays a short sound, which can be turned off in the discovery panel. Your browser may require a click on the discovery controls before sound can play. The animations respect your device's reduced-motion setting.

The two progress bars count unique names from this project's element and non-event attribute checklists, plus obsolete examples. Other attributes, such as ARIA attributes, are shown in tags but do not contribute to the count. Current event-handler attributes remain reference material in `docs/event-attributes.md`.

Your discoveries and the mode setting are saved in your browser on this device when storage is available. For consistent progress across pages, use the local server at `http://localhost:8000/`. Select **Reset progress** in the discovery panel to clear both counts. Closing the discovery panel does not turn the mode off. Select the mode button again to hide the outlines.

## Screen reader on Ubuntu

Ubuntu's GNOME desktop uses the Orca screen reader. Press **Super + Alt + S** to turn it on or off. The Super key usually has a Windows logo. You can also open **Settings → Accessibility → Seeing** and turn on **Screen Reader**. Orca may need to be installed first.

Open the site in Firefox and use Tab to move between controls. In Orca's browse mode, press H for the next heading, Shift + H for the previous heading, and K for the next link. If Orca is in Learn Mode, press Escape to leave it. See the [Orca documentation](https://help.gnome.org/orca/) for more commands and settings.

## Screen reader on Windows

Windows includes a screen reader called Narrator. Press **Windows + Ctrl + Enter** to turn it on or off. You can also press **Windows + Ctrl + N** to open Narrator settings and enable it there. See [Microsoft's Narrator guide](https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-1-introducing-narrator) for more help.

## Screen reader on macOS

macOS includes a screen reader called VoiceOver. Press **Command + F5** to turn it on or off. Depending on your keyboard settings, you may also need to hold **Fn**. You can also open **System Settings → Accessibility → VoiceOver** and turn it on there. See [Apple's VoiceOver guide](https://support.apple.com/en-gb/guide/voiceover/vo2682/mac) for more help.

I have not tested this site or these instructions on Windows or macOS, so I cannot be fully sure how well they work there.

## Use of AI

### No AI

- Writing HTML
- Most of CSS
- Accessibility by exploring the site and testing it with a keyboard and screen reader finding issues and imporving on them

### AI

- AI helped me debug JavaScript, which supports the examples but is not the main focus of the project
- AI helped in fixing some of my CSS due to it not being the main focus of the project
- AI helped make the checklist interactive so users can mark elements and attributes as found and track their progress.