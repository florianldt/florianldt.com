---
aliases:
  - /apps/pirate-survivors/privacy/
title: Privacy Policy
---

_Last updated · December 23, 2026_

This policy covers **Cursed Seas** for iPhone and iPad, developed by Florian Ludot.

## In short

The game works offline and needs no account. There are no ads. Version 1.1 introduced a one-time Full Game purchase. Gameplay and diagnostics sharing is off by default. Starting in 1.1.1, the game asks once at the harbour if you haven’t already chosen. Choose **No thanks** to play without sharing. You can change your choice anytime in **Settings → Share gameplay and diagnostics**. Turn it on to send gameplay events, crash diagnostics and completed voyage reports automatically when connected. Turning it off stops new collection and removes unsent voyage reports. Purchase verification is separate. You choose whether to add a rating or note to a report. A random identifier lets the developer associate reports and events from the same player profile.

**Earlier versions.** Version 1.0 and earlier TestFlight builds from 118 through 212 automatically send completed voyage reports when connected, even if you skip feedback. They also send gameplay events and crash diagnostics when configured. They do not have a switch for this. You can play offline. Version 1.0 has no in-app purchases.

## Purchases

In versions that offer Full Game, Apple handles payment. The game uses [RevenueCat](https://www.revenuecat.com/privacy/) to show the local price, verify access and restore purchases. RevenueCat processes purchase records, an automatically assigned app user ID and technical data such as the app and operating system versions. RevenueCat also provides purchase analytics to the developer. Purchase processing is independent of your gameplay sharing choice. The game checks the original Apple download on your device so existing players can keep access. The developer does not receive your payment card details.

## Data stored on your device

Your saved voyage, Logbook entries, survival times, levels, kill counts, run dates, doubloons, a random player ID and your sound and haptics settings are saved on your device so the game can show your voyage history and remember your preferences.

Your device may include this data in backups made by iCloud or your computer. Those backups are handled by Apple or by you, not by the developer.

Deleting the app removes its local files. Backups and purchase records are separate.

## Gameplay statistics and crash reports

When sharing is enabled, the game sends gameplay events to PostHog, an analytics service the developer uses, hosted in the United States. They describe how the game is played and help balance it.

- when a run starts, resumes, ends or is abandoned, including a random run ID, the sea, mode, ship, length, level, kills and doubloons
- gameplay milestones such as blessings, rerolls, boss fights and their duration, adventure rewards, Ghost Pearls, weapon evolutions and Deeds
- purchases with in-game doubloons and the ratings you give a run
- starting in 1.1.1, where you opened the Full Game offer, when you try to buy or restore it and the outcome, such as a cancellation or unlock. The game does not send receipts, transaction IDs or RevenueCat customer IDs to PostHog
- the game version, your device model and iOS or iPadOS version
- if the game crashes, a crash report with the stack trace, sent the next time you open it.

These events carry the same random player ID as run reports. They contain no name, email address, Apple Account or advertising identifier and are used for gameplay analysis and troubleshooting. The game does not record your screen or use the events for advertising or cross-app tracking. Events can wait on your device while offline and be sent when you reconnect.

## Run reports

When sharing is enabled and a voyage ends in victory or defeat, the game automatically queues a report. On the result screen, you can tap **Feedback** and **Send rating** to include your answers. If you skip feedback, the game sends the report without your answers when you leave the screen or reopen the game. Please leave personal information out of any note. Each report can include the following details.

- what happened during the run: ship, blessings, enemies, damage, choices, time and result
- your answers to the optional questions: how fun it was, how hard it was, and a short note if you write one
- your play history in the game, including number of runs, escapes, best level and time at sea
- your device model, iOS or iPadOS version and screen size, and the game version
- a random player ID created by the game.

The player ID is not tied to your name, your Apple Account or any other app. The developer uses reports to balance and improve the game. They are received and stored by Cloudflare, which hosts the service for the developer. The service also forwards a summary to the developer through Telegram. The summary includes the outcome, ship, time, level, kills, part of the player ID, run number, device and software details, optional feedback including your note, and a link to replay the voyage.

The game keeps up to five pending reports on your device and retries them, including when you next open the game. The oldest pending report is dropped if the queue is full.

## Retention and deletion

Deleting the app removes local data. Turning off sharing does not recall information already sent. Reports and their summaries can remain until deleted. To request deletion of a voyage report, associated summaries or analytics, email the developer below with the run code if available, or the approximate date, time and time zone of the voyage. Purchase records are processed separately to verify ownership and restore access. Apple handles its own transaction history.

## Support and feedback

After sending a run report you can choose to email the developer or message them on X. If you do, the developer receives your email address or username and whatever you choose to include, and uses it only to reply and investigate the issue. Messages on X are also handled by X under [its own privacy policy](https://x.com/privacy). Please don't include personal information that isn't needed.

If you test a beta through TestFlight, Apple may collect diagnostics, crash reports and feedback under its own terms. Information that Apple shares with the developer is used only to fix bugs and improve the game. See [Apple's privacy policy](https://www.apple.com/legal/privacy/).

## Children

Please keep names, contact details and other personal information out of optional feedback. Parents or guardians can contact the developer to request deletion of data about their child.

## Changes

If the game's data practices change, this page will be updated and the date above revised.

## Contact

For questions about this policy, contact [cursedseas@florianldt.com](mailto:cursedseas@florianldt.com) or [@florianldt on X (Twitter)](https://x.com/florianldt).
