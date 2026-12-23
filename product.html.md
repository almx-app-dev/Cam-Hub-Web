# Explore Cam Hub.Feature by feature.

Web page: https://cam-hub.almx.cc/product.html

> Explore Cam Hub camera connections, LiveView Mix, recording playback, Apple TV monitoring, encrypted setup transfer, and HTTP webhook controls.

Use the same entry points and controls you see in the app. Jump directly to device setup, LiveView Mix, playback, transfer, or app behaviour.

[Read the operation manual](https://cam-hub.almx.cc/guide.html)

## Devices and cameras

Connect the equipment first, then decide which cameras belong on your monitoring screens.

![Cam Hub: Devices and cameras](https://cam-hub.almx.cc/assets/app-add-device.jpg)

ADD DEVICE

![Cam Hub: Devices and cameras](https://cam-hub.almx.cc/assets/app-channels.jpg)

CAMERA MANAGEMENT

01.01

### Prepare connection details

1. Open Devices, tap Add Device, and enter the Add Device screen.
2. Name is optional. IP address or hostname and Username are required. Under Advanced, HTTP Port defaults to 80 and RTSP Port to 554; change them only when the equipment uses other ports.
3. Enter Password and tap Add. The app displays Connecting to device and distinguishes connection, credential, and unsupported-equipment errors when the attempt fails; it also lists the open ports it found at the address.
4. If you don't know the address, tap Scan in the Tools tab: Cam Hub lists the cameras and recorders that answer on your network, names what it can identify, and fills in the Add Device form for you.
5. Where available, Add Device also takes a YouTube live stream or channel, or a Twitch channel. It plays beside your cameras in the service's own player and never counts toward a plan.
6. Connect only to equipment and accounts that you own, manage, or are explicitly authorized to use.

01.02

### Auto-detect, ONVIF, and HTTPS

1. Normally leave Connect using (under Advanced) on Auto-detect. Cam Hub checks which ports answer, then tries the built-in brand protocols, ONVIF, and the RTSP stream paths of many brands by itself.
2. If the equipment is not found, or you want a particular protocol, choose ONVIF, RTSP, or the brand in the Connect using list, which has a search field, and add it again.
3. You may need to enable ONVIF, create an ONVIF account with viewing permission, and enable RTSP in the equipment settings. Compatibility reference contains connection notes.
4. For equipment whose web page uses HTTPS, turn on Use HTTPS under Advanced. Cam Hub trusts the certificate the equipment presents and will not connect to a different one later (a renewed certificate from a public certificate authority still works). Equipment that is already added switches to HTTPS from its page.

01.03

### Organize cameras

1. After the equipment is added, tap it in Devices to open its page. Cameras lists the cameras reported by that equipment.
2. Enable the cameras you want to view and disable unused ones. Cameras of a recorder can also use Pause Video to stop streaming instead of merely hiding the tile.
3. Offline cameras stay in the Devices list in a dimmed state. When Hide offline cameras is enabled, they do not appear on live monitoring walls.

01.04

### Review and update equipment

1. The information card at the top of the device page shows the model, address, ports, serial number, firmware, and number of cameras; the arrow beside it hides or shows the details.
2. The pencil at the upper right renames the equipment, changes its user name and password with Edit Credentials (its cameras and wall places stay as they are), and turns HTTPS on or off. Pull down to refresh the camera list.
3. The black-bars control cycles Default, Enlarge to fill, and Stretch to fill for the current view only. The Full Screen Wall control opens that equipment's camera wall.

01.05

### Disk Health

1. Recorders and NAS units that report their disks show a Disk Health row on the device page. An orange or red symbol on the row repeats the worst disk verdict of the last reading.
2. Each disk shows a verdict (Healthy, Needs attention, or Failing), its status, capacity, temperature, power-on time, and S.M.A.R.T. details. Temperatures use the unit set on your iPhone or iPad.
3. A NAS shares its disk health over SNMP, which Set Up SNMP configures once; its page then also shows volumes, CPU, memory, network ports, and disk activity. Cam Hub only reads this information and changes nothing on the equipment.

01.06

### iPhone or iPad as a camera

1. In the Tools tab, tap This Device as a Camera, set a camera name, a username and a password, and tap Start Camera: the iPhone or iPad becomes a camera with picture and sound.
2. Other devices on the same Wi-Fi network find it in Tools → Cam Hub Cameras and add it. They find it by its name, so it keeps working when its address changes.
3. Camera mode is offered on iPhone and iPad only; a Mac and Apple TV can watch such a camera but cannot become one. It is new and still being tested. A camera added this way counts toward the plan like any other camera.

## LiveView Mix monitoring wall

Place cameras of different brands and recorders on one screen, then tune the density for the display you use.

![Cam Hub: LiveView Mix monitoring wall](https://cam-hub.almx.cc/assets/app-liveview.jpg)

LIVEVIEW MIX

![Cam Hub: LiveView Mix monitoring wall](https://cam-hub.almx.cc/assets/app-layouts.jpg)

17 FULL-SCREEN LAYOUTS

02.01

### Choose cameras for LiveView Mix

1. In the LiveView Mix tab, tap Choose Cameras, or go to Settings → LiveView Mix.
2. Select cameras under each equipment section. Each camera can use SD or HD independently, and All SD or All HD applies one quality to the complete selection.
3. The tab shows a scrollable preview whose columns and rows you can set with Arrangement below it. Tap Full screen to see the wall in its chosen layout.

02.02

### 17 layouts, or draw your own

1. Uniform grids: 2×2, 2×3, 3×3, 3×4, 4×4, 5×4, 6×4, 5×5, 7×4, 6×5, 6×6, and 7×7.
2. Focus layouts: 1+3, 1+5, 1+7, 1+21, and 1+27. The first camera occupies the largest primary tile.
3. With Draw a custom layout, choose 2 to 8 rows and columns and drag across cells to merge them into larger tiles, so the important cameras get big tiles. Layouts with more than 16 tiles are best viewed on iPad or Apple TV.

02.03

### Arrange the wall

1. Open Adjust the Layout → Arrange the wall from the LiveView Mix tab. The canvas shows each wall page as it will look.
2. Drag a tile onto another to swap them, or onto an empty tile to move it there. Any tile can be filled; the tiles before it don't need to be filled first.
3. Tap an empty tile to put a camera there, to move another tile into it (even from another wall page), or to fill it with a picture, control panel, clock, or label.

02.04

### Portrait page and two canvases

1. Turn on Portrait page in Settings for a second wall that shows while the phone is upright, with its own cameras, layout, panels, and watermark. On iPad it shows while the screen is taller than wide.
2. The tab and the full-screen wall swap between the landscape and portrait page as the device turns. While the portrait page is off, an upright phone shows the landscape wall turned sideways.
3. Control panels, clocks, labels, and pictures can be copied from one page to the other instead of being built again.
4. On iPhone Duo, Two canvases splits LiveView Mix at the hinge into an upper and a lower canvas while the phone is half folded, each with its own cameras and control panels.

02.05

### Three video fill modes

1. Default preserves the complete image and adds black bars when the aspect ratios differ.
2. Enlarge to fill preserves the aspect ratio and enlarges the picture to fill the tile, trimming the edges that extend beyond it.
3. Stretch to fill fills the tile without cropping but may widen or compress the image. Settings → Black bars sets the starting mode for device screens; each LiveView Mix wall has its own Black bars on this wall under Adjust the Layout.
4. Settings → Edge-to-edge video (on by default) lets full-screen video reach into the Dynamic Island area and the rounded corners; turn it off to keep the picture clear of them.

02.06

### Custom watermarks

1. Open Watermark, enable Show watermark, and choose Device name, Camera name, or IP address.
2. Adjust position, opacity, colour, text size, and the System, Rounded, Monospaced, or Serif font.
3. Legibility offers Shadow, Outline, Backdrop, or None. Use the light and dark previews to confirm that the watermark remains readable on day and night footage.

02.07

### Pictures, clocks, labels, and controls

1. In Arrange the wall, tap an empty tile, choose Picture, control panel, clock or label…, and pick Empty, Image, Control, Clock, or Label under Shows.
2. Image can use a photo or a new picture. Clock can show the date, seconds, and 12- or 24-hour time. Label supports custom text, an SF Symbol, and colour.
3. Control creates HTTP Webhook buttons from the Gate / Shutter, Garage Door, Light, Door Lock, Curtain / Blind, Scene / Automation, Alarm / Siren, Fan, Smart Plug, Air Conditioner, and Custom templates. Sensitive actions such as opening a gate or a door lock can require confirmation.
4. Supported image and slot settings can move with an encrypted backup. You remain responsible for creating and securing every webhook endpoint.

## Live viewing and recording playback

Single-camera viewing can prioritize clarity and interaction; multi-camera walls can prioritize device load and bandwidth.

![Cam Hub: Live viewing and recording playback](https://cam-hub.almx.cc/assets/app-playback.jpg)

LIVE & PLAYBACK

**!**

Availability notice: live streaming, snapshots, main/sub-stream selection, recording search, Continuous/Events classification, timeline seeking, and playback all depend on the capabilities actually reported by the camera or recorder and the permissions granted to the signed-in equipment account.

03.01

### Single and multi-camera quality

1. Go to Settings → Default quality and set separate HD or SD defaults for Single camera and Multiple cameras. These defaults apply to device screens only: the device page and Live walls, a device's full-screen wall, and a single camera opened from a device.
2. When the equipment reports main- and sub-stream switching, the single-camera control bar displays SD and HD choices.
3. LiveView Mix does not use these defaults: its multi-camera wall plays each camera at the quality assigned to it in the camera list, one by one or with All SD or All HD. Lower quality often reduces network and device load when many tiles play at once.
4. Opening a single camera from LiveView Mix, full screen or close-up, always starts in HD. The on-screen SD/HD button switches for that viewing only and changes no setting.

03.02

### Zoom and landscape viewing

1. Pinch to zoom in the single-camera view, then drag the enlarged picture to inspect another area.
2. Double-tap to jump to 2.5× zoom, and double-tap again to return to the complete picture.
3. Rotate the device to landscape to hide the navigation, controls, and tab bar so the video can use as much of the display as possible.

03.03

### PTZ control and two-way talk

1. On a PTZ camera, tap the round button at the lower right of the picture to open the pad: hold an arrow to turn the camera, use plus and minus to zoom, and the star for saved positions.
2. Where the camera supports it, 3D positioning lets you tap a spot to turn the camera toward it, or draw a box to zoom straight into that area.
3. On a standalone camera with a speaker, hold Talk to speak and release it to listen, like a walkie-talkie. Cam Hub asks for microphone access the first time.

03.04

### Picture in Picture and detections

1. On an iPhone or iPad that supports it, the Picture in Picture button in the navigation bar of the single-camera view keeps the live picture playing in a small window over other apps. With Settings → Picture in Picture when leaving on, it starts by itself when you leave the app.
2. A camera added by itself through ONVIF that reports its own detections shows Motion detected or Person detected over the live picture while its view is open; when it has no recordings to list, Recent detections lists the latest ones.
3. Cam Hub reads what the camera itself detects; it does not analyse the picture and sends no notifications. Cameras of a recorder show no detections.

03.05

### Snapshots and sharing

1. Tap Snapshot in the single-camera control bar to ask the equipment for its current image.
2. After the image arrives, Cam Hub opens a preview. Tap Share to send it or save it to Photos.
3. Tap the red record button beside Snapshot to record what the view shows, live or from a recording, for up to 10 minutes. When you stop, Cam Hub shows the clip so you can share it or save it to Photos.
4. A snapshot or clip may contain people, voices, addresses, timestamps, or other sensitive information. Check it, the recipient, and local requirements before sending it.

03.06

### Date, timeline, and recording types

1. Choose a date below the camera view. On equipment that keeps a daily index, the Recording calendar marks the days that have video.
2. Recordings can switch between Continuous and Events. Drag or zoom the timeline until the centre cursor reaches the desired time, or select a segment from the list.
3. Playback displays PLAYBACK and the equipment time. Tap Back to Live to return to the live stream. Some equipment downloads a clip before opening it in the system player.

## Encrypted backup and camera sharing

iCloud backups need no PIN, and you can keep several named ones. A sharing code can stay open or be locked with a six-digit PIN or a password.

![Cam Hub: Encrypted backup and camera sharing](https://cam-hub.almx.cc/assets/app-backup.jpg)

ENCRYPTED ICLOUD BACKUP

04.01

### Local password protection

1. After equipment is added, its password is stored in Apple Keychain. The equipment name, address, ports, cameras, and app settings remain in device data.
2. Cam Hub uses this information only for connections, recording searches, snapshots, backups, and transfers that you request.
3. Delete All Data removes local equipment data and saved passwords. Removing the app can also make configuration that was never backed up unrecoverable.

04.02

### Several named iCloud backups

1. Go to Settings → Back Up to iCloud, choose My Backup (for iPhone and iPad) or Apple TV at the top of the page, enter a name if you like, and tap Back Up Now. No PIN is needed.
2. The backup includes supported equipment, credentials, cameras, LiveView Mix, and app settings. Cam Hub encrypts it before saving it to your private iCloud.
3. Each new backup is kept beside the earlier ones, newest first, and can be renamed or deleted with a swipe. The Apple TV destination keeps one copy.

04.03

### Restore from iCloud

1. Open Settings → Restore from iCloud, choose a backup under Choose a Backup, and tap Restore. iPhone, iPad, and Apple TV do not require PIN verification.
2. Use the same app version when possible and confirm that the Apple Account containing the backup is signed in. Backups from an older version may need to be recreated before they appear.
3. Restore is subject to the current plan limits. Afterwards, verify every equipment address, camera, and LiveView Mix against the current network.

04.04

### Share cameras with a PIN or a password

1. In Settings, open Export Cameras (in the Share Cameras section), tick the devices, and create an encrypted sharing code. Include app settings adds your LiveView Mix pages and control panels; the recipient decides whether to use them.
2. Leave the code open, turn on Lock with a PIN for six digits, or also turn on Complex encryption for a password of at least 8 characters. Whoever imports the code must enter that PIN or password.
3. The import includes equipment and credentials and is subject to destination plan limits. Send the PIN or password separately from the code, and only to a trusted recipient; never post them in a public chat, ticket, or website.

## Display, streaming, and data controls

Tune app behaviour for your network and device, and handle preferences, local data, and iCloud backup separately when resetting.

![Cam Hub: Display, streaming, and data controls](https://cam-hub.almx.cc/assets/app-settings.jpg)

APP SETTINGS

05.01

### Hide offline cameras

1. Enable Settings → Hide offline cameras to remove cameras with no signal from Live and live monitoring walls.
2. They remain in the Devices list in a dimmed state, so they are not mistaken for deleted cameras and can reappear when their signal returns.

05.02

### Keep cameras connected between pages

1. Go to Settings → LiveView Mix and find Keep cameras connected between pages under Paging; it matters most for equipment that takes longer to reconnect.
2. When enabled, cameras remain connected after scrolling away and resume faster when revisited. This continuously uses network, power, and system resources, so leave it off when immediate resume is not needed.

05.03

### Choose what opens on launch

1. Go to Settings → Open on launch, in the LiveView Mix section.
2. Last viewed returns to the previous selection, LiveView Mix opens the cross-equipment wall, LiveView Mix Full Screen opens that wall full screen, and an individual equipment entry opens that device.
3. If the selected equipment has been deleted or LiveView Mix has not been configured, the app returns to an available screen instead of preserving an invalid destination.

05.04

### Plans and visible cameras

1. Settings → Plans shows how many cameras and recorders can be used now: the free allowance, the one-time purchase, or your subscriptions.
2. When the plan allows fewer cameras than your devices have, Choose which cameras to show decides which cameras are used. A camera the plan does not cover shows only a still picture with License limit reached. Live view unavailable. When both kinds of subscription are unlimited, the row is hidden.
3. Purchases and Restore Purchases follow the status provided by Apple. A plan does not change the protocols, permissions, or playback features supplied by the camera itself.

05.05

### Reset and delete separately

1. Restore Default Settings resets language, quality, LiveView Mix, and other preferences while keeping added equipment.
2. Delete All Data removes local equipment, cameras, and Keychain passwords. It does not affect iCloud backups or subscriptions.
3. Delete iCloud Backup removes every encrypted cloud backup, the Apple TV copy included, without changing equipment and settings on the current device. To delete a single backup, swipe it in the backup list instead.
4. Before an irreversible deletion, confirm that iCloud has synchronized and that the backup version can be restored on the destination device.

05.06

### Contact the development team

1. On iPhone and iPad, Contact the Development Team, the last row of Settings, starts an email about equipment that doesn't work as it should, or about a feature of your equipment that Cam Hub doesn't offer yet.
2. Write in whichever language you prefer. Include the brand, model, and firmware version, but never a camera password, sharing code, or PIN.

## Apple TV, Apple Watch, and webhook controls

Move the monitoring wall to the television, add HTTP control buttons that connect to endpoints you manage, and press them on Apple Watch too.

![Cam Hub: Apple TV, Apple Watch, and webhook controls](https://cam-hub.almx.cc/assets/app-apple-tv.jpg)

APPLE TV LIVEVIEW MIX

**!**

Security notice: webhook buttons call the network endpoints you specify. Cam Hub does not validate the security of endpoints, access controls, locks, alarms, or other physical equipment. Restrict endpoint permissions, protect credentials, and require confirmation for hard-to-reverse actions.

06.01

### Monitor on Apple TV

1. The tvOS app includes LiveView Mix, per-equipment camera walls, full-screen single-camera viewing, and a recording timeline, all designed for focus-based Siri Remote navigation.
2. Dense layouts are well suited to a large display. Cameras and webhook buttons can be selected directly on the monitoring wall without leaving the current view first.
3. Live streaming, playback, main/sub-stream selection, and camera features still depend on the capabilities reported by the equipment, account permissions, codec, and network conditions.

06.02

### Transfer setup from iPhone or iPad

1. On iPhone or iPad, open Settings → Back Up to iCloud, choose Apple TV as the destination, and create a dedicated encrypted backup without setting a PIN.
2. Sign in to the same Apple Account on Apple TV, open Restore from iCloud, select the backup, and restore it directly.
3. Apple TV restores only the dedicated Apple TV backup. Afterwards, verify equipment addresses, cameras, and LiveView Mix against the television's current network.

06.03

### Build a webhook control panel

1. In the LiveView Mix tab, open Adjust the Layout → Arrange the wall, tap an empty tile, and set Shows to Control.
2. Choose the Gate / Shutter, Garage Door, Light, Door Lock, Curtain / Blind, Scene / Automation, Alarm / Siren, Fan, Smart Plug, Air Conditioner, or Custom template. Every button can have its own icon, label, and Confirm before firing setting; the panel has its own title and colour.
3. Each button can send GET, POST, PUT, or DELETE to an HTTP or HTTPS endpoint you specify, with optional headers, Content-Type, and JSON body.

06.04

### Run controls from the monitoring wall

1. Tap a button on iPhone or iPad. On Apple TV, move focus with the remote and press to run it. The panel reports sending, success, or failure in place.
2. Use confirmation for gates, door locks, alarms, and other hard-to-reverse actions, and expose only narrowly scoped endpoints for the required purpose.
3. Supported control-panel settings move with encrypted backups. You remain responsible for webhook endpoints, credentials, network access, and the safety of connected physical equipment.

06.05

### Buttons on Apple Watch

1. Cam Hub on Apple Watch lists the buttons of the control panels set up on the paired iPhone, grouped under the panel titles, and fires one with a tap. It shows no video.
2. The iPhone keeps the list up to date and the watch keeps its own copy, so the list opens even when the iPhone app isn't running. Panels outside your plan don't appear.

## Plans and limits

Cam Hub includes a free allowance. A one-time purchase raises it for good; camera plans and NVR plans each set one limit.

| Plan | How it is paid | What can be used |
| --- | --- | --- |
| Free | Nothing to pay | Up to 2 cameras in the whole app (standalone cameras and cameras on a recorder count together) and up to 1 recorder. |
| Lifetime: 6 cameras and 2 recorders | Once, for good | Up to 6 cameras in total, cameras connected to the recorders included, and up to 2 recorders. It replaces the free allowance. |
| Camera plans | Yearly | Use up to 8 (Cam Home), 16 (Cam Plus) or unlimited (Cam Max) standalone cameras. |
| NVR plans | Monthly | Use up to 2 (NVR Starter), 4 (NVR Pro) or unlimited (NVR Max) recorders, with every camera connected to them. |

07.01

### Never added together

Camera plans set the limit for standalone cameras and NVR plans the limit for recorders; the one-time purchase covers only what no subscription covers. A camera plan and the one-time purchase: 2 recorders with up to 6 cameras on them in total. An NVR plan and the one-time purchase: 6 standalone cameras. With both kinds of subscription, the one-time purchase changes nothing. For example, Cam Home with the one-time purchase allows 8 standalone cameras, not 14. Prices are shown on the plans page of the app.

07.02

### Example

With Cam Plus and NVR Pro: every camera of 4 recorders and up to 16 standalone cameras.

07.03

### Cameras beyond the plan

A camera that is switched on but not covered by the plan stays on the device page and the walls, but shows only a still picture with License limit reached. Live view unavailable. It plays no live video and no recordings; devices and settings are kept. When a subscription ends, what it covered falls back to the one-time purchase if you own it, otherwise to the free allowance.

[See the full rules and more examples in the manual](https://cam-hub.almx.cc/guide/plans.html)

[Find the plan that covers your cameras with the license calculator](https://cam-hub.almx.cc/guide/plans.html#plans-calculator)

Cam Hub does not bypass equipment access controls. Features vary by model, firmware, protocol implementation, account permissions, codec, and network conditions.
