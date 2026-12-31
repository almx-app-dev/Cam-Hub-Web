# The Live tab and the Full Screen Wall

Web page: https://cam-hub.almx.cc/guide/live.html

> The Live tab shows the enabled cameras of one device as a wall of live pictures. On this tab the quality of the wall is switched, single cameras are opened…

The Live tab shows the enabled cameras of one device as a wall of live pictures. On this tab the quality of the wall is switched, single cameras are opened, and the wall is extended to the Full Screen Wall. Cameras without a signal can be hidden from both walls. YouTube and Twitch streams appear on the walls like cameras.

## The Live tab

Path: Live tab at the bottom of the screen.

The tab shows one device at a time: a recorder with all of its enabled cameras, or one standalone camera. The title of the screen is the name of that device. To show cameras of different devices on one wall, use LiveView Mix; see [Chapter 8, “LiveView Mix”](https://cam-hub.almx.cc/guide/lvm.html).

- **Enabled cameras only**: cameras that are disabled never appear on this tab. They are enabled on the device page; see [“Camera options (long press)”](https://cam-hub.almx.cc/guide/devices.html#devices-menu).
- **Silent tiles**: the tiles of a wall play no sound, YouTube and Twitch tiles included. Sound is available in the single-camera view and in the full-screen viewer of a stream; see [“Snapshot, sound and quality”](https://cam-hub.almx.cc/guide/single.html#single-controls).
- **YouTube and Twitch**: a stream that was added as a device is shown as one tile with the player of the service. A tap on the tile opens the stream full screen; see [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/single.html#single-streams).
- **No refresh on this tab**: the camera list of a device is read from the device when its device page opens; see [“The device page”](https://cam-hub.almx.cc/guide/devices.html#devices-page).
- **Leaving the app**: when the app leaves the foreground, all streams stop. When the app returns, the tiles connect again.

### Opening the Live tab

1. Tap the Live tab at the bottom of the screen.
   **Check:** The screen shows the live pictures of the enabled cameras of one device. The title is the name of the device. As long as no other device has been selected, the first device of the Devices tab is shown.
   ![The Live tab: the list button and the name of the device at the top left, the SD button, the black-bar button and the full-screen button at the top right, and three live pictures below](https://cam-hub.almx.cc/guide/img/live-tab.jpg)
   The Live tab

| Control | Position | Function |
| --- | --- | --- |
| List button (Select Device) | Top left | Opens the list of devices, in the order of the Devices tab. The device on the wall is marked. |
| SD or HD | Top right, first | Switches the quality of the whole wall at once (Switch all cameras to HD or Switch all cameras to SD). The text on the button is the current quality. See [“SD and HD on a wall”](https://cam-hub.almx.cc/guide/live.html#live-quality). Not shown for a YouTube or Twitch stream. |
| Black-bar button | Top right, second | Cycles through Default, Enlarge to fill and Stretch to fill, as on the device page; see [“The device page”](https://cam-hub.almx.cc/guide/devices.html#devices-page). The change applies to this wall only and is not stored. Not shown for a YouTube or Twitch stream. |
| Full Screen Wall | Top right, third | Opens the Full Screen Wall; see [“The Full Screen Wall”](https://cam-hub.almx.cc/guide/live.html#live-wall). |

While no device has been added, the SD/HD button and the Full Screen Wall button are unavailable. The list button (Select Device) is unavailable as well, unless the LiveView Mix wall still holds a picture, a clock, a label or a control panel; in that case the button can be tapped, but its menu is empty. The black-bar button starts with the mode of Settings › Picture › Black bars. The Live tab reads that mode when the app starts, so a change in Settings reaches the Live tab at the next start of the app.

### Showing another device

1. Tap the list button (Select Device) in the top-left corner.
   **Check:** A menu lists all devices in the order of the Devices tab. The device that is shown is marked.
   ![The Live tab with the menu of devices open below the list button; the device on the wall is marked](https://cam-hub.almx.cc/guide/img/live-device-menu.jpg)
   The list of devices
2. Tap the name of the device.
   **Check:** The wall shows the enabled cameras of the selected device, and the title changes to its name. The choice is stored and is still valid after the app has been closed.

The device for the Live tab can also be chosen in Open on launch; see [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings). When the selected device is deleted, the wall shows the first device of the list.

### How the wall is arranged

| Screen | Pictures side by side |
| --- | --- |
| iPhone held upright | 1 |
| iPhone held sideways | 2 |
| iPad, in both orientations | 2 |

The tiles keep the 16:9 shape. When they do not fit on the screen, the wall scrolls vertically; the Live tab has no pages. The lower-left corner of each tile shows the number and the name of the camera. A device with only one enabled camera shows that camera over the whole area. Turning the device re-arranges the wall at once.

![The Live tab on an iPhone held sideways: the pictures are arranged in two columns](https://cam-hub.almx.cc/guide/img/live-tab-landscape.jpg)

The Live tab held sideways

### What a tile shows

| Tile | Meaning | Tapping the tile |
| --- | --- | --- |
| Live picture (a spinner while the connection is made) | The camera is enabled, within the plan and online. | Opens the single-camera view. |
| Failure message on a dark background | The stream could not be opened. Cam Hub tries again by itself at growing intervals. After a refused sign-in, an unsupported device or too many requests, it does not; the message then stays until the app returns to the foreground or the wall is opened again. | Opens the single-camera view. |
| Grey, with a crossed-out camera and No signal | The device reports that the camera has no signal. | Nothing happens. |
| Grey, with a pause symbol and Paused | The video of the camera was paused by hand on the device page; see [“Camera options (long press)”](https://cam-hub.almx.cc/guide/devices.html#devices-menu). To resume it, use the device page. | Opens the single-camera view. When the camera is beyond the plan, the plans page opens instead. When the device reports that the camera has no signal, nothing happens. |
| A darkened still picture with a crown and License limit reached. Live view unavailable. | The camera is enabled, but the plan does not cover it. A line above the tiles reads, for example, Your plan can play 2 cameras. The others show a still picture.; tapping it opens the plans page. See [“Cameras the plan does not cover”](https://cam-hub.almx.cc/guide/plans.html#plans-locked). | Opens the plans page with the reason. |
| The player of YouTube or Twitch, or the name of the stream with a message | A YouTube or Twitch stream, without sound and without the number and name label. The messages are listed in [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/single.html#single-streams). | Opens the stream full screen. |

### Opening a camera

1. Tap a tile that shows a live picture.
   **Check:** The single-camera view opens with the name of the camera as its title; see [Chapter 6, “Single-camera view”](https://cam-hub.almx.cc/guide/single.html). The back button returns to the Live tab. A tile of a YouTube or Twitch stream opens the stream full screen instead.
2. Tap a tile that shows License limit reached. Live view unavailable.
   **Check:** The plans page opens with a message at the top: Subscribe to an NVR plan to use this recorder in Cam Hub. for a camera of a recorder that the plan does not cover, You've reached the Free plan's limit of 2 enabled cameras. for a standalone camera on the Free plan, and You've reached your plan's limit of 8 enabled cameras. for a standalone camera while a plan is held; the number is the camera limit of that plan. Close the screen with Done.
   ![The Live tab with a tile that shows a darkened still picture, a crown and the text License limit reached. Live view unavailable. below two live pictures](https://cam-hub.almx.cc/guide/img/live-locked-tile.jpg)
   A tile that the plan does not cover

### When the tab is empty

- No device has been added: the screen shows No Devices and Add a device in the Devices tab first. See [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html).
- The device has no enabled camera: the screen shows No Enabled Cameras and Enable cameras on the device page. See [“Choosing which cameras show”](https://cam-hub.almx.cc/guide/devices.html#devices-choose). When Hide offline cameras hides every camera, the screen shows All cameras are hidden.

![The Live tab before any device is added, with the message No Devices](https://cam-hub.almx.cc/guide/img/live-empty.jpg)

The Live tab without devices

![The Live tab of a device without enabled cameras: the message No Enabled Cameras and the text Enable cameras on the device page.](https://cam-hub.almx.cc/guide/img/live-no-enabled.jpg)

The Live tab without enabled cameras

## SD and HD on a wall

SD is the lighter picture and HD the sharper one. The button at the top of the Live tab and the button on the Full Screen Wall switch all cameras of the wall together.

1. Tap the quality button at the top right of the Live tab (SD or HD).
   **Check:** The text on the button changes to the other quality, and the tiles connect again with the new quality.
   ![The Live tab after the quality button was tapped: the button at the top right reads HD, and the labels in the corners of the two live pictures end in HD](https://cam-hub.almx.cc/guide/img/live-quality-hd.jpg)
   The Live tab with HD selected
2. Tap the button again.
   **Check:** The wall returns to the first quality.

- **Starting quality**: Settings › Default quality › Multiple cameras (SD unless changed). A change in Settings reaches the Live tab at once, until the button has been tapped on the Live tab; from then on the wall keeps that choice until the app is closed. The Full Screen Wall starts with the setting every time it opens.
- **Not stored**: a quality chosen with the button is never saved.
- **One stream per camera**: some devices provide only one stream for a camera. For those, SD and HD show the same picture.
- **Close-up**: the close-up of a camera in the Full Screen Wall uses Single camera and has no switch; see [“The full-screen wall of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-fullwall).
- For the quality on all other screens, see [“SD and HD on device screens”](https://cam-hub.almx.cc/guide/devices.html#devices-quality); for the settings, see [“Default quality”](https://cam-hub.almx.cc/guide/settings.html#settings-quality).

## The Full Screen Wall

The Full Screen Wall shows all enabled cameras of the device edge to edge on a black background. The status bar is hidden, and the picture reaches the edges of the screen as set by Edge-to-edge video; see [“Picture: black bars and edge-to-edge”](https://cam-hub.almx.cc/guide/settings.html#settings-picture). The wall opens from the Live tab and from the device page; for the device page, see [“The full-screen wall of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-fullwall).

### Opening the wall

1. Tap the Full Screen Wall button (diagonal arrows) at the top right of the Live tab.
   **Check:** The wall covers the screen. At the top, the close button is on the left and the buttons for the quality, the layout and the black bars are on the right. The buttons are round or capsule-shaped with a white ring, so that they stay visible on any picture. For a YouTube or Twitch stream, only the close button and the layout button are shown. When the device has no enabled camera, the screen shows No Enabled Cameras. The wall starts below this row, and a wall that is shorter than the screen is centered. On an iPhone held sideways, the buttons stand in a column at the right edge instead: the close button at the top, the others at the bottom. The wall then uses the full height beside them.
   ![The Full Screen Wall of a recorder with the close button at the top left and, at the top right, the SD button, the layout button and the black-bar button](https://cam-hub.almx.cc/guide/img/fullwall-controls.jpg)
   The Full Screen Wall and its buttons

### How the wall is arranged

| Screen | Arrangement | Moving through the cameras |
| --- | --- | --- |
| Held upright | The tiles keep the 16:9 shape and are stacked in rows of two, or in rows of one after a tap on Layout. | Scroll vertically. There are no pages and no dots. |
| Held sideways | The tiles are sized so that the rows fill the height of the screen. With two tiles per row, a page holds four cameras on an iPhone; with one tile per row, one camera. | Swipe sideways between pages. When there is more than one page, dots at the bottom show the current page. |
| One enabled camera | The camera fills the whole screen. | None. |

The same rule applies to an iPad: it follows the shape of the screen. Turning the device while the wall is open re-arranges the wall at once.

1. Turn the iPhone sideways. Prerequisite: the rotation lock is off, and the device has more than four enabled cameras.
   **Check:** The tiles fill the height of the screen, and the wall divides into pages. Dots at the bottom of the screen show the number of pages.
   ![The Full Screen Wall held sideways: four live pictures in two rows, a column of buttons at the right edge with the close button at the top, and page dots at the bottom](https://cam-hub.almx.cc/guide/img/live-fullscreen-wall.jpg)
   The Full Screen Wall held sideways
2. Swipe to the left, then to the right.
   **Check:** The next page is shown, and then the previous page. The dots follow.

### The buttons of the wall

| Button | Function | Stored |
| --- | --- | --- |
| Close (top left; on an iPhone held sideways, at the top of the column of buttons) | Closes the wall. | No. |
| SD or HD | Switches the quality of all cameras at once; see [“SD and HD on a wall”](https://cam-hub.almx.cc/guide/live.html#live-quality). Not shown for a YouTube or Twitch stream. | No. The wall starts with Multiple cameras. |
| Layout | Switches between two tiles per row (the starting value) and one tile per row. The symbol shows the arrangement that the next tap selects. | Yes. The Full Screen Wall of the device page uses the same choice. |
| Black-bar button | Cycles through Default, Enlarge to fill and Stretch to fill. Not shown for a YouTube or Twitch stream. | No. The wall starts with Black bars from Settings. |

### Changing the number of tiles per row

1. Tap Layout at the top right of the wall.
   **Check:** The tiles are arranged one per row or two per row, and the symbol of the button changes. The next time the wall opens, it uses the same arrangement.

### Opening a camera and closing the wall

1. Tap a tile that shows a live picture.
   **Check:** A close-up of the camera opens over the wall, with Back and the name of the camera at the top. Its zoom, speaker, camera control and recordings are described in [“The full-screen wall of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-fullwall). The other cameras of the wall pause while the close-up is open. A tile with a still picture of a camera beyond the plan opens the plans page, a tile with No signal does nothing, and a tile of a YouTube or Twitch stream opens the stream full screen (see [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/single.html#single-streams)).
2. Tap Close (the cross at the top of the wall).
   **Check:** The Live tab is shown again.

## Hiding cameras without signal

The setting Hide offline cameras removes cameras without a signal from the Live tab and from the Full Screen Wall. It is off by default. The device page still lists every camera and shows the cameras without a signal in grey; see [“What a thumbnail shows”](https://cam-hub.almx.cc/guide/devices.html#devices-states). LiveView Mix walls are not affected: a slot without a signal keeps a plate with No signal. This section describes iPhone and iPad. On Apple TV, the setting also applies to the device page and to the camera preview of the LiveView Mix tab; see [“The Settings tab”](https://cam-hub.almx.cc/guide/appletv.html#appletv-settings).

1. Tap the Settings tab, then scroll to Hide offline cameras. The row is in its own section below Picture.
   **Check:** The switch is off. The text below the row reads Cameras with no signal are hidden from the live walls. The device page still lists them, grayed out.
   ![The settings page: the rows Black bars and Edge-to-edge video, the switch Hide offline cameras, and below them the LiveView Mix section with Open on launch](https://cam-hub.almx.cc/guide/img/settings-2.jpg)
   The switch Hide offline cameras in the settings
2. Turn on Hide offline cameras.
   **Check:** The switch is on. All cameras are checked again.
3. Tap the Live tab.
   **Check:** Cameras without a signal no longer appear on the wall. If all cameras on the device are hidden, the screen shows All cameras are hidden.

- **Which cameras are hidden**: cameras that the device reports as having no signal, and cameras whose stream could not be opened twice in a row. Cam Hub tries once more before a camera is hidden.
- **When a hidden camera returns**: a hidden camera is not tried again until the app returns to the foreground, until the switch is turned off and on again, or until new credentials or a changed HTTPS setting are saved for its device (see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials) and [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https)). The camera is then tried once more: it stays on the wall when it shows a picture, and it is hidden again when it fails again. A camera that the device reports as having no signal returns when the device reports a signal again; the report is updated when the device page reads the camera list, and about every 5 minutes while Cam Hub is open.
- **Where it applies**: to the Live tab and to the Full Screen Wall, including the Full Screen Wall of the device page. The setting is part of the backup of the app settings and is reset by Restore Default Settings; see [“Reset: defaults, delete all data, delete iCloud backup”](https://cam-hub.almx.cc/guide/settings.html#settings-reset).
