# The Devices tab and cameras

Web page: https://cam-hub.almx.cc/guide/devices.html

> The Devices tab lists every recorder and camera that has been added, together with YouTube and Twitch streams added as cameras.

The Devices tab lists every recorder and camera that has been added, together with YouTube and Twitch streams added as cameras. Opening a device shows its cameras as live thumbnails. From there, cameras are renamed, disabled, paused or shown in a full-screen wall, the user name and password of the device are changed, and the disks of supported devices are checked. The limits of the plan decide which cameras can show a picture.

## The device list

Path: Devices tab at the bottom of the screen.

Each row shows the name of the device, its model and its address. The icon on the left marks a recorder or a camera. On the right, a connection indicator sits above a label that names the type: Recorder or Camera. The indicator reports whether the device accepts a connection on its HTTP port, or on its HTTPS port while HTTPS is on for the device (see [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https)), or on its RTSP port. The check starts every time the row appears on the screen and waits for an answer for about 4 seconds.

| Indicator | Meaning |
| --- | --- |
| Small spinning circle | The check is running. |
| Green Wi-Fi symbol | The device answered (Reachable). |
| Red, crossed-out Wi-Fi symbol | The device did not answer (Can't reach this device — check the network or firewall). The device may be switched off, on a different network, or blocked by a firewall. |
| Red play symbol or purple TV symbol | A YouTube stream or a Twitch channel. These have no device to test; see [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/devices.html#devices-streams). |

**What the green symbol means**

One port that accepts a connection is enough for the green symbol. It says nothing about the username, the password or the video. The sample cameras are not devices on the network; their rows show a green check mark instead of the indicator.

The plus button at the top right opens a menu. Add Device adds a recorder or a camera; see [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html). Where the services are offered, the menu also holds YouTube Live Stream and Twitch Channels, which add a live stream as a camera; see [“Adding YouTube live streams and Twitch channels”](https://cam-hub.almx.cc/guide/add.html#add-streams).

![The device list with three recorders and two cameras; each row has a green check mark and a type label on the right, and Edit and the plus button are at the top](https://cam-hub.almx.cc/guide/img/devices-list.jpg)

The device list

### Opening a device

1. Tap the Devices tab at the bottom of the screen.
   **Check:** The screen shows the device list. When no device has been added, the screen shows No Devices, the text Add your first camera or recorder to get started. and the Add Device button; see [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html).
   ![The Devices tab before any device is added, with the No Devices message and the Add Device button](https://cam-hub.almx.cc/guide/img/devices-empty.jpg)
   The Devices tab without devices
2. Tap a row in the list.
   **Check:** The device page opens; see [“The device page”](https://cam-hub.almx.cc/guide/devices.html#devices-page).

### Changing the order of the devices

1. Tap Edit in the top-left corner. The button is shown only while at least one device exists.
   **Check:** A drag handle appears on the right of every row, and the button now reads Done.
   ![The device list in edit mode, with a drag handle on the right of every row and the Done button at the top left](https://cam-hub.almx.cc/guide/img/devices-edit-mode.jpg)
   The device list in edit mode
2. Touch the handle of a row and drag the row to its new position.
   **Check:** The row stays at the new position.
3. Tap Done.
   **Check:** The list leaves edit mode. The order is stored. The device selection list in the Live tab uses the same order.

### Deleting a device

Deleting removes the device from Cam Hub. The device itself is not changed.

1. Swipe left on the row of the device.
   **Check:** A Delete button with a trash symbol appears on the right of the row. Even a full swipe only opens the confirmation; nothing is deleted without it.
   ![The device list after a swipe to the left on the first row: the row has moved to the left, and a round Delete button with a trash symbol is shown on its right](https://cam-hub.almx.cc/guide/img/devices-swipe-delete.jpg)
   The Delete button after a swipe to the left
2. Tap Delete.
   **Check:** The dialog Delete this device? appears. It names the device and the number of its cameras and states that the action cannot be undone. When a password is saved for the device, it also states that the password is removed.
   ![The confirmation dialog Delete this device? with the Delete button, shown over the device list](https://cam-hub.almx.cc/guide/img/devices-delete-confirm.jpg)
   The confirmation before a device is deleted
3. Tap Delete in the dialog. To keep the device, tap anywhere outside the dialog instead.
   **Check:** The row disappears. The device, its cameras, its saved password, its SNMP settings, its disk readings and any recordings downloaded from it as files (see [“While a recording plays”](https://cam-hub.almx.cc/guide/playback.html#playback-playing)) are removed from this iPhone or iPad. The device is also removed from the LiveView Mix wall, and from the choices of the Live tab and of Open on launch when it was selected there.

A deleted recorder no longer counts against the number of recorders that the plan allows; see [“Plan limits and enabling cameras”](https://cam-hub.almx.cc/guide/devices.html#devices-plan). To add the device again, see [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html).

## The device page

The device page shows an information card at the top, the Disk Health row for devices that support it, and, under the heading Cameras, the cameras of the device as thumbnails. The title is the name of the device. The thumbnails are arranged in as many columns as fit on the screen.

![The device page of a recorder: the information card at the top, the heading Cameras with three live thumbnails of the cameras below, and three buttons at the top right](https://cam-hub.almx.cc/guide/img/device-detail.jpg)

The device page

- **Information card**: shows the name and the type of the device and the rows Model, IP address, Port (the HTTP port), HTTPS (the HTTPS port, only while HTTPS is on), Username (only if a username is saved), Serial number, Firmware and Cameras (the number of cameras). The serial number and the firmware appear only when the device reports them. For a camera added over plain RTSP and for a device in camera mode, the row RTSP Port replaces Port. For a YouTube or Twitch stream, the row Link replaces IP address and Port.
- **Disk Health**: opens the disk report of the device; see [“Disk Health”](https://cam-hub.almx.cc/guide/devices.html#devices-health). An orange triangle or a red symbol on the right of the row repeats the worst disk verdict of the last reading.
- **Thumbnails**: a recorder shows one thumbnail per camera; a standalone camera shows one thumbnail. The lower-left corner of every thumbnail shows the number and the name of the camera. The thumbnails use SD or HD according to Settings › Default quality › Multiple cameras (SD unless changed). A change in Settings applies to this page at once; the page has no SD/HD button of its own.
- **Refresh**: Cam Hub reads the camera list from the device when the page opens, at most once a minute for the same device, and every time the page is pulled down. Names and online states are updated, cameras that the device has added appear, and cameras that the device has removed disappear. A new camera is enabled only while the plan has a free place, and cameras with a signal get the free places first (see [“Plan limits and enabling cameras”](https://cam-hub.almx.cc/guide/devices.html#devices-plan)); a new camera without a place is shown as Disabled. Cameras that were already listed stay enabled or disabled as they were, and names that were set in Cam Hub are kept. When the device does not answer, or returns a list that looks incomplete (no camera at all, or a single camera in place of several), the list stays as it was and no message is shown.
- **Refused sign-in**: when the device refuses the saved user name or password during the refresh, the message Wrong username or password. and the button Edit Credentials appear above the thumbnails; see [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials).
- **No saved password**: when no password is saved for the device on this iPhone or iPad, a message with the buttons Enter Password and Restore from iCloud appears above the thumbnails; see [“A device without a saved password”](https://cam-hub.almx.cc/guide/devices.html#devices-password-missing).
- **No cameras**: when the device reports no camera, the page shows No cameras found. and the button Refresh, which reads the camera list again.

The three buttons at the top right are, from left to right: the black-bar button, Full Screen Wall and the pencil. For a device that signs in with a user name and password, the pencil (Edit Device) opens a menu with Rename and Edit Credentials, and with HTTPS when the device serves HTTPS or has it turned on; see [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https). For the sample cameras and for YouTube and Twitch streams, the pencil is the Rename button itself.

**iPhone Duo held like a book**

When an iPhone Duo is half open with the fold running from top to bottom, the device page shows the thumbnails on one half and the page of one camera on the other. A tap on a thumbnail shows that camera on the other half instead of opening a new page; at first, the first camera that can show a picture is shown. See [“The view on a folded iPhone Duo”](https://cam-hub.almx.cc/guide/single.html#single-duo).

### Hiding or showing the details

1. Tap the arrow on the right of the information card (Hide details).
   **Check:** The rows below the name disappear, and the arrow changes direction (Show details). Tapping it again shows the rows. The choice is stored for each device.

### Renaming a device

1. Tap the pencil button at the top right of the device page.
   **Check:** For a device that signs in with a user name and password, a menu with Rename, Edit Credentials and, where offered, HTTPS opens. For other devices, the dialog of the next step opens at once.
2. When the menu is shown, tap Rename.
   **Check:** The dialog Rename Device opens, with the text Give this device a name you'll recognize. and the current name in the Name field.
   ![The Rename Device dialog with the Name field, the Cancel button and the Save button](https://cam-hub.almx.cc/guide/img/device-rename-alert.jpg)
   The Rename Device dialog
3. Enter the new name in the Name field.
   **Check:** The field shows the new name.
4. Tap Save.
   **Check:** The title of the page and the device list show the new name. An empty name is ignored and the old name stays. The name is stored in Cam Hub only; the device is not changed.

### Changing the handling of black bars on this page

The black-bar button is the left one of the three buttons. Each tap selects the next of three modes; after the third mode the first one returns.

| Mode | Effect |
| --- | --- |
| Default | The whole picture is shown. Black bars appear where the shape of the picture differs from the shape of the thumbnail. |
| Enlarge to fill | The picture is enlarged in proportion until it fills the thumbnail. The edges of the picture are cut off. |
| Stretch to fill | The picture is stretched until it fills the thumbnail. The picture is distorted. |

1. Tap the left button of the three buttons at the top right.
   **Check:** All thumbnails change to the next mode, and the icon of the button changes to match the current mode.

The first mode comes from Settings › Picture › Black bars. A change made on this page applies to this page only and is not stored.

## Changing the user name and password of a device

When the password of a device is changed on the device itself, for example by an installer or after a reset, Cam Hub can no longer sign in, and the thumbnails show Wrong username or password. Edit Credentials stores the new user name and password for the same device. The cameras, their names, the enabled and paused choices and the places on LiveView Mix walls stay as they are; deleting the device and adding it again would lose them.

Edit Credentials is offered for every device that signs in with a user name and password. It is not offered for the sample cameras or for YouTube and Twitch streams. The address and the ports of the device are not changed here.

1. Open the device page of the device.
   **Check:** The device page is shown. When the last refresh was refused, the message Wrong username or password. and the button Edit Credentials appear above the thumbnails; that button opens the same screen as step 3.
   ![The device page of a sample recorder whose password was refused: the message Wrong username or password. with the Edit Credentials button, and the thumbnails with the same message above the camera names](https://cam-hub.almx.cc/guide/img/device-credentials-banner.jpg)
   The message after a refused sign-in
2. Tap the pencil button (Edit Device) at the top right.
   **Check:** A menu with Rename and Edit Credentials opens; HTTPS follows for a device that offers it.
   ![The pencil menu open at the top right of a device page, with Rename and Edit Credentials](https://cam-hub.almx.cc/guide/img/device-edit-menu.jpg)
   The pencil menu
3. Tap Edit Credentials.
   **Check:** The screen Edit Credentials opens. Its section is headed with the name of the device and holds Username, filled in with the current user name, and an empty Password field, where the cursor is. The note below the fields reads The new credentials are checked on the device before they are saved. Its cameras, their names and your LiveView Mix walls stay as they are.
   ![The Edit Credentials screen: the device name above the user name and an empty password field, the note that the new credentials are checked before they are saved, and Cancel and Save at the top](https://cam-hub.almx.cc/guide/img/edit-credentials.jpg)
   The Edit Credentials screen
4. When the user name has changed as well, correct it in Username.
   **Check:** The field shows the user name. Save is unavailable while Username is empty.
5. Enter the new password in Password.
   **Check:** The field shows one dot per character. An empty password is accepted, as when a device is added.
6. Tap Save.
   **Check:** A spinner replaces Save while Cam Hub signs in to the device once with the new credentials and reads its camera list. When the device accepts them, the screen closes, the thumbnails connect again with the new credentials, and the camera list is refreshed. When it does not, the screen stays open, nothing is saved, and the reason appears in red, for example Wrong username or password. or Device unreachable. Check the address and your network.

Tap Cancel to close the screen without saving; a check that is still running is stopped and nothing is changed. The new user name must not be one that another saved device at the same address and port already uses; in that case the screen shows Another device at this address already uses that username.

**One sign-in per device**

Many recorders and NAS units lock the account, or the address of the iPhone or iPad, after a few failed sign-ins, and the lock also affects other apps. Cam Hub therefore checks new credentials with a single sign-in through the connection the device was added with, instead of trying several connection methods. For most devices, the thumbnails of a wall also sign in once for the whole device: when the device refuses, every thumbnail of that device shows the failure at once, and Cam Hub tries the same credentials again only after about a minute or when Cam Hub returns to the foreground. Saving new credentials starts over at once.

## A device without a saved password

Cam Hub stores the password of each device in the Keychain of the iPhone or iPad. When the contents of the iPhone or iPad move to a new one, the passwords can move with them; an iCloud backup or a sharing code of Cam Hub carries every password that is saved on the iPhone or iPad where it is made (see [“What backups and codes contain”](https://cam-hub.almx.cc/guide/share.html#share-contents)). A device list that arrives without its passwords, for example on a new iPhone, iPad or Mac that was set up without the Keychain of the old one, shows the state below. Cam Hub then sends nothing to the device: it does not sign in with an empty password, and it does not report a wrong password.

1. Open the device page of the device.
   **Check:** Above the thumbnails, the page shows No password is saved for this device on this iPhone, iPad or Mac. This can happen after moving to a new one. Enter it again, or restore your iCloud backup. with the buttons Enter Password and Restore from iCloud. The thumbnails show No password saved. Enter it again under Devices.
   ![The device page of a sample recorder without a saved password: the message with the buttons Enter Password and Restore from iCloud, and thumbnails that read No password saved. Enter it again under Devices.](https://cam-hub.almx.cc/guide/img/device-password-missing.jpg)
   A device without a saved password
2. Tap Enter Password to type the password of this device, or Restore from iCloud to bring back the passwords of every device from an iCloud backup.
   **Check:** Enter Password opens the screen Edit Credentials, described in [“Changing the user name and password of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-credentials). Restore from iCloud opens the page described in [“Restoring from iCloud”](https://cam-hub.almx.cc/guide/share.html#share-restore).

Once the password is saved or restored, the message disappears and the thumbnails connect again. A restore brings back the passwords of all devices at once; without a backup, they are entered device by device.

## HTTPS for a saved device

A device that serves HTTPS on its web interface can be controlled over HTTPS instead of plain HTTP. HTTPS is off unless it is turned on for the device. With HTTPS, Cam Hub accepts only the certificate that was trusted when HTTPS was turned on, or a certificate that a public certificate authority issued for the address of the device, so that automatic renewals of such a certificate keep working. Video fetched over RTSP is not encrypted by this setting.

The pencil menu offers HTTPS for a device that answered over HTTPS, and for a device that has HTTPS turned on. Cam Hub asks the device without signing in: it only checks whether a port presents a certificate. A device that answered is remembered for a week, one that did not for a day; pulling the device page down asks again at once. On Apple TV, which has no pull-down, a device that did not answer is asked again when its device page is opened more than an hour later. The item is not offered for devices connected through the own protocol of a device family, through RTSP or through a brand from the list, nor for the sample cameras and YouTube and Twitch streams.

### Turning HTTPS on

1. On the device page, tap the pencil button (Edit Device) at the top right, then tap HTTPS.
   **Check:** The screen HTTPS opens with the name of the device as the heading of its section. While Cam Hub asks the device, it shows Checking HTTPS…; then it shows Port, the port on which the device answered, and Certificate (SHA-256), the fingerprint of the certificate that the device presents now, in four lines.
   ![The HTTPS screen of a sample recorder: the Use HTTPS switch, the port, the certificate fingerprint in four lines, and the note below the section](https://cam-hub.almx.cc/guide/img/device-https.jpg)
   The HTTPS screen
2. Where possible, compare the fingerprint with the certificate of the device's own web page, for example in the certificate details of a browser.
   **Check:** The fingerprints are identical. When they differ, another device may be in between; leave HTTPS off.
3. Turn on Use HTTPS, then tap Save.
   **Check:** A spinner replaces Save while Cam Hub signs in to the device over HTTPS with the saved credentials and reads its camera list. When this succeeds, the screen closes, the thumbnails connect again, and the information card shows the row HTTPS with the port. When it does not, the screen stays open, nothing is saved, and the reason appears in red.

- When the device does not answer over HTTPS, the screen shows This device did not answer over HTTPS just now. in orange, and the switch cannot be turned on.
- The note below the section reads Off unless you turn it on. With HTTPS, Cam Hub talks to this device encrypted and accepts only the certificate shown here, or a certificate that a public certificate authority issued for this address, so automatic renewals keep working; if you can, compare it with the one on the device's own web page. Video sent over RTSP is not encrypted by this setting.
- **Turning HTTPS off**: turn off Use HTTPS and tap Save. Cam Hub first checks that the device answers over plain HTTP with the saved credentials. When it does not, nothing is changed and the screen shows This device did not answer over plain HTTP, so HTTPS stays on. Turning HTTPS off forgets the trusted certificate, so turning it on again checks the certificate afresh.
- **Changed certificate**: when the device presents a certificate other than the trusted one, and no public certificate authority issued it for the address, Cam Hub does not connect, and the thumbnails show This device's security certificate has changed. Check it under HTTPS on the device's page. The HTTPS screen then shows the new fingerprint with The device now presents a different certificate from the one trusted when HTTPS was turned on. Save to trust it only if you know why it changed, for example after a reset. Save trusts the new certificate after the same check as when HTTPS is turned on.
- When the device answers on another HTTPS port with the same certificate, the screen shows the new port, and Save stores it without a warning.
- The HTTPS setting, with its port and trusted certificate, travels with iCloud backups and sharing codes, but a restore or an import never turns HTTPS off; see [“What backups and codes contain”](https://cam-hub.almx.cc/guide/share.html#share-contents).

## Disk Health

Disk Health reports the state of the disks of a recorder or a NAS: whether each disk is healthy, its temperature and the drive's own S.M.A.R.T. data, so that a failing disk can be replaced before recordings are lost. Cam Hub only reads this information; nothing on the device is changed.

The row Disk Health appears on the device page of devices that can report their disks: devices added with a brand connection that supports it (see [Chapter 16, “Supported brands and connection methods”](https://cam-hub.almx.cc/guide/brands.html)), and NAS units that share their disk health over SNMP. Devices added through ONVIF or with a stream address, YouTube and Twitch streams, and the sample cameras do not show the row.

### Opening Disk Health

1. Open the device page of the recorder or NAS.
   **Check:** The row Disk Health appears below the information card. An orange triangle on the right means that a disk needed attention at the last reading; a red symbol means that a disk was failing.
   ![The device page of a sample recorder with the Disk Health row and an orange warning triangle, between the information card and the heading Cameras](https://cam-hub.almx.cc/guide/img/disk-health-row.jpg)
   The Disk Health row with a warning
2. Tap Disk Health.
   **Check:** The page Disk Health opens and reads the device. For a NAS without SNMP settings, the page shows This NAS shares its disk health over SNMP. Set it up once to see S.M.A.R.T. data, temperatures and the state of its volumes. and the button Set Up SNMP; see "Setting up SNMP on a NAS" below. When the device cannot be read, the page shows the reason and Try Again, and for a NAS also SNMP Settings.
   ![The Disk Health page of a sample recorder: the first disk marked Needs attention with Status, Capacity, Temperature and Powered on, an orange line about the drive running warm, and the second disk marked Healthy](https://cam-hub.almx.cc/guide/img/disk-health-recorder.jpg)
   Disk Health with a warm drive (temperatures in the unit of the iPhone)
3. Pull the page down to read the device again.
   **Check:** The page shows the new reading. When the new reading fails, the previous one stays on the page, with the reason above it and the note Showing the last reading. Pull down to try again.

### What the page shows

| Section | Content |
| --- | --- |
| One section per disk, headed with its name and type | The verdict (see the next table); Status, the state that the device reports for the disk, in the language of Cam Hub (for example Normal, Sleeping, Not installed or From another recorder; a word that Cam Hub does not know is shown as the device sends it); Capacity; Temperature; Powered on in days and years; one sentence per finding; counters that have risen since Cam Hub first read the disk; and S.M.A.R.T. details, which lists every attribute with its current value, its worst value and its limit (value · worst · limit), in red when it has failed. When a device does not report S.M.A.R.T. data for a disk, the section says so and shows the state of the disk only. |
| Volumes (NAS) | Each volume or disk array with its state (for example Normal, Degraded or Crashed) and its free space. |
| Device | System temperature (NAS), Uptime, failed parts that the device reports (power supply, fan), and the last restarts that Cam Hub noticed (The device restarted around Oct 14, 3:12 AM.), in orange when they happened within the last week. |
| Performance (NAS) | CPU, Load (1 min) and Memory (used of total, with a bar). |
| Network (NAS) | Each network port with its state and speed, the incoming and outgoing traffic, a warning when a connected port runs below 1000 Mbps or has counted 100 errors or more, and a chart of the traffic over the last few minutes. |
| Disk activity (NAS) | Reading, writing and how busy each disk is, with a chart of the writing over the last few minutes. |

While the page of a NAS is open, the sections Performance, Network and Disk activity are read again every 5 seconds; the speeds are averaged over about the last half minute.

| Verdict of a disk | Meaning |
| --- | --- |
| Healthy (green) | Nothing to do. A drive powered on for 5 years or more is noted with a hint to plan a replacement. |
| Needs attention (orange) | The drive has not failed, but something is worth acting on: an attribute within a few points of its limit, sectors that were remapped, wait to be remapped or cannot be read, data errors between the disk and the device, retries to spin up, a temperature of 55 °C (131 °F) or more, or a disk state other than normal, for example not formatted. |
| Failing (red) | The device or the drive reports a failure: a disk state such as failed or error, a failed self-assessment or self-test, or an attribute at its limit. |

The symbol on the Disk Health row of the device page shows the worst disk verdict of the last reading. The state of volumes and failed parts are shown on the page itself, in the sections Volumes and Device.

Temperatures are shown in the unit set for the iPhone or iPad in the iOS Settings app under General › Language & Region: Celsius or Fahrenheit, following the region unless changed there. The warning about a hot drive uses the same unit, for example Running warm at 133°F. Years above 131°F shorten a drive's life; check ventilation.

### Setting up SNMP on a NAS

A NAS reports its disks over SNMP, a read-only service that answers anyone who knows its community name. First switch on SNMP in the management interface of the NAS: turn on the SNMP service, choose `SNMPv1/v2c` and set a community name. The iPhone or iPad must be able to reach the NAS on the SNMP port, usually in the same local network. A NAS set to `SNMPv3` only is not supported. The note on the SNMP Settings screen names the menu of the NAS where SNMP is switched on.

1. On the Disk Health page of the NAS, tap Set Up SNMP. Once settings exist, tap SNMP Settings (the gear at the top right) instead.
   **Check:** The screen SNMP Settings opens, with the fields Community (`public` on the first visit) and Port (`161`), and a note on where to switch SNMP on.
   ![The SNMP Settings screen of a sample storage device: Community public, Port 161, the note on turning SNMP on, and Cancel and Save at the top](https://cam-hub.almx.cc/guide/img/snmp-settings.jpg)
   The SNMP Settings screen
2. Enter the community name that is set on the NAS in Community.
   **Check:** The field shows the community name.
3. Change Port only when the NAS answers SNMP on a port other than `161`.
   **Check:** The field shows the port.
4. Tap Save.
   **Check:** The screen closes, and Disk Health reads the NAS. When a field is empty or the port is not between 1 and 65535, the screen stays open with Enter a community name and a port from 1 to 65535. When the NAS does not answer, the page says so, names the port it asked on, and asks to check that SNMP is switched on and that the community name matches; a blocked port has the same effect. A NAS does not answer a community name it does not know, so a wrong name looks the same as a NAS that cannot be reached.

When a NAS is added with Auto-detect and has no SNMP settings yet, the same screen opens right after the device has been added, as an optional step: Save stores the settings, and Not Now closes the screen. The device is added either way, and SNMP can be set up later from Disk Health; see [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html).

The SNMP settings are stored for each device in the Keychain of the iPhone or iPad and are deleted with the device. They are included in share codes and iCloud backups, so Disk Health works after an import or a restore without being set up again; see [Chapter 10, “Sharing and backup”](https://cam-hub.almx.cc/guide/share.html).

## YouTube and Twitch streams

A YouTube live stream or a Twitch channel that was added as a camera (see [“Adding YouTube live streams and Twitch channels”](https://cam-hub.almx.cc/guide/add.html#add-streams)) appears in the device list as a single camera. Its row shows the name, the model (YouTube Live or Twitch) and the short link, for example `youtu.be/…` or `twitch.tv/…`. In place of the connection indicator, the row shows a red play symbol for YouTube or a purple TV symbol for Twitch.

- **Device page**: the information card shows Model, Link (the short link) and Cameras. There is no Disk Health row and no Edit Credentials; the pencil renames the stream.
- **Thumbnail**: the service's own player shows the stream, without sound and without a name label over it. A tap opens the stream full screen; see [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/single.html#single-streams). The long-press menu offers Rename Camera and Disable or Enable.
- **Plan**: these streams never count toward the plan and never show a still picture in place of the stream. They can always be enabled.
- **Terms not yet agreed**: a stream that reached this iPhone or iPad without the add form, for example through a share code or a backup, shows only its name and Agree to YouTube's terms to play this stream. or Agree to Twitch's terms to play this channel. A tap opens the full-screen view, where Review Terms… shows the terms with Agree and Continue. Once agreed, every stream of that service plays.
- **Not available**: YouTube and Twitch are not available in some countries and regions. There, a stream on the list shows only its name and Not available in this region or language.
- **Deleting**: swipe left on the row and confirm, as for any device; see [“The device list”](https://cam-hub.almx.cc/guide/devices.html#devices-list). The dialog does not mention a password, because none is saved.

## What a thumbnail shows

The content of a thumbnail depends on the state of the camera. The table lists the states in the order in which Cam Hub decides between them. A tap opens the single-camera view only for an online camera that is enabled, within the plan and not paused; see [Chapter 6, “Single-camera view”](https://cam-hub.almx.cc/guide/single.html). A tap on a disabled or paused thumbnail offers to switch it back on. YouTube and Twitch thumbnails are described in [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/devices.html#devices-streams).

| Thumbnail | Meaning | Tapping the thumbnail |
| --- | --- | --- |
| Grey, with a pause symbol and Paused | The video of the camera was paused by hand. The camera does not stream, and it keeps its place in the plan. | A dialog with the name of the camera offers Resume Video and Cancel. |
| Disabled | The camera is disabled. It does not stream and does not use a place in the plan. | A dialog with the name of the camera offers Enable and Cancel; see [“Plan limits and enabling cameras”](https://cam-hub.almx.cc/guide/devices.html#devices-plan). |
| A darkened still picture with a crown and License limit reached. Live view unavailable. | The camera is enabled, but the plan does not cover it. The picture is one snapshot of the camera; no video is played. | The plans page opens with the reason; see [“Cameras the plan does not cover”](https://cam-hub.almx.cc/guide/plans.html#plans-locked). |
| Live picture | The camera is enabled, within the plan, not paused, and the device reports a signal. A spinner shows while the connection is made. | The single-camera view opens. |
| Failure message on a dark background | The camera is in order, but the stream could not be opened. Cam Hub tries again by itself, with growing pauses between the attempts. After a refused user name or password, Cam Hub tries at most once more and then stops, so that the device does not lock the account; the message stays until the page is opened again or Cam Hub returns to the foreground. Without a saved password, the message reads No password saved. Enter it again under Devices., and Cam Hub does not contact the device; see [“A device without a saved password”](https://cam-hub.almx.cc/guide/devices.html#devices-password-missing). The message sits above the number and name of the camera; on a small thumbnail, the symbol is left out so that the whole message fits. | The single-camera view opens. |
| Grey, with a crossed-out camera and No signal | The device reports that the camera has no signal. | Nothing happens. |

Not every device reports a missing signal for each camera. For cameras of such devices, a stream that cannot be opened shows a failure message instead of No signal.

A paused camera always shows Paused, even when it is disabled or beyond the plan. A tap on such a thumbnail offers Enable when the camera is disabled, and opens the plans page when the plan does not cover the camera. A paused camera that is disabled does not use a place in the plan. Resume Video stays available in the long-press menu under Bandwidth.

![The device page of a recorder with six cameras: one live thumbnail and thumbnails for Disabled, a camera beyond the plan, Paused and No signal](https://cam-hub.almx.cc/guide/img/device-tile-states.jpg)

Thumbnails in different states

**Hide offline cameras affects the walls only**

The setting Hide offline cameras removes cameras without a signal from the live walls. The device page always lists every camera and shows the ones without a signal in grey. LiveView Mix walls are not affected by the setting.

## Camera options (long press)

A long press on a thumbnail opens a menu with the options below.

Long-pressing a camera tile opens its menu; Disable turns the tile into a Disabled tile.

![The menu after a long press on a thumbnail, with Rename Camera, Disable and Pause Video](https://cam-hub.almx.cc/guide/img/channel-menu.jpg)

The menu of a camera

| Menu item | Effect | Uses a place in the plan |
| --- | --- | --- |
| Open in New Window | Offered on iPad and on the inner display of iPhone Duo. Opens the camera in a window of its own; see [“A camera in a window of its own”](https://cam-hub.almx.cc/guide/single.html#single-window). | None. |
| Rename Camera | Sets a name of your own for the camera. | None. |
| Your plan › Disable or Enable | Only the item that matches the current state is offered. A disabled camera does not stream and shows Disabled. | A disabled camera releases its place. |
| Bandwidth › Pause Video or Resume Video | Offered for cameras of a recorder only. A paused camera stops streaming, which saves bandwidth, and shows Paused. | A paused camera keeps its place. |

### Renaming a camera

1. Long press the thumbnail of the camera.
   **Check:** The menu of the camera opens.
2. Tap Rename Camera.
   **Check:** The dialog Rename Camera opens, with the text Name this camera yourself. The device's own name is kept underneath, so refreshing the device won't overwrite yours., the current name in the Name field and the buttons Use Device Name, Save and Cancel.
   ![The Rename Camera dialog with the Name field and the buttons Use Device Name, Save and Cancel; the keyboard is open below the dialog](https://cam-hub.almx.cc/guide/img/channel-rename-alert.jpg)
   The Rename Camera dialog
3. Enter the new name in the Name field.
   **Check:** The field shows the new name.
4. Tap Save.
   **Check:** The lower-left corner of the thumbnail shows the new name. The same name is used on the Live tab, on LiveView Mix walls and as the title of the single-camera view. An empty name, or the name that the device reports, returns the thumbnail to the name of the device.
5. To return to the name that the device reports, repeat the first two steps and tap Use Device Name.
   **Check:** The thumbnail shows the name of the device again.

A name set in Cam Hub is not overwritten when the camera list is refreshed, and it is included in backups; see [Chapter 10, “Sharing and backup”](https://cam-hub.almx.cc/guide/share.html).

### Pausing and resuming the video of a recorder camera

1. Long press the thumbnail of a camera of a recorder.
   **Check:** The menu shows the section Bandwidth.
2. Tap Pause Video.
   **Check:** The thumbnail turns grey and shows Paused. Every screen that shows this camera treats it as paused.
3. To resume, tap the paused thumbnail and then Resume Video.
   **Check:** The live picture returns. Resume Video is also in the long-press menu.

## Plan limits and enabling cameras

A camera is either enabled or disabled. An enabled camera uses one place of the plan. Only enabled cameras that the plan covers play live video; an enabled camera beyond the limits shows a still picture and License limit reached. Live view unavailable., and a line above the thumbnails reads, for example, Your plan can play 2 cameras. The others show a still picture. The limits are listed below; the plans themselves are described in [Chapter 11, “Plans and limits”](https://cam-hub.almx.cc/guide/plans.html).

| Plan | Standalone cameras | Cameras on recorders | Recorders that can be added |
| --- | --- | --- | --- |
| Free | At most 2 enabled cameras in total, counting standalone cameras and cameras on recorders together. Enabled cameras on recorders must all belong to the same recorder. | At most 2 enabled cameras in total, counting standalone cameras and cameras on recorders together. Enabled cameras on recorders must all belong to the same recorder. | 1 |
| One-time purchase | At most 6 enabled cameras in total, counting standalone cameras and the cameras on the recorders together. | At most 6 enabled cameras in total, counting standalone cameras and the cameras on the recorders together. | 2 |
| Camera plan | Enabled cameras up to the limit of the plan: 8, 16 or unlimited. | As on the free plan: 2 enabled cameras, all on one recorder. | 1 |
| NVR plan | As on the free plan: 2 enabled cameras. | Every camera of the recorders that the plan covers. | 2, 4 or unlimited |

- The plans can be held together. The limits are never added: standalone cameras follow the camera plan and recorders follow the NVR plan, and the one-time purchase applies only to what no subscription covers; see [“How plans combine”](https://cam-hub.almx.cc/guide/plans.html#plans-stack).
- Each control panel on a LiveView Mix page that is shown counts as one camera against the camera limit. Real cameras keep their picture first; panels beyond the limit show a crown and Not in your plan. See [Chapter 8, “LiveView Mix”](https://cam-hub.almx.cc/guide/lvm.html).
- A recorder counts toward the number of recorders as soon as it has been added, whether or not any of its cameras is enabled. The sample cameras count like real devices.
- When a device is added, and whenever its camera list is read again and contains new cameras, the free places of the plan go to the new cameras in this order: first the cameras that the device reports with a signal, then the cameras without a signal, each group in the order in which the device lists them. New cameras that get no place are shown as Disabled. Cameras that were already listed stay enabled or disabled as they were. Example: on the Free plan, with no other camera enabled, a recorder whose cameras 1 and 2 have no signal and whose cameras 3 and 4 have a signal starts with cameras 3 and 4 enabled; cameras 1 and 2 are shown as Disabled.
- YouTube and Twitch streams are not counted and always play; see [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/devices.html#devices-streams).
- When a plan ends or its limits fall below the number of enabled cameras, the stored choices are kept. The cameras beyond the limits show a still picture: standalone cameras keep their live picture first, then cameras on recorders, each in the order in which the devices were added and in the order of the camera numbers.
- When both limits are unlimited, every camera is enabled automatically, and the page Choose which cameras to show is not offered.

### Enabling a disabled camera

Prerequisite: the thumbnail of the camera shows Disabled.

1. Long press the thumbnail of the disabled camera.
   **Check:** The menu shows Enable below Your plan. A tap on the disabled thumbnail offers Enable as well.
   ![The menu after a long press on a disabled thumbnail: Rename Camera, then Enable under Your plan, then Pause Video under Bandwidth; the thumbnails behind the menu show Disabled](https://cam-hub.almx.cc/guide/img/devices-channel-menu-enable.jpg)
   The menu of a disabled camera
2. Tap Enable.
   **Check:** When the plan has a free place, the thumbnail starts to show the live picture; the procedure ends here. When the limit has been reached, the plans page opens with a message and the camera stays disabled. For a standalone camera the message is You've reached the Free plan's limit of 2 enabled cameras. on the free plan, or, while a plan is held, You've reached your plan's limit of 8 enabled cameras. with the camera limit of that plan. With the one-time purchase it is You’ve reached the limit of 6 cameras, including those connected to recorders. To turn on another camera, first turn one off in “Choose which cameras to show.” For a camera of a recorder that the plan does not cover it is Subscribe to an NVR plan to use this recorder in Cam Hub.
   ![The plans page opened from a recorder camera that the plan does not cover: a banner with a crown symbol and the reason at the top, below it the heading Choose a plan](https://cam-hub.almx.cc/guide/img/devices-plan-reason.jpg)
   The plans screen with the reason at the top
3. Tap Done to close the plans page.
   **Check:** The device page is shown again.
4. Long press the thumbnail of an enabled camera that is not needed.
   **Check:** The menu of the camera opens.
5. Tap Disable.
   **Check:** The thumbnail shows Disabled, and its place in the plan is free.
6. Repeat the first two steps for the camera that should be shown.
   **Check:** The thumbnail shows the live picture.

## Choosing which cameras show

Path: Settings › Choose which cameras to show

This page lists the cameras of all devices in one place, so that the places of the plan can be assigned across devices without opening each device page. The item is offered only while at least one of the two limits of the plan applies.

1. Tap the Settings tab at the bottom of the screen.
   **Check:** The screen shows the settings.
2. In the Subscription section, tap Choose which cameras to show.
   **Check:** The page Choose which cameras to show opens. The section Your plan shows the rows Cameras (for example 2 cameras or Unlimited) and Recorders, and the note Turn on the cameras you want to watch. The Free plan shows 2 cameras on a single recorder. Below it, one section per device lists every camera with its number, its name and a switch.
   ![The page Choose which cameras to show on the Free plan: Your plan with Cameras and Recorders, the note about the Free plan, and the cameras of each sample recorder with a switch each](https://cam-hub.almx.cc/guide/img/license-choose-cameras.jpg)
   Choose which cameras to show
3. Turn off the switch of a camera that is not needed.
   **Check:** The switch is off. The camera is disabled and its place in the plan is free. Turning a switch off is always possible.
4. Turn on the switch of the camera that should be shown.
   **Check:** The switch is on when the plan has a free place. When it has not, the plans page opens with a message and the switch stays off. On the free plan, the message On the Free plan, the cameras you show must all be on one recorder. appears when a camera of a second recorder is turned on.
5. Tap the back button in the top-left corner to leave the page.
   **Check:** The choices apply everywhere: walls and the device pages show a picture for the enabled cameras within the plan only.

When no device has been added, the page shows No Devices, Add a device first, then choose its cameras here. and the Add Device button.

## The full-screen wall of a device

The full-screen wall shows all enabled cameras of one device edge to edge. It opens from the device page and from the Live tab (see [“The Full Screen Wall”](https://cam-hub.almx.cc/guide/live.html#live-wall)), and it follows the way in which the iPhone is held: upright, the thumbnails keep their 16:9 shape and are stacked in rows of one or two (see the Layout button below); sideways, two rows fill the height. A device with only one enabled camera shows that camera over the whole screen. On an iPhone held sideways, the buttons stand in a column at the right edge instead: the close button at the top, the others at the bottom. The wall then uses the full height beside them.

1. Tap the Full Screen Wall button (second of the three buttons) at the top right of the device page.
   **Check:** The wall covers the screen. It shows the enabled cameras of the device; cameras beyond the plan show a still picture and License limit reached. Live view unavailable. When no camera is enabled, the screen shows No Enabled Cameras and Enable cameras on the device page.
   ![The full-screen wall of a recorder with the close button at the top left and, at the top right, the SD button, the layout button and the black-bar button](https://cam-hub.almx.cc/guide/img/fullwall-controls.jpg)
   The full-screen wall and its buttons
2. When more cameras exist than fit on the screen, scroll the wall vertically in upright orientation, or swipe sideways in landscape orientation.
   **Check:** The next cameras or the next page appear. When the wall is divided into pages, dots at the bottom show the current page.
3. Tap a thumbnail that shows a picture.
   **Check:** A close-up of that camera opens over the wall, with Back and the camera name at the top.
   ![The close-up of one camera over the wall: the back button and the camera name at the top left, the Recordings button with a clock symbol at the top right, the picture across the middle of the black screen, and the camera control button at the lower right](https://cam-hub.almx.cc/guide/img/fullwall-closeup.jpg)
   The close-up of a camera
4. Tap Back at the top left of the close-up.
   **Check:** The wall is shown again.
5. Tap Close (the cross at the top of the wall).
   **Check:** The screen returns to the device page or to the Live tab.

| Button of the wall | Function |
| --- | --- |
| Close (top left; on an iPhone held sideways, at the top of the column of buttons) | Closes the wall. |
| SD or HD | Switches all cameras of the wall at once (Switch all cameras to HD or Switch all cameras to SD). The text on the button is the current quality. The wall starts with the quality of Settings › Default quality › Multiple cameras. The change is not stored. |
| Layout | Switches between one and two thumbnails per row. This choice is stored. |
| Black-bar button | Cycles through Default, Enlarge to fill and Stretch to fill, as on the device page. The change is not stored. |

- **Close-up**: the picture uses the quality of Settings › Default quality › Single camera (HD unless changed), and the buttons of the wall are not shown. Spread two fingers to enlarge the picture up to 5 times, drag to move it while it is enlarged, and double-tap to switch between normal size and 2 times.
- **Speaker** (lower left): appears when the camera sends sound; see [“Snapshot, sound and quality”](https://cam-hub.almx.cc/guide/single.html#single-controls).
- **Camera control** (lower right): appears when the camera can be moved or zoomed; see [“PTZ control: moving the camera”](https://cam-hub.almx.cc/guide/single.html#single-ptz).
- **Recordings** (top right): appears for devices that support playback. It opens the single-camera view of the camera over the wall, with Done in the top-right corner to return; see [Chapter 7, “Recording playback and speed”](https://cam-hub.almx.cc/guide/playback.html).
- The setting Edge-to-edge video and the setting Hide offline cameras apply to the wall. A tap on the still picture of a camera beyond the plan opens the plans page.
- For a YouTube or Twitch stream, the wall shows no SD/HD button and no black-bar button, because the service's player decides both.

## SD and HD on device screens

SD is the lighter picture and HD the sharper one. Which of the two is used depends on the screen. The starting values come from Default quality in the settings.

| Screen | Starting quality | Switching on the screen |
| --- | --- | --- |
| Thumbnails on the device page | Multiple cameras (SD unless changed); follows the setting at once. | None. |
| Full-screen wall | Multiple cameras. | The SD/HD button switches all cameras. The change is not stored. |
| Live tab | Multiple cameras. | The SD/HD button in the top bar switches all cameras; see [“SD and HD on a wall”](https://cam-hub.almx.cc/guide/live.html#live-quality). |
| Close-up in the full-screen wall | Single camera (HD unless changed). | None. |
| Single-camera view | Single camera. | The SD/HD switch below the picture, when the device offers two streams. The change is not stored; see [“Snapshot, sound and quality”](https://cam-hub.almx.cc/guide/single.html#single-controls). |
| LiveView Mix wall | Each camera slot has its own choice, SD unless changed, set while the wall is arranged. The close-up of a camera on the wall always uses HD. | See [Chapter 8, “LiveView Mix”](https://cam-hub.almx.cc/guide/lvm.html). |
| Recording playback | The recorded stream is played. There is no choice between SD and HD. | None. |

Some devices provide only one stream for a camera. For those, SD and HD show the same picture, and the SD/HD switch of the single-camera view is not shown. YouTube and Twitch streams have no SD/HD choice: the service's player chooses the quality from the size of the picture.
