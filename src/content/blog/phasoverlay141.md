---
title: PhasOverlay Web 1.4.1
description: All the changes to PhasOverlay Web in 1.4.1
date: 2026-12-24
tags:
  - PhasOverlay
  - Web
  - Release
theme:
draft: false
---
 
Hi everyone, I hope you're all having a lovely December! I have pushed 1.4.1 for PhasOverlay Web which includes a bunch of UI improvements and just overall tweaks. I want to make sure web feels as good as possible to use. 1.4.0 was a big step in the right direction, but it still has a lot of room to get better, especially for people who aren't as high level in Phasmophobia. The changes are as listed below:

## Added
- You can install PhasOverlay Web like an app. On a phone, use Add to Home Screen in the browser's menu. On a PC, use the install icon in Chrome's or Edge's address bar.
- After your first visit, the site opens without a connection. Maps you've already opened work too.
- A running timer now shows its time in the browser tab, so you can see it from another tab. On laptops it also shows on the Timers tab while you're on Evidence.
- Phones and tablets show two short tips, once each: hold evidence or a ghost to rule it out, and swipe a ghost to hide it.
- Ctrl+Z undoes your last change, and Ctrl+Y redoes it. It works on evidence, filters, ghosts, 0 evidence answers, Game Settings, Blood Moon, Cursed Hunt and Reset Tracker, but not on timers or speed clicks. In a room it only undoes your own changes, and a reset can't be undone.
- A slim bar at the top with the PhasOverlay name, Theme, Setup, Privacy & Credits and PhasOverlay Desktop.
- Hover over a timer, modifier or filter to see when to use it. Works on Link and LOS Speedup too.
- Setup now opens on smaller windows and laptops, not just wide screens. Open it again with Setup at the top.
- Picking a map now sets Map Size, so the hunt timer is right. You can undo it, or still set Map Size yourself without opening the maps.
- Refreshing the page keeps your investigation, including running timers, Blood Moon and Cursed Hunt. 
- Your volume is remembered between visits.
- Reset Tracker now has an Undo on desktop.
- Hover over locked evidence to see why it's locked.
- Maps now has a Back to Ghosts button.
- The PhasOverlay Desktop page has a new look, with bigger pictures that show the overlay up close and much less text.
- Privacy & Credits now has its own button in the top bar on desktop, instead of being inside the PhasOverlay Desktop page.
- Phones and tablets now have Privacy & Credits at the bottom of the Evidence screen.
- Visits are now counted with GoatCounter, without cookies. The Privacy section explains what it records.

