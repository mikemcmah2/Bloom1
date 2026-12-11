# Two of Us — iOS app

This folder wraps the web app (`../index.html`) in a native iOS shell built with Capacitor 9. The same `index.html` runs on GitHub Pages and inside the app. When it detects it's running in the app, it turns on:

- **Face ID / Touch ID unlock** (Settings → Privacy & lock; a passcode is needed first as a fallback)
- **Reminders**: local notifications for period (2 days before, on the day, if late), fertile window and mood phase. Wording is discreet by default.
- **Durable storage**: every save is mirrored to native storage, so data survives iOS clearing the WebView's storage
- **Backups through the share sheet**: save to Files, iCloud Drive, AirDrop, etc.

## First-time setup (on your Mac)

You need Xcode, Node.js 24+, and an Apple Developer account.

```bash
git pull                      # in your Bloom1 clone
cd app
npm install
npm run sync                  # copies ../index.html etc. into the iOS project
npm run open                  # opens ios/App/App.xcodeproj in Xcode
```

In Xcode:

1. Select the **App** target → **Signing & Capabilities** → choose your Team. The bundle ID is `com.checkridesbymike.twoofus`; change it here if you want a different one.
2. Pick your iPhone (or a simulator) and press **Run**. In the simulator, turn Face ID on with **Features → Face ID → Enrolled**, and use **Matching Face** when asked.
3. When it looks right: **Product → Archive → Distribute App → App Store Connect**.

## Every time you change the web app

Edit `../index.html`, then run `npm run sync` again before building in Xcode.

## App Store Connect checklist

- **Category:** Health & Fitness
- **Privacy policy URL:** your GitHub Pages address for `privacy.html` (for example `https://<username>.github.io/Bloom1/privacy.html`). Add a support email to that page first.
- **App Privacy ("nutrition label"):** *Data Not Collected*. Nothing leaves the device.
- **Export compliance:** already answered in Info.plist (`ITSAppUsesNonExemptEncryption = NO`).
- **Review notes:** say that the app stores everything locally and needs no account, and that predictions are estimates, not contraception.

## Not done yet

- **Home-screen widget:** needs a WidgetKit extension target added in Xcode plus an App Group for shared data.
- **Sync / partner sharing:** not built. See the main conversation for the options.
