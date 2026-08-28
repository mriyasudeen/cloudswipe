# CloudSwipe

CloudSwipe is a phone-first, offline AWS DVA-C02 flashcard PWA. The included deck is based on the user's actual Tutorials Dojo Development and Troubleshooting weak areas.

## Features

- Full-screen vertical swipe cards
- Tap to reveal the answer and memory hook
- Development, Troubleshooting, and combined decks
- Known, Repeat, weak-only, and shuffle modes
- Progress saved locally on the phone
- Offline support after installation
- iPhone Home Screen support

## Preview locally

Serve this folder over HTTP, then open the displayed address:

```bash
python3 -m http.server 4173 --directory cloudswipe
```

## Put it on an iPhone

The app must be served over HTTPS for offline installation. Any static host works, including GitHub Pages.

1. Upload the contents of this folder to a static HTTPS host.
2. Open the deployed address in Safari on the iPhone.
3. Tap Share, then Add to Home Screen.
4. Open CloudSwipe from the new Home Screen icon.

No App Store, login, account, or backend is required.