## Improved
- Most maps are bigger, on every screen size. The floor plan now fills the space instead of leaving an empty area around it.
- Zooming in on a map keeps the spot under your pointer in place.
- In smaller windows, the map key opens from a Key button instead of taking up half the space, and the map list is two maps wide.
- Phones held sideways have a lot more room. The bars are slimmer, evidence is four across, the footstep button sits beside the timers, and running timers no longer cover the map.
- Footstep speeds, Mark Ghost, Rule Out, the close buttons and the volume slider are easier to tap on phones and tablets.
- Text is larger on big monitors, from about 2560x1440.
- Blood Moon and Cursed Hunt are no longer cut off on the Timers tab on small laptops.
- The site does almost nothing while it's idle.
- Map photos only download once you open Maps.
- The page no longer jumps around while it loads on phones.
- Text on the ghost you've marked, the Timers tab, the LOS Speedup graph and the theme group counts is easier to read.
- In the ghost info window, long lists now fade at the bottom so you can tell there's more.
- Buttons are all written the same way now, like Reset Tracker instead of RESET TRACKER.
- The site works better with a screen reader or just a keyboard. Tabs switch with the arrow keys, and closing something puts you back where you were.
- The ghost info at the bottom of wide screens has a cleaner layout, with much less scrolling on a 1080p screen.
- That ghost info can now be closed with the X, Escape or by clicking the ghost again. Rule Out there has an Undo.
- Clicking a ghost near the bottom no longer hides it behind its own info.
- In a half-screen window, evidence and ghosts now sit side by side instead of the ghosts being pushed off the bottom.
- In very narrow windows, the ghost count stays on screen while you pick evidence.
- Setup now scrolls to what it's showing you. The Game Settings step was mostly off screen on some laptops.
- Setup now says what PhasOverlay does and what Link is for.
- The buttons at the top no longer run off the edge in smaller windows.
- The Link button now looks like the desktop app's. Its dot shows if you're connected, and it shows the room code and player count when you're in a room.
- Link now opens a small pop-up under the button instead of pushing the ghosts down. In a room, the players, Copy Link and Leave are in there too, so there's no extra bar above the ghosts.
- Game Settings no longer shows a long message when you're the host, which overlapped the Save button. Everyone else sees "Set by the host" beside the title.
- Rooms join as soon as you've typed the code on desktop. You can also paste a whole invite link.
- Timers are now rows with a progress bar, marked with when a Demon, standard ghost or Spirit can hunt. 
- Timers show their full length before you start them, instead of 0:00.
- The Tap to Speed box is smaller, with its reset next to the button on desktop and next to the title on phones.
- The footstep button sits higher on phones and tablets, so more of it shows on short screens.
- On phones and tablets, timers have a play or stop icon instead of "Tap to start" and "Tap to stop".
- Ghosts that match your tapped speed are easier to read.
- Ghosts with forced evidence no longer have a taller evidence tag and card than the others.
- The smallest text on desktop is bigger.
- The map labels and sizes, theme group names and most small labels on phones now use the same font as the rest of the site.
- Game Settings now always shows at the bottom of the left column. On most laptops it was cut off.
- Game Settings has more space around it and easier to read labels.
- On smaller laptop screens the left column is tighter, so all the evidence fits without scrolling.
- The 0 evidence questions now show in one list instead of a small scrolling box.
- If the ghost data can't load, it now says "no data" instead of "no matches".
- Error messages, and the tips on the LOS and MID-CHASE tags, are easier to understand.

## Changed
- Clicking another ghost's speed now plays it, even when it's the same speed as the one already playing. It used to stop the sound.
- At 0 evidence, ghost cards no longer underline forced evidence, since you don't get any.
- Wide screens no longer have a separate "Close map" button on the side. Back to Ghosts does the same thing.
- On wide screens, clicking a marked ghost again now unmarks it instead of ruling it out. Right-click still rules it out.
- The side map now uses the map's name as its heading, and the icon credits moved out of it so the map has more room. They're still in the full map view.
- Credits & Legal is clearer about what the license covers and who made what.
- "Get PhasOverlay" is now "PhasOverlay Desktop" in the top bar.
- Escape now closes Maps on desktop and keeps the map you picked. It used to unpick the map.
- Undo after Reset Tracker also brings back your 0 evidence answers.
- The license now says the map floor plans and solid possession icons are all rights reserved.
- The disclaimer is reworded: PhasOverlay never touches Phasmophobia's memory or files, and you trigger every timer and toggle yourself.


## Fixed
- Opening a friend's room link for the first time no longer shows Setup on top of the join question.
- Having the same room open in two tabs no longer makes them kick each other out over and over. The older tab stops and tells you why.
- Show Hidden brings back every ghost in a room. With a lot of them hidden, some used to stay hidden.
- Coming back after your last room has ended shows a short message instead of an error.
- The first sound you trigger is no longer silent.
- Waking your phone or laptop no longer plays several timer sounds at once.
- Without a connection, phones now say the ghost data couldn't load and show Retry. It used to look like it was loading forever.
- Escape now closes a photo on the side map before anything else, and you can open those photos with the keyboard.
- If a floor plan can't load, it now says so instead of "Not added yet".
- "Loading ghost data" is no longer red, which made it look like an error.




I hope you enjoy the changes, and if you have any issues with PhasOverlay whatsoever, feel free to email me at PhasOverlay@proton.me and I'll do my best to help! 
