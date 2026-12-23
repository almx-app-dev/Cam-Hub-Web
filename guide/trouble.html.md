# Troubleshooting

Web page: https://cam-hub.almx.cc/guide/trouble.html

> This chapter lists, by symptom, what the empty screens, messages, permission requests and notices of Cam Hub mean, the likely cause and what to do.

This chapter lists, by symptom, what the empty screens, messages, permission requests and notices of Cam Hub mean, the likely cause and what to do. Connection failures while adding a device are covered in [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed) and are not repeated here.

## Where to start

Most connection symptoms trace back to one of four causes. Check them in this order before reading the sections below.

1. The iPhone or iPad is on the same Wi-Fi network as the device. A guest network, a separate VLAN, client isolation on the router and a VPN on the phone all block the connection.
2. Cam Hub is allowed to use the local network; see [“Permission requests and system dialogs”](https://cam-hub.almx.cc/guide/trouble.html#trouble-permissions).
3. The device is powered on and still has the address that was entered in Cam Hub. After a restart, a router can assign a different address to a device; a fixed address prevents this.
4. The account and the password are still valid on the device. After several wrong attempts, a device can lock the account for a while.

| Symptom | Where to look |
| --- | --- |
| A device cannot be added, or its connection indicator is red | [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed), [“A device is added, but it is not reachable”](https://cam-hub.almx.cc/guide/trouble.html#trouble-add) |
| A screen is empty and shows only a title and a sentence | [“What the empty screens say”](https://cam-hub.almx.cc/guide/trouble.html#trouble-states) |
| A camera shows no picture, a black picture, an error message or no sound, or talking through it does not work | [“Live view”](https://cam-hub.almx.cc/guide/trouble.html#trouble-live) |
| The list of recordings is empty, the times differ, or playback does not speed up | [“Recording playback”](https://cam-hub.almx.cc/guide/trouble.html#trouble-playback) |
| A tile of the LiveView Mix wall shows a status text, or the wall has changed | [“LiveView Mix”](https://cam-hub.almx.cc/guide/trouble.html#trouble-lvm) |
| A YouTube or Twitch tile shows a name and a sentence instead of the stream | [“YouTube and Twitch”](https://cam-hub.almx.cc/guide/trouble.html#trouble-streams) |
| A control panel button shows an orange triangle | [“Control panels and webhooks”](https://cam-hub.almx.cc/guide/trouble.html#trouble-panels) |
| The Disk Health page shows a message instead of the disks | [“Disk Health”](https://cam-hub.almx.cc/guide/trouble.html#trouble-health) |
| A code or a backup cannot be imported or restored | [“Sharing, import and iCloud backup”](https://cam-hub.almx.cc/guide/trouble.html#trouble-share) |
| A lock, the plans screen or a plan message appears unexpectedly | [“Plans and purchases”](https://cam-hub.almx.cc/guide/trouble.html#trouble-plans) |
| A message sentence is not listed above | [“Other error sentences”](https://cam-hub.almx.cc/guide/trouble.html#trouble-errors) |
| The system asks for permission, or a permission was refused | [“Permission requests and system dialogs”](https://cam-hub.almx.cc/guide/trouble.html#trouble-permissions) |
| None of the above applies | [“Reaching the developer”](https://cam-hub.almx.cc/guide/trouble.html#trouble-contact), [“Questions and answers”](https://cam-hub.almx.cc/guide/trouble.html#trouble-faq) |

## What the empty screens say

An empty screen is not an error. It states that nothing has been set up yet, or that nothing can be drawn for the current settings.

| Where | The screen says | Meaning and what to do |
| --- | --- | --- |
| Devices tab | No Devices and Add your first camera or recorder to get started. | No device has been added. Tap Add Device; see [“The Add Device form”](https://cam-hub.almx.cc/guide/add.html#add-form). |
| Live tab | No Devices and Add a device in the Devices tab first. | No device exists yet. Add one in the Devices tab. |
| Live tab | No Enabled Cameras and Enable cameras on the device page. | The selected device has no enabled camera, or Hide offline cameras has hidden every one of them. Enable cameras as described in [“Camera options (long press)”](https://cam-hub.almx.cc/guide/devices.html#devices-menu), switch Hide offline cameras off, or choose another device with the menu at the top left; see [“The Live tab”](https://cam-hub.almx.cc/guide/live.html#live-tab). |
| Device page | No cameras found. | The device returned no camera. Pull down on the page to read the camera list again, and check the connection and the device; see [“The device page”](https://cam-hub.almx.cc/guide/devices.html#devices-page). |
| LiveView Mix tab | LiveView Mix, Pick cameras from different devices, and they'll appear here on one wall. and the button Set Up LiveView Mix | The wall has not been set up. Tap Set Up LiveView Mix; see [“The LiveView Mix tab and its preview”](https://cam-hub.almx.cc/guide/lvm.html#lvm-tab). |
| LiveView Mix wall, and the preview in the LiveView Mix tab | LiveView Mix is empty | The wall holds no tile. In the preview, the text also appears when every tile is a camera that shows Camera removed. Add cameras in Settings › LiveView Mix. |
| LiveView Mix wall | These cameras aren't set up here and Add cameras in Settings → LiveView Mix on your iPhone or iPad. | Every tile of the wall, up to the last filled one, is a camera that cannot be shown: No signal, Disabled, License limit reached. Live view unavailable. or Camera removed. A single tile of another kind, even an empty one, keeps the wall on the screen. Check the devices and the plan, or choose the cameras again; see [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states). |
| Choose Cameras and Choose which cameras to show; on Apple TV, Settings › LiveView Mix and Choose which cameras to show | No Devices | No device exists yet. Add a device first. |
| Live tab on Apple TV | No Devices and Add a camera or recorder in the Devices tab. | No device exists on the Apple TV. Restore the Apple TV copy of a backup, import a code, or add a device with Add IP Device; see [“Bringing the setup to the Apple TV”](https://cam-hub.almx.cc/guide/appletv.html#appletv-bring). |
| Live tab and device page on Apple TV | No Enabled Cameras with Enable cameras for this device on your iPhone or iPad. or In Settings, choose which cameras to show. | The device has no enabled camera. Turn cameras on with Settings › Choose which cameras to show on the Apple TV, which is offered unless both limits of the plan are unlimited, or on the iPhone or iPad followed by a new backup; see [“The Settings tab”](https://cam-hub.almx.cc/guide/appletv.html#appletv-settings). |
| LiveView Mix tab on Apple TV | LiveView Mix is empty and Add cameras in Settings → LiveView Mix on your iPhone or iPad, then bring them over with Backup & Restore. | The wall has not been set up. Choose cameras in Settings › LiveView Mix on the Apple TV, or restore the Apple TV copy of a backup; see [“Bringing the setup to the Apple TV”](https://cam-hub.almx.cc/guide/appletv.html#appletv-bring). |
| LiveView Mix tab on Apple TV | Open full screen and Your LiveView Mix panels appear on the full-screen wall. | The wall is set up, but none of its tiles is a camera that this Apple TV has, for example a wall of control panels, pictures and labels only, or of cameras whose devices are missing. Select Full screen to see the wall; see [“The LiveView Mix tab”](https://cam-hub.almx.cc/guide/appletv.html#appletv-lvm). |
| Tools tab, scan | Scanning… and No devices found yet. | The scan is running, or it found nothing. For an empty result, see [“Finding devices with the network scan”](https://cam-hub.almx.cc/guide/add.html#add-scan) and [“Permission requests and system dialogs”](https://cam-hub.almx.cc/guide/trouble.html#trouble-permissions). |
| Recordings panel | Loading recordings…, No continuous recordings on this day., This camera doesn't keep recordings of its own. If a recorder records it, play the footage back from the recorder., No people detected on this day., No events on this day., No recording at the selected time. and End of recording | See [“Recording playback”](https://cam-hub.almx.cc/guide/trouble.html#trouble-playback). |
| iCloud backup and restore pages | No backup in iCloud yet. and No backup found in iCloud. Back up from your iPhone first, signed in to the same Apple Account. | See [“Sharing, import and iCloud backup”](https://cam-hub.almx.cc/guide/trouble.html#trouble-share). |
| Disk Health | This device has no disks. | The device reports no disk. Check on the device that a disk is installed and recognized; see [“Disk Health”](https://cam-hub.almx.cc/guide/trouble.html#trouble-health). |
| Thumbnails and tiles | Paused, Disabled, No signal, License limit reached. Live view unavailable., Camera removed, Connecting… and Reconnecting… | See [“What a thumbnail shows”](https://cam-hub.almx.cc/guide/devices.html#devices-states) for the device page and [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states) for the wall. |

![The LiveView Mix tab before setup: the title LiveView Mix, a sentence about picking cameras from different devices, and the button Set Up LiveView Mix](https://cam-hub.almx.cc/guide/img/lvm-empty.jpg)

The LiveView Mix tab before setup

## A device is added, but it is not reachable

The checklist after a failed attempt and the device report are described in [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed) and [“Device report (experimental)”](https://cam-hub.almx.cc/guide/add.html#add-report). The symptoms below appear after a device has been added.

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| A red, crossed-out Wi-Fi symbol in the device list | The device did not accept a connection on its HTTP port within about 4 seconds. It may be switched off, on another network, or blocked by a firewall. A device that was added with a brand chosen under Connect using, or one that uses another port for video, can show the red symbol while its video works. | Check the power and the network. When the video plays, the symbol can be ignored. See [“The device list”](https://cam-hub.almx.cc/guide/devices.html#devices-list). |
| A device that worked yesterday is unreachable today | The address of the device changed. A device keeps the address with which it was added. | Look up the new address on the router, delete the old device and add the device again with the new address; see [“The Add Device form”](https://cam-hub.almx.cc/guide/add.html#add-form). A fixed address in the device or in the router prevents a repetition. |
| A saved password no longer works, and the device page shows Wrong username or password. with the button Edit Credentials | The password or the username was changed on the device. | Tap Edit Credentials and enter the new account. It is checked on the device before it is saved; the cameras, their names and the walls stay as they are. See [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). |
| Every thumbnail shows No password saved. Enter it again under Devices., for example on a new iPhone, iPad or Mac | The device list arrived without the passwords, for example on a device that was set up without the Keychain of the old one. | Restore an iCloud backup of Cam Hub, which carries every password, or enter the passwords one by one with Enter Password on each device page. On Apple TV, select Edit Credentials on the device page. See [“A device without a saved password”](https://cam-hub.almx.cc/guide/devices.html#devices-password-missing). |
| The thumbnails show This device's security certificate has changed. Check it under HTTPS in the device's edit menu. | HTTPS is on for the device, and the device presents a certificate other than the trusted one, for example after a reset or after a new certificate was made on the device. | Open HTTPS from the pencil menu of the device page and compare the new fingerprint with the device's web page before tapping Save. On Apple TV, select HTTPS above the camera wall of the device page. See [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https). |
| The plans screen opens when a recorder is added | The recorder allowance of the plan is used up. Sample devices count like real ones. | See [“Plans and purchases”](https://cam-hub.almx.cc/guide/trouble.html#trouble-plans). |
| A device cannot be added at all, and it only works in the app of its maker | The device offers no connection on the local network, or it accepts HTTPS only and was added without Use HTTPS. | For a device that accepts HTTPS only, turn on Use HTTPS when adding it; see [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https). Otherwise see [“Requirements and limits”](https://cam-hub.almx.cc/guide/brands.html#brands-requirements). |

## Live view

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| A grey tile with a crossed-out camera and No signal | The device reports that this camera has no video signal. The camera is off, disconnected from the recorder, or has lost its network link. | Check the power and the cable or network of the camera. When it is back, open the device page, or pull down on it, to read the camera list again. When a camera is missing from the Live tab altogether, check whether Hide offline cameras is on; see [“Hiding cameras without signal”](https://cam-hub.almx.cc/guide/live.html#live-hide). |
| A message with a warning symbol and the button Retry | The stream could not be opened. The message names the cause, with the same wording as when a device is added. | Find the sentence in [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed) or [“Other error sentences”](https://cam-hub.almx.cc/guide/trouble.html#trouble-errors), correct the cause, then tap Retry. |
| Wrong username or password. for a device that worked before | The password was changed on the device, or the account was locked or removed. After one refusal, the other tiles of the same device fail at once without signing in, so that the device does not count a refused sign-in for every tile. The device is asked again after about a minute, or when the app returns to the foreground. | Correct the account on the device, or wait until a lock ends, usually about 30 minutes. To store a new password, tap Edit Credentials on the device page; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). |
| Connecting… for a long time, or Reconnecting… again and again | The network is weak, or the device does not answer. Cam Hub tries again at growing intervals of up to about 15 seconds, and after ten failed attempts in a row up to about a minute. A stream that delivers no picture for about 15 seconds is treated as interrupted and connected again, also when the camera still answers but its picture has frozen. A device can also serve only a limited number of viewers at the same time. | Check the Wi-Fi signal. Close other viewers of the same camera. In a wall with many cameras, use SD instead of HD; see [“SD and HD on device screens”](https://cam-hub.almx.cc/guide/devices.html#devices-quality). |
| A black picture without a message or Cam Hub gets no picture it can play from this camera. If the camera allows it, switch its stream to H.264 or H.265. | The camera sends a video format that the phone cannot decode. Cam Hub plays `H.264` and `H.265` only. An iPhone without hardware support for `H.265`, or a picture size above the limit of the decoder, shows no picture. | In the stream settings of the camera, select `H.264` and a lower resolution. A key frame interval of one to two seconds helps when the picture appears only after a long delay. See [“Connection states and messages”](https://cam-hub.almx.cc/guide/single.html#single-states). |
| The picture is blurred or blocky | The wall or the view uses SD, or the device offers only one stream. SD and HD are the same stream for some devices. | Switch to HD in the single-camera view. Default values are set in the Settings tab; see [“SD and HD on device screens”](https://cam-hub.almx.cc/guide/devices.html#devices-quality). |
| No speaker button, or no sound | Sound is off until the speaker button is tapped. The button appears only when the stream carries sound in a supported format (`G.711` or `AAC-LC`). Sound plays only in the single-camera view and in the close-up of a wall, never on wall tiles and never in the background. Playback faster than 1× is muted. While someone talks through the camera, its own sound pauses. | Tap the speaker button. When it is missing, the stream has no usable sound; turn on a supported audio format in the settings of the camera. For YouTube and Twitch, see [“YouTube and Twitch”](https://cam-hub.almx.cc/guide/trouble.html#trouble-streams). |
| No talk button on the camera page | Talking is offered only in live view, for a camera that has a talk channel which Cam Hub can use, and not while the camera is beyond the plan. The cameras of a recorder have none. | See [“Two-way talk”](https://cam-hub.almx.cc/guide/single.html#single-talk). |
| Microphone access is off for Cam Hub. Turn it on in Settings to talk through the camera. | The microphone permission was refused. | Turn the permission on in the system settings; see [“Permission requests and system dialogs”](https://cam-hub.almx.cc/guide/trouble.html#trouble-permissions). |
| This camera's talk channel is set to G.726. Set it to G.711 in the camera's audio settings to talk from Cam Hub. (the name of the format varies) | The talk channel of the camera uses a sound format that Cam Hub does not send. | In the audio settings of the camera, set the talk channel to `G.711`. |
| The microphone could not be started. Another app may be using it. | Another app, or a call, holds the microphone. | End the call or close the other app, then hold the talk button again. |
| Could not start talking to the camera. or The camera stopped taking sound. | The camera did not open its talk channel, or closed it while someone was talking. | Try again. Check that the account has the right to use the audio of the camera, and that no other app is talking through it. |
| Paused, Disabled, or a darkened still picture with License limit reached. Live view unavailable. | The camera was paused, was switched off, or is beyond what the plan covers. | See [“What a thumbnail shows”](https://cam-hub.almx.cc/guide/devices.html#devices-states) and [“Plans and purchases”](https://cam-hub.almx.cc/guide/trouble.html#trouble-plans). |
| Pictures stop when the app is left or the phone is locked | Live video can continue in Picture in Picture, with sound when enabled. Other streams stop in the background, and talking ends. | No action is needed. A recording that was playing resumes where it stopped. |

![The device page of a recorder with six cameras: one live thumbnail and thumbnails for Disabled, the still picture of a camera beyond the plan, Paused and No signal](https://cam-hub.almx.cc/guide/img/device-tile-states.jpg)

Thumbnails in different states

![The single-camera view with a failure message and the Retry button over the dark picture area](https://cam-hub.almx.cc/guide/img/single-failed.jpg)

A failure message with Retry

## Recording playback

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| No recordings panel under the picture | The camera cannot search its recordings through the connection method in use. Devices that were added with a brand chosen under Connect using, the sample cameras, YouTube live streams and Twitch channels have no playback. | See [“Where playback is available”](https://cam-hub.almx.cc/guide/playback.html#playback-avail) and [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix). |
| Loading recordings… stays on screen | The device is slow to answer, or the connection is weak. | Wait, then choose the day again. Check the network. |
| No continuous recordings on this day. | The device holds no continuous recording for the day. Recording may be switched off, no storage may be present or full, the day may be older than the storage keeps, or the day may lie in the future. A device that records only because of events has no continuous recording; its recordings are listed under Events as Event recording and shown on the timeline as red bars. | When the switch Events is shown above the list, tap it; see [“The list of recordings and events”](https://cam-hub.almx.cc/guide/playback.html#playback-list). Otherwise choose another day; where the device supports it, the calendar marks the days that have recordings, see [“The recording calendar”](https://cam-hub.almx.cc/guide/playback.html#playback-calendar). Check on the device that recording is scheduled and that a disk or card is present. |
| This camera doesn't keep recordings of its own. If a recorder records it, play the footage back from the recorder. | The camera states that it keeps no recordings itself, for example because a recorder records it or because it has no memory card. | Open this camera on the recorder that records it, and play the recordings there; see [“Where playback is available”](https://cam-hub.almx.cc/guide/playback.html#playback-avail). |
| This recorder cannot tell which days have recordings. or Could not load this month. in the calendar | The device offers no list of the days with recordings, or did not answer for this month. | Choose the day without the marks. For a month that did not load, tap Try Again. See [“The recording calendar”](https://cam-hub.almx.cc/guide/playback.html#playback-calendar). |
| No people detected on this day. or No events on this day. | The device registered no event on this day. | Use the continuous list or the timeline; see [“The list of recordings and events”](https://cam-hub.almx.cc/guide/playback.html#playback-list). |
| This device could not search its person-event index. or This device could not search its events. | The device did not answer the search for events, or it keeps no index of detected people. | Choose the day again. Play the recordings from the continuous list or from the timeline; see [“The list of recordings and events”](https://cam-hub.almx.cc/guide/playback.html#playback-list). |
| This account cannot read recordings on this device. | The device refused the sign-in: the account has no right to play back recordings, or the username or password is wrong, for example because it was changed on the device. | Check the username and password with Edit Credentials on the device page; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). When they are correct, use an account with playback rights, or grant the right on the device. |
| Could not reach the device. or The connection timed out. | The device did not answer the search for the day. | Check the network and choose the day again. |
| The device did not recognize this camera's recordings. | The device cannot find the recordings of this camera, for example because the camera has no storage or reports its recordings in an unexpected way. | Check on the device that the camera records. Another camera or another day may work. |
| The recorder would not play this recording. It may have been overwritten — choose another time. | The recording was listed, but the device refused to play it, usually because newer footage has replaced it. | Choose a later time or another day. |
| This camera is offline. | The camera has no signal. | See [“Live view”](https://cam-hub.almx.cc/guide/trouble.html#trouble-live). |
| Too many requests just now. Try again in a minute. | The device or its service refused the request because of too many requests. | Wait one minute, then choose the day again. |
| No recording at the selected time. | The timeline was released at a time without a recording, and no later recording exists. | Move the timeline to a blue or red bar, or tap a row in the list; see [“Using the timeline”](https://cam-hub.almx.cc/guide/playback.html#playback-timeline). |
| End of recording | No recording follows the one that was playing. | Tap Back to Live, or choose another time. |
| The times differ from the clock of the phone | All times are the clock of the device, shown as it is and never converted to the time zone of the phone. | Set the date, time and time zone on the device, for example with network time; see [“While a recording plays”](https://cam-hub.almx.cc/guide/playback.html#playback-playing). |
| No speed button, or This recorder can't play faster than normal speed. | The device cannot play recordings faster, or does not accept the request. The notice appears for about 4 seconds, and playback continues at normal speed. | No action helps. Playback at 1× is the only speed for such a device; see [“Playback speed”](https://cam-hub.almx.cc/guide/playback.html#playback-speed). |
| No way to save or export a whole recording | This is intended. Recordings stay on the device. Only a recording that arrives as a whole file can be shared whole, with the share button (Share Recording) that takes the place of the record button; see [“While a recording plays”](https://cam-hub.almx.cc/guide/playback.html#playback-playing). | Record the part that matters as a clip of up to 10 minutes and share it; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip). |
| No record button in the single-camera view | The camera sends its picture in a form that cannot be saved as a video, or the view is on Apple TV, which has no record button. | Take a still picture with Snapshot instead; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip). Apple TV has no Snapshot either; record the clip or take the picture on an iPhone or iPad. |

## LiveView Mix

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| The tab shows a preview that differs from the full-screen layout | The preview is a plain paged grid. It states Preview only — full screen shows your layout. | Tap Full screen to see the layout; see [“The LiveView Mix tab and its preview”](https://cam-hub.almx.cc/guide/lvm.html#lvm-tab). |
| A tile shows No signal, Disabled, License limit reached. Live view unavailable., Paused or Camera removed | The camera cannot show. The slot keeps its place so that the other slots do not move. | See [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states). For Camera removed, use Empty Those Slots on the Choose Cameras page. |
| Fewer cameras stream than were selected | A selected camera streams only when it is enabled and within the allowance of the plan. | See [“How plan limits affect the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-limits) and [“Choosing which cameras show”](https://cam-hub.almx.cc/guide/plans.html#plans-choose). |
| A tile turns black for a moment after a swipe to another page | Cameras on pages that are not in view are disconnected, which saves bandwidth and battery. | Switch Keep cameras connected between pages on; the cost is more bandwidth and more battery use. See [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings). |
| The wall is laid out differently when the device is held upright | Layouts are stored for a wide screen. When the screen is taller than wide, the full-screen wall turns the layout; a drawn layout keeps each tile in its own place. | No fault; see [“Black bars, edge-to-edge video and the angle of the device”](https://cam-hub.almx.cc/guide/lvm.html#lvm-fit). To show a wall of its own while the device is upright, switch on Portrait page; see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages). |
| Tiles of the wall have become empty | Deleting a device empties its tiles in place. A restore or an import empties the tiles whose device did not arrive. The other tiles keep their places. | Add the missing devices again, then choose the cameras again; see [“Choosing cameras and quality”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pick). Pictures, clocks, labels and control panels in other tiles are kept. |
| A tile cannot be dragged onto an empty tile on another page | Dragging moves tiles only within one page of the wall. | Tap the empty tile and choose Move another tile here…; see [“Moving a tile into an empty tile”](https://cam-hub.almx.cc/guide/lvm.html#lvm-move). |
| The whole wall is gone | Restore Default Settings also clears the LiveView Mix walls, including control panels and pictures, as its dialog states. | Restore the wall from an iCloud backup that was made before; see [“Restoring from iCloud”](https://cam-hub.almx.cc/guide/share.html#share-restore). Without such a backup, the wall has to be built again. Devices are not affected. See [“Reset: defaults, delete all data, delete iCloud backup”](https://cam-hub.almx.cc/guide/settings.html#settings-reset). |
| A control panel shows a crown and Not in your plan | Each control panel uses one camera allowance, and the allowance is used up. A panel that was copied to the portrait page counts once more, as long as that page is switched on. | See [“How a panel looks on the wall”](https://cam-hub.almx.cc/guide/webhook.html#webhook-wall) and [“What counts toward a plan”](https://cam-hub.almx.cc/guide/plans.html#plans-count). |
| The Two canvases switch is missing, or the lower canvas does not appear | The switch exists only on iPhone Duo. The two canvases show only while the phone is half-folded with the hinge across the screen. Opened flat or closed, the upper canvas fills the screen alone, and a swipe past its last page shows the lower one. | Half-fold the phone; see [“Two canvases on iPhone Duo”](https://cam-hub.almx.cc/guide/lvm.html#lvm-canvases). |

Several settings of the wall are explained in [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings). The state texts of tiles are explained in [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states).

## YouTube and Twitch

YouTube live streams and Twitch channels play in the players of those services, inside Cam Hub. When a stream cannot play, the tile shows its name and a sentence in place of the player.

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| The ＋ menu of the Devices tab has no YouTube Live Stream or Twitch Channels, or a stream shows Not available in this region or language. | YouTube and Twitch are not available in some countries and regions. | A stream that is not wanted can be deleted like any device. |
| Agree to YouTube's terms to play this stream. or Agree to Twitch's terms to play this channel. | The terms of the service have not been agreed to on this device, for example because the stream arrived through a code or a backup, or because Cancel was tapped in the notice. | Open the stream on its camera page or full screen, tap Review Terms…, read the notice and tap Agree and Continue. See [“Adding YouTube live streams and Twitch channels”](https://cam-hub.almx.cc/guide/add.html#add-streams). |
| This isn't a live stream, or the broadcast has ended. Only live streams can be shown. | The link leads to a recorded video, or the broadcast has ended. Only live broadcasts play. | Add the link of a current live stream, or the link of the channel to follow it; see [“Adding YouTube live streams and Twitch channels”](https://cam-hub.almx.cc/guide/add.html#add-streams). |
| This channel isn't live right now, or it doesn't allow its live streams in other apps. | The followed channel is not broadcasting, or its owner does not allow playback in other apps. | Wait. While the tile is on screen, the channel is asked again every minute, and the broadcast starts by itself. |
| The owner of this video doesn't allow it to be played in other apps. or This video isn't available. It may be private or removed. | The stream cannot be played outside the service, or it no longer exists. | Watch it in the service itself, or delete the stream in Cam Hub. |
| The name of a Twitch channel with Offline | The streamer is not live, or no channel of that name exists. | Wait; while the tile is on screen, the channel is asked again every two minutes. Check the spelling of the name. |
| YouTube's player couldn't load. Check your connection and try again. or Twitch's player couldn't load. Check your connection and try again. | The phone has no internet connection, or the player of the service did not start. | Check the connection, then tap Try Again. |
| No sound from a YouTube or Twitch tile | This is intended. Tiles play without sound. | Tap the tile to open the stream full screen, then tap the speaker button beside the player. On the camera page, the stream follows the same speaker setting. |
| An advertisement or a notice of the service plays before the stream | The player of the service shows its own advertisements and notices. | Cam Hub cannot remove them. |
| On Apple TV, YouTube live streams play only on iPhone and iPad. or Twitch streams play only on iPhone and iPad. | Apple TV has no player for these services. Streams that arrive through a backup or a code are shown by name only, and links typed on the Apple TV are refused. | Watch the streams on an iPhone or iPad; see [“What differs on the Apple TV”](https://cam-hub.almx.cc/guide/appletv.html#appletv-differs). |

YouTube live streams and Twitch channels never count toward a plan and are never locked.

## Control panels and webhooks

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| An orange warning triangle after a button was pressed | The request failed. The cause can be an empty or malformed address, no connection, a timeout after 10 seconds, an https certificate that iOS does not trust, or an answer other than 200 to 299, for example 401, 404 or 500. The screen does not show which one. | Check, in this order: the address (it must start with `http://` or `https://` and name a host), the connection between the phone and the receiving side, and the log of the receiving side. See [“Pressing a button and reading the result”](https://cam-hub.almx.cc/guide/webhook.html#webhook-use). |
| A green check mark, but nothing moved | The check mark means only that the receiving side answered with a status from 200 to 299. | Check the log of the receiving side and the equipment behind it. |
| No endpoint set under a button in the editor | The address of the button is empty or not valid. | Enter the address in the editor of the button; see [“Setting up a button”](https://cam-hub.almx.cc/guide/webhook.html#webhook-button). |
| Nothing is sent when a panel is tapped on the arrange screen | This is intended. A request is sent only from the wall or from the preview in the tab. | Press the button on the wall; see [“Pressing a button and reading the result”](https://cam-hub.almx.cc/guide/webhook.html#webhook-use). |
| A confirmation dialog appears before the request | The button has Confirm before firing switched on. | Confirm to send, or switch the option off in the editor of the button. |
| The button works at home and fails elsewhere | The address points into the home network. A request cannot cross to it from outside without a VPN or another route. | See [“Security notes”](https://cam-hub.almx.cc/guide/webhook.html#webhook-security). |
| An address that ends in `.local` fails | Some networks do not resolve such names. | Enter the fixed IP address of the receiving side instead. |
| A button does not appear on the Apple Watch | The button has no valid URL, the plan does not cover its panel, the panel is on the portrait page while Portrait page is off or on the lower canvas while Two canvases is off, or Cam Hub has not been opened on the iPhone since the plan changed. | Open Cam Hub on the iPhone, then check the URL of the button and the plan. See [“Buttons on Apple Watch”](https://cam-hub.almx.cc/guide/webhook.html#webhook-watch). |
| A red warning triangle after a button was pressed on the Apple Watch | The same causes as on the wall. In addition, the watch sent the request itself to a home-network address while it was not on that Wi-Fi network, the iPhone did not answer within about 20 seconds, or the plan no longer covers the panel; in the last case, the button then disappears from the watch. | Check How it is sent in the editor of the button on the iPhone. See [“Buttons on Apple Watch”](https://cam-hub.almx.cc/guide/webhook.html#webhook-watch). |

![Three buttons of a control panel on the LiveView Mix wall, each in one of the states: the spinner while sending, the green check mark after success and the orange warning triangle after a failure](https://cam-hub.almx.cc/guide/img/lvm-webhook-states.jpg)

The three states of a button, one on each button

## Disk Health

The Disk Health page reads the state of the disks of devices that report it; see [“Disk Health”](https://cam-hub.almx.cc/guide/devices.html#devices-health). A network storage device reports it over SNMP, which has to be set up once. Apple TV has no Disk Health page.

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| The device page has no Disk Health row | The device was added through a connection method that cannot read the disks, for example ONVIF or a brand chosen under Connect using, or the device does not report them. | See [“Disk Health”](https://cam-hub.almx.cc/guide/devices.html#devices-health). |
| This NAS shares its disk health over SNMP. Set it up once to see S.M.A.R.T. data, temperatures and the state of its volumes. with the button Set Up SNMP | No SNMP community has been entered for this device yet. A code or a backup made with an older version of Cam Hub does not carry it. | Tap Set Up SNMP, enter the Community and the Port that are set on the device, and tap Save. |
| The NAS did not answer SNMP on UDP port 161. Check that SNMP is on in DSM (Control Panel \> Terminal & SNMP) and that the community name matches. | SNMP is switched off on the device, the community does not match, or the UDP port cannot be reached. A device does not answer a wrong community at all, so all three causes look the same. Only SNMPv1 and v2c are supported, and the port is usually not reachable through a forwarded port or a remote-access service. | Switch on SNMP on the device with version v1 or v2c, check the community under SNMP Settings, and use the page on the same network as the device. Then tap Try Again. |
| Enter a community name and a port from 1 to 65535. | A field of SNMP Settings is empty, or the port is out of range. | Enter the community and a port, usually `161`. |
| Disk health is not available on this device. | The device, or the account in use, does not give out the state of its disks. Some devices give it only to an administrator account. | Check the rights of the account on the device; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials) to change the account. |
| Showing the last reading. Pull down to try again. | A new reading failed; the page keeps the previous one. The reason is shown above it. | Correct the reason, then pull down on the page. |
| This device does not report S.M.A.R.T. data for this disk, so only its own status is shown. | The device gives the state of the disk but not its S.M.A.R.T. table. | No action helps. The status of the disk is still shown. |
| Needs attention or Failing | The disk itself shows signs of wear or failure. The page lists the reasons under the verdict. | Read the reasons; back up important recordings and plan a replacement of the disk. See [“Disk Health”](https://cam-hub.almx.cc/guide/devices.html#devices-health). |

![The Disk Health page of a sample storage device with the message that it did not answer SNMP on UDP port 161, and the buttons Try Again and SNMP Settings](https://cam-hub.almx.cc/guide/img/trouble-health-snmp.jpg)

A storage device that does not answer SNMP

## Sharing, import and iCloud backup

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| Wrong PIN | The six digits do not match the PIN that was set when the code was exported. | Ask the sender for the digits, then tap Import Cameras again. The number of attempts is not limited. A forgotten PIN cannot be recovered; the sender has to export again. |
| Wrong password | The password does not match. Capitals, spaces and symbols all count. | Check the password with the sender, then try again. A forgotten password cannot be recovered; the sender has to export again. |
| Couldn't read that code | The text is incomplete or was altered on the way, for example by a message app that cut it. | Copy the whole code again from the export screen, and paste it in full. Lines of text before or after the code do no harm. On Apple TV, where the code is typed, the message reads Make sure you entered the whole code from a Cam Hub export. Enter the whole code again. |
| Update Cam Hub | The code was made with a different version of the app. | Update the app on both devices, then try again. |
| The cameras could not be saved. Try again. | The devices of the code could not be stored. | Try again. When the message persists, restart the app and try once more; see [“Reaching the developer”](https://cam-hub.almx.cc/guide/trouble.html#trouble-contact). |
| After an import or a restore, cameras show a still picture with License limit reached. Live view unavailable. or Disabled | An import or a restore does not check the number of recorders. On the free plan, cameras beyond the free allowance stay switched on and show the still picture until a plan covers them, also on a new device where the App Store has not reported the purchase yet. With a purchase or a plan, cameras beyond what it covers are switched off. | Wait until the plan appears, or tap Restore Purchases. Switch cameras on again as described in [“Choosing which cameras show”](https://cam-hub.almx.cc/guide/plans.html#plans-choose) once the plan covers them. |
| Some passwords could not be saved on this device. Open those devices and use Edit Credentials. | The restore brought the devices back, but the passwords of some could not be stored on this device. | Open each of those devices and enter the password with Edit Credentials; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). |
| Couldn't save the backup. Check that you're signed in to iCloud. or Backup failed. Make sure you're signed in to iCloud and try again. | The device is not signed in to iCloud, or iCloud cannot be reached. | Sign in to iCloud in the system settings, check the connection, then back up again. See [“Backing up to iCloud”](https://cam-hub.almx.cc/guide/share.html#share-icloud). |
| Cam Hub's backup space in iCloud is full. Delete an older backup or remove some slot images, then try again. | All backups of Cam Hub, the named ones and the Apple TV copy, share about `1 MB` in iCloud. Pictures in the slots of the wall take most of it. | Delete an older backup in the list Backups in iCloud (see [“Several named backups: renaming and deleting”](https://cam-hub.almx.cc/guide/share.html#share-versions)), or remove some pictures from the slots of the wall, then back up again. |
| Saved on this device only. Sign in to iCloud to keep a copy in the cloud. | The device is not signed in to iCloud. The backup was kept on this device only and reaches no other device. | Sign in to iCloud in the system settings, then back up again. |
| No backup in iCloud yet. or No backup found in iCloud. Back up from your iPhone first, signed in to the same Apple Account. | No backup exists for this Apple Account, the backup has not finished syncing, or it was made to the other destination (My Backup or Apple TV). | Back up on the source device first, signed in with the same Apple Account, and choose the matching destination. Wait for iCloud to sync, then open the restore page again. See [“Restoring from iCloud”](https://cam-hub.almx.cc/guide/share.html#share-restore). |
| A backup is missing from the list of backups | It was deleted on another device signed in to the same Apple Account, or Delete iCloud Backup in the Settings tab removed all backups, including the Apple TV copy. | Make a new backup on the device that holds the devices. See [“Several named backups: renaming and deleting”](https://cam-hub.almx.cc/guide/share.html#share-versions). |
| This backup couldn't be read. Back up again to replace it. | The backup is damaged, or an older version of the app made it. | Make a new backup on the original device. |
| Restore failed. Please try again. or No backup available to restore. | No readable backup, or the restore was interrupted. | Check that iCloud is signed in and synced, then try again. |
| The Apple TV shows No backup found in iCloud yet | The backup was made to My Backup, the Apple Account differs, or the app versions on the two devices differ. A backup that an older version made does not appear. | Back up again with Apple TV as the destination, on the same app version and the same Apple Account; see [Chapter 14, “Apple TV”](https://cam-hub.almx.cc/guide/appletv.html). |
| After a restore, the plan is missing | Purchases are not part of a backup. They follow the Apple Account. | Tap Restore Purchases; see [“Buying, subscribing and restoring purchases”](https://cam-hub.almx.cc/guide/plans.html#plans-subscribe). |

A sharing code works for anyone who has it, as often as it is used, and it never expires. Lock a code with a PIN or a password, and send the PIN or password by another route than the code; see [“Locking a code”](https://cam-hub.almx.cc/guide/share.html#share-lock).

## Plans and purchases

| What is shown | Likely cause | What to do |
| --- | --- | --- |
| The plans screen opens with Free includes 1 recorder. Add more with an NVR plan., or with Free includes 1 recorder, and the demo devices are using it. Delete them to add your own recorder, or add more with an NVR plan., and the recorder is not added | The free plan covers one recorder. Sample devices count as recorders and use the allowance, too. | Delete the sample devices, or subscribe to an NVR plan; see [“What counts toward a plan”](https://cam-hub.almx.cc/guide/plans.html#plans-count). |
| A switch turns itself off, and the plans screen shows You've reached the Free plan's limit of 2 enabled cameras. | The allowance is used up. Turning a camera on beyond it is refused. | Turn another camera off first, or subscribe to a camera plan; see [“Choosing which cameras show”](https://cam-hub.almx.cc/guide/plans.html#plans-choose). |
| On the Free plan, the cameras you show must all be on one recorder. | The free allowance covers the cameras of one recorder only. | Show cameras of one recorder only, or subscribe to an NVR plan. |
| Subscribe to an NVR plan to use this recorder in Cam Hub. | The camera belongs to a recorder that the plan does not cover. | Subscribe to an NVR plan, or turn off cameras of the covered recorders that are not needed. |
| You’ve reached the limit of 6 cameras, including those connected to recorders. To turn on another camera, first turn one off in “Choose which cameras to show.” | The one-time purchase is held, and 6 cameras are switched on. | Turn one camera off first, as in [“Choosing which cameras show”](https://cam-hub.almx.cc/guide/plans.html#plans-choose), or add a subscription; see [“How plans combine”](https://cam-hub.almx.cc/guide/plans.html#plans-stack). |
| A tile shows a still picture with License limit reached. Live view unavailable., and the wall shows Your plan can play 2 cameras. The others show a still picture. | The camera is switched on, but the plan covers fewer cameras than are switched on. See [“Cameras the plan does not cover”](https://cam-hub.almx.cc/guide/plans.html#plans-locked). | Tap the tile to see the reason, free an allowance as in [“Choosing which cameras show”](https://cam-hub.almx.cc/guide/plans.html#plans-choose), or subscribe. The order in which cameras are kept is in [“What counts toward a plan”](https://cam-hub.almx.cc/guide/plans.html#plans-count). |
| The single-camera view shows a still picture with License limit reached. Live view unavailable. and the button View Plans | The plan does not cover the camera, for example because a subscription ended while the view was open. | Tap View Plans; see [“When a subscription ends or changes”](https://cam-hub.almx.cc/guide/plans.html#plans-lapse). |
| After a new installation or on a new device, no plan is shown | The plan is tied to the Apple Account, not to the app. It has to be fetched again. | Sign in with the same Apple Account in the system settings, then tap Restore Purchases. Purchases restored. confirms it, and No purchases to restore. means that the Apple Account holds none. |
| The plans page shows Loading prices… for a long time, or Prices unavailable — Retry | The App Store did not answer. The plans are listed, but without amounts and buttons. | Check the internet connection and tap Prices unavailable — Retry, or open the plans page again. |
| Purchase failed. Please try again. | The purchase did not complete, for example because the payment method of the Apple Account was refused. | Check the payment settings of the Apple Account in the system settings and try again. |
| A subscription has to be canceled or changed | Subscriptions are managed by Apple. | Tap Manage Subscription. Charges, renewals and refunds are handled by Apple, not by the developer of Cam Hub. |

## Other error sentences

These sentences appear in the failure message over a picture, above the timeline of the recordings panel, in the add-device form, in Edit Credentials and on the screen HTTPS. The first four are explained with the checks in [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed).

| Sentence | Meaning | What to do |
| --- | --- | --- |
| Device unreachable. Check the address and your network. | No answer from the device. After an attempt to add, the line below names the open ports that were found, or states No open ports were found at this address. | See [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed) and [“Where to start”](https://cam-hub.almx.cc/guide/trouble.html#trouble-start). |
| Wrong username or password. | The device refused the sign-in. | See [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed). |
| Not a supported device. | The device answers, but none of the connection methods that were tried connected. With a brand chosen under Connect using, the sentence also means that the device answered at none of the stream paths of that brand. | Try another connection method under Advanced › Connect using, or RTSP with the stream path of the camera; see [“Connection methods”](https://cam-hub.almx.cc/guide/brands.html#brands-methods). |
| This camera is offline. | The camera has no signal. | See [“Live view”](https://cam-hub.almx.cc/guide/trouble.html#trouble-live). |
| Could not connect to the video stream. | The connection to the video port was refused or timed out. A refused port is reported at once. | Check that RTSP is switched on and that the RTSP port is correct (usually `554`). |
| The device refused the video stream (HTTP 404). | The device answered the video request with a status other than a sign-in refusal. The number is the status of the device. | Check the account rights for live view, the stream settings and the number of viewers of the device. |
| The recorder answered with HTTP 500. | The recorder answered a request with an error status. | Try again later, restart the recorder if needed, and check its firmware. |
| This recorder encrypts its video, which Cam Hub cannot read over its own protocol. Add it again and choose ONVIF under “Connect using”. | The recorder was added through its own protocol, and it encrypts the video sent that way. | Delete the device and add it again with ONVIF chosen under Advanced › Connect using. |
| No password saved. Enter it again under Devices. | No password is saved for the device on this iPhone or iPad. Nothing was sent to the device. | Enter the password with Enter Password on the device page, or restore an iCloud backup; see [“A device without a saved password”](https://cam-hub.almx.cc/guide/devices.html#devices-password-missing). On Apple TV, select Edit Credentials on the device page. |
| This device's security certificate has changed. Check it under HTTPS in the device's edit menu. | HTTPS is on, and the device presents a certificate other than the trusted one. | Check the new certificate on the screen HTTPS; see [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https). |
| This device did not answer over HTTPS just now. | No port presented a certificate when Cam Hub looked for HTTPS. | Check the HTTPS port, or add the device without Use HTTPS; see [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https). |
| This device did not answer over plain HTTP, so HTTPS stays on. | HTTPS was to be turned off, but the device does not answer over plain HTTP, for example because HTTP is switched off on it. | Switch HTTP on at the device first, or keep HTTPS on; see [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https). |
| Could not load the saved password for this device. | The password stored on this iPhone or iPad could not be read. | Enter the password again with Edit Credentials; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). |
| Another device at this address already uses that username. | In Edit Credentials, the username matches another saved device with the same address and HTTP port. | Use another username, or delete the duplicate device. |
| Could not save the password securely. Please try again. | The new password could not be stored on this device. The previous one was kept. | Try again. |
| The device sent an unexpected reply. | The device answered in a form that Cam Hub cannot read. | Try again. When it persists, note the model and the firmware version and contact the developer; see [“Reaching the developer”](https://cam-hub.almx.cc/guide/trouble.html#trouble-contact). |
| Surveillance Station refused the request. | The network storage device refused the request of the account. | Check that the account is allowed to use the recording software of the network storage device. Cam Hub has no field for a verification code, so an account that requires two-step verification cannot be used. |
| The connection timed out. | The device took too long to answer. | Check the network, then try again. |
| No internet connection. or Could not reach the server. | The phone has no internet connection, or the server cannot be reached. | Check the mobile data or Wi-Fi connection of the phone, then try again. |
| Something went wrong. Please try again. | An unexpected error. | Try again, and work through [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed). |

Some messages come from the video stream itself and are shown in English whatever the language of the app, for example `Connection closed` or `HTTP 404`. They have the same meaning as the sentences above.

## Permission requests and system dialogs

Cam Hub asks for as few permissions as possible. It never asks for notifications, contacts or Bluetooth, sends no notifications and never reads the photo library; it asks only to add to the photo library when a snapshot or clip is saved. The microphone is requested for talking through a camera and for sending sound in camera mode.

| Request | When it appears | What to know |
| --- | --- | --- |
| Local Network | The first time the app contacts an address on the local network: when a device is added, when the connection indicator of the list checks a device, when a scan runs, or when a stream starts. The text reads “Cam Hub connects to cameras and recorders, scans a subnet you choose to find equipment on your local network, and in camera mode lets your other devices find and watch this one.” | Allow it; without it, no device on the home network can be reached. When it was refused, adding a device fails with Device unreachable. Check the address and your network., pictures do not load, and a scan finds nothing. The procedure below turns the permission on. |
| Microphone | The first time the talk button of a camera is held, or camera mode starts with Sound on. The text reads “Cam Hub uses the microphone only while you hold Talk to speak through a camera's speaker, and in camera mode with Sound on, to send what it hears to your other devices.” | When it was refused, holding the talk button shows Microphone access is off for Cam Hub. Turn it on in Settings to talk through the camera. Microphone access can be changed in the system settings. See [“Two-way talk”](https://cam-hub.almx.cc/guide/single.html#single-talk). |
| Camera | When Take Photo is chosen for a picture in an empty slot of LiveView Mix, and when This Device as a Camera opens. The text reads “Cam Hub uses the camera when you choose Take Photo for a LiveView Mix slot, and in camera mode, when you turn this device into a camera that your other devices can watch.” | When it was refused, use Choose Photo instead; camera mode shows Cam Hub is not allowed to use the camera. Turn on camera access for Cam Hub in Settings. with Open Settings. Camera access can be changed in the system settings. See [“Using an iPhone or iPad as a camera”](https://cam-hub.almx.cc/guide/tools.html#tools-camera). |
| Photos | The first time Save Image or Save Video is chosen in the sharing sheet for a snapshot or a clip. The text reads “Cam Hub adds a snapshot or clip to your photo library only when you choose to save it.” | Cam Hub can only add to the photo library and cannot see what is in it; it never adds anything by itself. Choose Photo uses the picker of the system and needs no permission. When adding was refused, nothing is saved: send the picture or clip with another action, or allow adding to Photos for Cam Hub in the system settings. |
| Location, while in use | The first time the Speedometer of the Tools tab opens (see [“Speedometer and compass”](https://cam-hub.almx.cc/guide/tools.html#tools-speedometer)), or when a place is set for a backup in Switch Backups (see [“Using different backups at different places and times”](https://cam-hub.almx.cc/guide/share.html#share-switch)). | It is used for the speed and the compass heading, and to tell whether the device is at a place set for a backup. The location is never shared; only the places that are set are kept. There is no access in the background. When it is refused, the Speedometer shows an orange line and the button Open Settings, and a place for a backup can still be chosen by tapping the map. |
| iCloud | No request. Backup and restore need a device that is signed in to iCloud with an Apple Account. | When backup fails, see [“Sharing, import and iCloud backup”](https://cam-hub.almx.cc/guide/trouble.html#trouble-share). |
| Purchases and Manage Subscription | System sheets of the App Store, opened from the Settings tab or from the plans page. | Confirm with the Apple Account. See [“Buying, subscribing and restoring purchases”](https://cam-hub.almx.cc/guide/plans.html#plans-subscribe). |
| Share links | A link of the form `https://cam-hub.almx.cc/i#…` opens the import page of Cam Hub with the code already entered. | The code is in the part of the address after the `#`, which is not sent to a server. See [“Importing cameras”](https://cam-hub.almx.cc/guide/share.html#share-import). |
| Mail | Email to developer in the device report opens the mail composer of the system, addressed to the developer. Contact the Development Team at the end of the Settings tab opens a new message in the email app of the device. | Nothing is sent until the message is sent in the composer or in the email app. Without a mail account, the device report shows Mail isn't set up on this device: the full report is copied to the clipboard of this device only, where it expires after about 2 minutes, and OK opens the email app with the start of the report; paste the whole report into the message. For Contact the Development Team, the email app of the device takes the message, and Cam Hub shows no message of its own. See [“Device report (experimental)”](https://cam-hub.almx.cc/guide/add.html#add-report) and [“Contacting the development team”](https://cam-hub.almx.cc/guide/settings.html#settings-contact). |

Turning on the Local Network permission after it was refused:

1. Open the system Settings app and tap Privacy & Security.
   **Check:** The list of privacy categories is shown.
2. Tap Local Network.
   **Check:** The list of apps that asked for local network access is shown, each with a switch.
3. Switch on Cam Hub.
   **Check:** The switch next to Cam Hub is on.
4. Return to Cam Hub and repeat the action that failed.
   **Check:** The device is reached, or the scan lists devices.

## Reaching the developer

On an iPhone or iPad, the last row of the Settings tab, Contact the Development Team, starts an email to the developer; see [“Contacting the development team”](https://cam-hub.almx.cc/guide/settings.html#settings-contact). The row User Manual above it opens this manual. Apple TV has neither row. The developer can be reached in four ways:

- **Settings row**: Contact the Development Team opens a new message in the email app of the device. The address, the subject, two questions and the version of the app are already filled in.
- **Support page**: [support.html](https://cam-hub.almx.cc/support.html) on the website of Cam Hub. It holds notes on compatibility, a list of checks before a connection problem is reported, and the contact address.
- **Email**: `app-dev@almx.cc`. The row Contact the Development Team shows this address, and the mail composer of the device report is addressed to it as well.
- **Device report**: after a failed attempt to add a device, the experimental report collects technical details and offers to email them; see [“Device report (experimental)”](https://cam-hub.almx.cc/guide/add.html#add-report).

A message helps the developer most when it states:

- the version of the app, shown in Settings › About › Version;
- the model of the iPhone or iPad and the version of its system;
- the brand and model of the camera or recorder, and the version of its firmware;
- the connection method that was used;
- the exact message that the screen showed, and what was tried before.

A message started with Contact the Development Team already names the version of the app, the system with its version, and whether the device is an iPhone or an iPad. It asks for the brand, model and firmware version of the camera or recorder, and for what does not work or which function is missing. The message can be written in any language.

**Never send these items**

The password of a camera, the PIN or password of a sharing code, a complete sharing code, an SNMP community, and the public address with which a device is reached over the internet. The developer never needs them.

A device that cannot be supported by design, for example one that works only through the cloud app of its maker, cannot be fixed by a message; see [“Requirements and limits”](https://cam-hub.almx.cc/guide/brands.html#brands-requirements). Questions about charges and refunds go to Apple.

## Questions and answers

### Why does the app always open on the LiveView Mix tab?

The app always opens on the first tab. In Settings › Open on launch, the Live tab of a chosen device, or the full-screen LiveView Mix wall, can open instead. The choice Last viewed does not restore the last tab. See [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings). Apple TV has no Open on launch; see [“What differs on the Apple TV”](https://cam-hub.almx.cc/guide/appletv.html#appletv-differs).

### Why is the app always dark?

Cam Hub has one appearance, and the settings contain no row for it.

### Why are there no notifications for motion or alarms?

Cam Hub is a viewer. It sends no push notifications and no local notifications, and it asks for no permission for them.

### Can cameras be watched from outside the home?

Cam Hub connects directly to the devices and uses no cloud service of its own. A device outside the home network can be reached only with an address that is reachable from the internet, or through a VPN back to the home network. How you reach a device from outside is your own choice.

### Can a recording be saved or exported?

A part of a recording can. Play the recording, tap the red record button, and stop it when the moment has passed: the clip, up to 10 minutes long, can be sent or saved to the photo library. Whole recordings stay on the device, and Cam Hub cannot delete them; only a recording that arrives as a whole file can be shared whole, with the share button (Share Recording). A snapshot is a still image that the device supplies at the moment of the tap; during playback it shows the current live picture. See [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip).

### Why is there no sound?

Sound is off until the speaker button is tapped, and the button appears only when the stream carries sound in a supported format. Wall tiles, YouTube and Twitch tiles included, never play sound. See [“Live view”](https://cam-hub.almx.cc/guide/trouble.html#trouble-live).

### Can Cam Hub talk through a camera?

Yes, for a camera that has a talk channel which Cam Hub can use: hold the talk button on the camera page and speak. See [“Two-way talk”](https://cam-hub.almx.cc/guide/single.html#single-talk).

### Why does SD look like HD?

Some devices serve one stream for every camera. SD and HD then show the same picture. Devices added with a brand chosen under Connect using usually behave this way. See [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix).

### Why do the times of the recordings differ from the clock of the phone?

The times belong to the clock of the device and are never converted. Correct the date, the time and the time zone on the device; see [“While a recording plays”](https://cam-hub.almx.cc/guide/playback.html#playback-playing).

### A camera works in the app of its maker, but not in Cam Hub. What helps?

Try another connection method under Advanced › Connect using (ONVIF, RTSP or a brand from the list), switch on ONVIF and RTSP on the device, create a separate ONVIF user where the device has its own list, and check the video format. Devices that need the cloud of their maker cannot be added. See [“Requirements and limits”](https://cam-hub.almx.cc/guide/brands.html#brands-requirements). When none of this helps, or when the device has a function that Cam Hub does not offer yet, tell the development team with Contact the Development Team at the end of the Settings tab; see [“Contacting the development team”](https://cam-hub.almx.cc/guide/settings.html#settings-contact).

### Can a device that accepts only HTTPS be added?

Yes. Turn on Advanced › Use HTTPS in the add-device form; Cam Hub then adds the device over HTTPS and trusts the certificate that it presents. This applies to devices connected with Auto-detect or ONVIF. A device that has already been added is switched on its device page. See [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https) and [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https).

### Why does Cam Hub ask for the passwords again after a move to a new iPhone, iPad or Mac?

The passwords did not arrive with the device list. Restore an iCloud backup of Cam Hub, which carries every password, or enter them again with Enter Password on each device page. See [“A device without a saved password”](https://cam-hub.almx.cc/guide/devices.html#devices-password-missing).

### How are the address or the password of a saved device changed?

The username and the password are changed with Edit Credentials on the device page; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). The address cannot be changed: a new address creates a new device, so delete the old one first. See [“The Add Device form”](https://cam-hub.almx.cc/guide/add.html#add-form).

### How many cameras can be watched without a plan?

Two enabled cameras in the whole app, and one recorder. YouTube live streams and Twitch channels do not count. See [“What each plan allows”](https://cam-hub.almx.cc/guide/plans.html#plans-tiers).

### Does a plan apply to all devices that use the same Apple Account?

Yes, on every iPhone, iPad and Apple TV that is signed in with the same Apple Account. On a new device, tap Restore Purchases. See [“Buying, subscribing and restoring purchases”](https://cam-hub.almx.cc/guide/plans.html#plans-subscribe).

### All data was deleted. Can the cameras be recovered?

Only from an iCloud backup that was made before, with Restore from iCloud (see [“Restoring from iCloud”](https://cam-hub.almx.cc/guide/share.html#share-restore)), or from a sharing code that was exported before (see [“Importing cameras”](https://cam-hub.almx.cc/guide/share.html#share-import)). Without either, the passwords of the cameras cannot be recovered, because the action removed them from this device. Plans are not affected by Delete All Data.

### Does the device report send the password?

No. The password is never part of the report, and nothing is sent unless the person chooses to email it. See [“Device report (experimental)”](https://cam-hub.almx.cc/guide/add.html#add-report).

### Why does the screen not turn off?

While a live picture or a recording is on the screen, the app keeps the screen awake. Leaving the video, or leaving the app, ends this. On Apple TV, the app keeps the Apple TV from going to sleep for as long as Cam Hub is the app in front, whatever screen it shows, so that the sleep setting of the Apple TV does not end a wall. Leaving the app ends this.

### Why does the picture stop when another app is opened?

Live video can continue in Picture in Picture, with sound when enabled. Other streams stop in the background, and talking ends. When the app returns, the streams connect again.
