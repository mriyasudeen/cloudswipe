# CloudSwipe

CloudSwipe is a phone-first, offline AWS DVA-C02 flashcard PWA. It combines concise exam essentials from all four DVA-C02 domains with extra focus on the user's actual Tutorials Dojo weak areas.

## Features

- Full-screen vertical swipe cards
- OLED-black eye-comfort theme with reduced glare
- Tap to reveal a short rule, memory hook, and common exam trap
- Development, Security, Deployment, Troubleshooting, Exam Tips, and combined decks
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
