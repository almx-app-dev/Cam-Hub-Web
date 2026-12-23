# The tabs and basic behaviour

Web page: https://cam-hub.almx.cc/guide/tour.html

> The app has five tabs, on an iPhone at the bottom of the screen, from left to right: LiveView Mix, Live, Devices, Tools and Settings.

The app has five tabs, on an iPhone at the bottom of the screen, from left to right: LiveView Mix, Live, Devices, Tools and Settings. This chapter describes the purpose of each tab, how the app starts and behaves, and how it uses the displays of an iPhone Duo.

## The tabs at a glance

| Tab | Purpose | Details |
| --- | --- | --- |
| LiveView Mix | Places cameras from different devices on one wall, with optional clocks, pictures and control buttons. | [Chapter 8, “LiveView Mix”](https://cam-hub.almx.cc/guide/lvm.html) |
| Live | Shows the live wall with all enabled cameras of one device. | [Chapter 5, “The Live tab and the Full Screen Wall”](https://cam-hub.almx.cc/guide/live.html) |
| Devices | Adds and manages devices. Opening a device shows its cameras. Where they are offered, YouTube live streams and Twitch channels are added here as cameras too. | [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html), [Chapter 4, “The Devices tab and cameras”](https://cam-hub.almx.cc/guide/devices.html), [“Adding YouTube live streams and Twitch channels”](https://cam-hub.almx.cc/guide/add.html#add-streams) |
| Tools | A menu of tools: the network scan that finds cameras and recorders, camera mode for using an iPhone or iPad as a camera, Home Screen widgets and, depending on the region and the language setting, a speedometer with compass. | [Chapter 12, “The Tools tab”](https://cam-hub.almx.cc/guide/tools.html), [“Finding devices with the network scan”](https://cam-hub.almx.cc/guide/add.html#add-scan) |
| Settings | Plans, default quality, picture, LiveView Mix, backup and restore, sharing cameras, language, reset, the legal pages, the version, a link to this manual and a row that starts an email to the development team. | [Chapter 13, “Settings”](https://cam-hub.almx.cc/guide/settings.html) |

![The tab bar at the bottom of the screen with its five tabs from left to right: LiveView Mix, Live, Devices, Tools and Settings. The Live tab is selected.](https://cam-hub.almx.cc/guide/img/tour-tabbar.jpg)

The tab bar with its five tabs

On an iPad, the tab bar is at the top of the screen. When the names of all five tabs do not fit there, for example in a narrow window, with larger text or in a language with longer names, the last tab is called More instead: it holds Tools and Settings, and at the largest text sizes Devices as well. Everything else stays the same; where this manual says to tap one of these tabs, tap More first.

Near the end of the Settings tab, the row User Manual opens this manual on the Cam Hub website. The last row, Contact the Development Team, starts an email to the development team; see [“Contacting the development team”](https://cam-hub.almx.cc/guide/settings.html#settings-contact). Beyond the iPhone and the iPad, Cam Hub runs on Apple TV, see [Chapter 14, “Apple TV”](https://cam-hub.almx.cc/guide/appletv.html), and an Apple Watch app sends the requests of the LiveView Mix control-panel buttons from the wrist, see [“Buttons on Apple Watch”](https://cam-hub.almx.cc/guide/webhook.html#webhook-watch).

## What opens when the app starts

The app always starts on the LiveView Mix tab. It does not return to the tab that was open when the app was last closed. To start on the live wall of one device, or directly on the full-screen LiveView Mix wall, change Open on launch in the Settings tab; see [“LiveView Mix, its pages and Open on launch”](https://cam-hub.almx.cc/guide/settings.html#settings-lvm).

## Appearance and language

The app uses a dark appearance only; there is no light or dark setting. The language follows the system language by default and can be changed in Settings to one of eleven languages: English, Traditional Chinese, Simplified Chinese, Japanese, Korean, Arabic, German, Spanish, Spanish (Mexico), French and Slovenian. The row that chooses it is always labelled in English, and in Arabic the screens are laid out from right to left. See [“Language”](https://cam-hub.almx.cc/guide/settings.html#settings-language).

## Turning the device

The app does not lock the screen orientation. On an iPhone it works upright and in both landscape orientations; on an iPad it works in all four orientations. The full-screen wall lays itself out again when the shape of the screen changes; see [“The full-screen wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-wall). How the app follows the folding of an iPhone Duo is described in the next section.

## iPhone Duo

On iPhone Duo, Cam Hub uses the outer display while the phone is closed and the larger inner display while it is open. The screens lay themselves out again whenever the phone is folded, unfolded or turned.

| How the phone is held | What the app shows | Details |
| --- | --- | --- |
| Closed (outer display) | The same screens as on other iPhones. | — |
| Open flat (inner display) | The camera walls of the Live tab and of the device pages show two columns, as on an iPad. The full-screen LiveView Mix wall fills the whole inner display. A camera can open in a window of its own with Open in New Window, so that one window keeps a wall and another the camera with its recordings. | [“A camera in a window of its own”](https://cam-hub.almx.cc/guide/single.html#single-window) |
| Half-folded, hinge across the screen | The camera page puts the picture on the upper half and the controls, the recordings and the PTZ pad on the lower half. With Two canvases switched on in Settings, LiveView Mix is cut at the hinge into an upper and a lower canvas, each with its own cameras and control panels. | [“The view on a folded iPhone Duo”](https://cam-hub.almx.cc/guide/single.html#single-duo), [“Two canvases on iPhone Duo”](https://cam-hub.almx.cc/guide/lvm.html#lvm-canvases) |
| Half-folded, held upright like a book | For a camera with recording playback, the camera page shows the live picture on one half and the same camera at the same time of day yesterday on the other. The device page shows its camera wall on one half and the camera that was tapped on the other. | [“The view on a folded iPhone Duo”](https://cam-hub.almx.cc/guide/single.html#single-duo) |

The Two canvases switch appears only on iPhone Duo. Opened flat or closed, the phone shows one LiveView Mix wall again.

![iPhone Duo opened flat and turned sideways: the Live tab shows the three cameras of NVR 1 in two columns, with the tab bar standing at the right edge](https://cam-hub.almx.cc/guide/img/duo-open-flat.png)

Opened flat: two columns, as on an iPad

## Screen, background and notifications

While live or recorded video is on the screen, the display does not switch itself off. Live video can continue in Picture in Picture, with sound when enabled. Other streams stop in the background, and talking ends. When the app returns, the tiles connect again and a recording that was playing resumes where it stopped. The app sends no notifications and asks for no notification permission.
