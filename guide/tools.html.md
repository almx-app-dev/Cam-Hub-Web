# The Tools tab

Web page: https://cam-hub.almx.cc/guide/tools.html

> The Tools tab is a menu of tools on the iPhone and iPad: the network scan for finding devices, camera mode, the speedometer with compass, the Home Screen…

The Tools tab is a menu of tools on the iPhone and iPad: the network scan for finding devices, camera mode, the speedometer with compass, the Home Screen widgets, and a button that adds sample devices. The scan is described step by step in the chapter on adding a device; this chapter gives an overview of the menu and describes the other tools.

## What the Tools tab contains

Path: Tools tab at the bottom of the screen. Each row opens its own page; the rows follow each other in the order below.

| Row | Contents | Details |
| --- | --- | --- |
| Scan Network | Finds cameras and recorders on the network of this device and adds them, one by one or several at once. | [“Finding devices with the network scan”](https://cam-hub.almx.cc/guide/add.html#add-scan) |
| This Device as a Camera | In the Camera Mode section, marked New. Turns this iPhone or iPad into a camera that other devices with Cam Hub can watch. Shown on iPhone and iPad only; not on a Mac and not on the Apple TV. | [“Using an iPhone or iPad as a camera”](https://cam-hub.almx.cc/guide/tools.html#tools-camera) |
| Cam Hub Cameras | In the same section. Adds another iPhone or iPad that is running camera mode, so that it can be watched here. | [“Using an iPhone or iPad as a camera”](https://cam-hub.almx.cc/guide/tools.html#tools-camera) |
| Speedometer | Opens the speedometer with compass. Offered depending on the region and the language setting of the device. | [“Speedometer and compass”](https://cam-hub.almx.cc/guide/tools.html#tools-speedometer) |
| Widgets | Designs Home Screen widgets from the buttons of the LiveView Mix control panels. | [“Home Screen widgets and Control Center”](https://cam-hub.almx.cc/guide/tools.html#tools-widgets) |
| Add Demo Devices (App Review) | Adds sample devices, at the end of the menu. | [“Adding sample devices”](https://cam-hub.almx.cc/guide/tools.html#tools-demo) |

1. Tap the Tools tab at the bottom of the screen.
   **Check:** The screen shows the menu, beginning with Scan Network.

The Apple TV has no Tools tab; see [“What differs on the Apple TV”](https://cam-hub.almx.cc/guide/appletv.html#appletv-differs).

## Using an iPhone or iPad as a camera

Camera mode turns an iPhone or iPad into a camera on the local network. Other iPhones, iPads and Apple TVs with Cam Hub on the same network can then watch it like any other camera, in the Live tab, on a device page and on a LiveView Mix wall. A spare iPhone can watch a door this way, for example. The section header carries Camera mode is new and still being tested, so it may not always work as expected.: report a problem with Contact the Development Team; see [“Contacting the development team”](https://cam-hub.almx.cc/guide/settings.html#settings-contact).

Camera mode is offered on iPhone and iPad only. On a Mac, the row This Device as a Camera is not shown, and the Apple TV has no Tools tab. A Mac can still watch iPhones and iPads in camera mode with Cam Hub Cameras.

### Starting camera mode

Prerequisite: the device is on the same Wi-Fi network as the devices that will watch it. Cam Hub asks for access to the camera, and to the microphone when sound is on; see [“Permission requests and system dialogs”](https://cam-hub.almx.cc/guide/trouble.html#trouble-permissions).

1. In the Tools tab, tap This Device as a Camera.
   **Check:** The page This Device as a Camera opens with a preview of the camera and the sections Camera, Camera Name and Sign-in for Viewers. When camera access is off, the page shows Cam Hub is not allowed to use the camera. Turn on camera access for Cam Hub in Settings. with Open Settings.
2. Under Camera, choose Back Camera or Front Camera, the Resolution (1080p or 720p) and whether Sound is sent.
   **Check:** The preview follows the chosen camera.
3. Enter a name under Camera Name, such as Door, and enter a Username and a Password under Sign-in for Viewers.
   **Check:** Other devices find the camera by this name, even when its address changes. Give each camera its own name. Start Camera becomes available once a username and a password are entered.
4. Tap Start Camera.
   **Check:** The section Camera Is On appears at the top of the page with the name, the address and the username of the camera. Other devices can watch it at once. The row in the Tools tab shows Viewers: 2 while devices are watching.

- **Keep Cam Hub open and the device plugged in**: the camera runs while Cam Hub is open, also while other tabs are used.
- **Dark Screen Standby**: Dark Screen Standby turns the screen black at the lowest brightness and keeps the device awake. A small box with the name and the address of the camera moves now and then and hides after two minutes. Tap the screen to light it for a few seconds and show Back and Stop Camera. On an iPhone, the display switches off completely while the screen faces something close, such as a wall or a mount.
- **Stopping**: tap Stop Camera. The devices that were watching show the camera as unreachable.
- **Wrong passwords**: after 6 wrong passwords in a row, a device has to wait before it can try again: 30 seconds at first, then longer each time, up to 10 minutes. Wait, then enter the username and the password set on the camera.
- **Recorders**: a recorder can also show the camera. It has to support Digest sign-in; a recorder that offers only Basic sign-in is not accepted.
- Without a network, the page shows Not connected to a network. Connect to Wi-Fi so other devices can reach this camera.

### Watching a device in camera mode

1. On the device that will watch, tap Cam Hub Cameras in the Tools tab.
   **Check:** The page lists the iPhones and iPads on this network that are running camera mode, each with its name and address, or No Cam Hub cameras found on this network yet.
2. Tap a camera in the list, or tap Add a Cam Hub Camera to enter it by hand.
   **Check:** The page Add Cam Hub Camera opens. Under Connect by, Camera Name finds the camera by its name every time, so it keeps working when its address changes; IP address uses the address and the port shown on the screen of the camera, for a camera with a fixed address.
3. Enter the Username and the Password set on that camera and tap Add Camera.
   **Check:** The camera is added to the Devices tab and plays like any other camera.

A camera added this way counts toward the cameras of the plan like any other camera; see [Chapter 11, “Plans and limits”](https://cam-hub.almx.cc/guide/plans.html).

## Speedometer and compass

The speedometer shows the speed of the device and the direction in which it moves or points. The position comes from satellite positioning. Whether the Tools tab offers the speedometer depends on the region and the language setting of the device. When it is not offered, the Tools tab shows the other sections only.

### Opening the speedometer and allowing location access

Prerequisite: the iPhone or iPad has a clear view of the sky. Indoors, the position can be delayed or missing.

1. Tap the Tools tab, scroll to the section Speedometer and tap the row Speedometer.
   **Check:** The screen Speedometer opens. When Cam Hub has not been allowed to use the location before, a system dialog asks for permission.
2. Tap Allow While Using App.
   **Check:** The screen shows Waiting for GPS… until the first position has been received. The message then disappears.
3. Move with the device, for example in a vehicle.
   **Check:** The large number shows the speed, and the compass dial turns with the direction.
   ![The Speedometer screen with a speed in kilometres per hour, the same speed in miles per hour, the compass dial with the direction in the middle, and the switch Announce speed](https://cam-hub.almx.cc/guide/img/tools-speedometer.jpg)
   The speedometer with a position

### Reading the screen

| Element | Meaning |
| --- | --- |
| Large number | The speed in `km/h`, rounded to whole numbers. The number shows — until the first measurement. A device at rest shows 0. |
| `km/h` and the line with `mph` | The same speed in both units. Both are always shown. There is no setting for the unit. Before the first measurement, the line reads — mph. |
| Compass dial | The dial turns below a fixed pointer at the top. The direction in which the device moves or points is the one below the pointer. The ring has a tick every 5 degrees and the letters N, E, S and W. |
| Text in the middle of the dial | The name of the direction (N, NE, E, SE, S, SW, W or NW) and the heading in degrees, counted clockwise from north. The text shows – until a heading is available. |

The heading comes from two sources. While the device moves at 8 `km/h` or faster, it is the direction of travel determined by satellite positioning. At lower speeds, it is the heading of the compass of the device. When no compass reading exists, the last direction of travel is shown.

### Messages below the compass

| Message | Meaning and action |
| --- | --- |
| Waiting for GPS… (grey) | No position has been received yet. Wait a few seconds, or move to a place with a clear view of the sky. |
| Can't get a GPS fix. (orange) | The position could not be determined. The message disappears as soon as a position arrives. When it remains, move to a place with a clear view of the sky, or leave the screen and open it again. |
| Location access is off. Turn it on in Settings to see your speed and heading. (orange), with the button Open Settings | Cam Hub is not allowed to use the location. Allow it as described below. |
| No message | A position is known. Speed and heading are current. |

![The Speedometer screen with the orange message that location access is off and the button Open Settings below it](https://cam-hub.almx.cc/guide/img/tools-speedometer-denied.jpg)

The speedometer without location access

### Allowing location access afterwards

1. Tap Open Settings below the orange message.
   **Check:** The system settings of Cam Hub open.
2. Tap Location and select While Using the App.
   **Check:** The entry Location shows While Using the App.
3. Return to Cam Hub. The speedometer is still open.
   **Check:** The screen shows Waiting for GPS… and then the speed and the heading.

### Announcing the speed by voice

The switch Announce speed at the bottom of the screen is on by default. Its text reads Says your speed aloud every 10 km/h, from 150 up to 450 km/h.

1. Tap the row Announce speed.
   **Check:** The switch is off. No speed is announced. The choice is stored.
2. Tap the row Announce speed again.
   **Check:** The switch is on. The voice announces speeds from now on.

- **What is said**: only the number in `km/h`, without a unit. The voice speaks once each time the speed passes the next multiple of ten, from 150 up to 450. Nothing is said below 150 or while the speed falls.
- **No repetition**: a number is not repeated while the speed fluctuates slightly around it. It is said again only after the speed has fallen clearly below it and then risen again.
- **Switching on at speed**: when the voice is switched on at a high speed, numbers that have already been passed are not announced. The next multiple of ten is the first one.
- **Language of the voice**: the voice follows the language of the app (Settings › Language). When the device has no voice for that language, the English voice is used.
- **Other audio**: music or other audio that plays at the same time becomes quieter while a number is spoken and continues afterwards.
- **Backup and reset**: the switch is not part of the backups, and Restore Default Settings turns it on again.

### Leaving the speedometer

1. Tap the back button in the top-left corner.
   **Check:** The Tools tab is shown again. The use of the location and the announcements stop.

- **Screen stays on**: while the speedometer is open, the device does not lock the screen automatically.
- **Location only while open**: Cam Hub uses the location only while the screen is open, and only while the app is in use. The position is used for the display and is not stored.

## Home Screen widgets and Control Center

The buttons of the LiveView Mix control panels can also be pressed from the Home Screen, from Control Center, from the Lock Screen and with the Action button, without opening Cam Hub. Cam Hub offers two options. On the Home Screen or Lock Screen, the Control Panel widget shows as many of the panel’s buttons as will fit. The Cam Hub Button control sends the request for a single button. See [Chapter 9, “Control panels and webhooks”](https://cam-hub.almx.cc/guide/webhook.html).

### Designing a Home Screen widget

Prerequisite: LiveView Mix has at least one control panel. Otherwise the page shows Add a control panel to LiveView Mix first. Its buttons appear here.

1. In the Tools tab, tap Widgets, then tap New Widget.
   **Check:** The editor opens with a Preview of the widget in Light Mode and Dark Mode.
2. Tap Add or Remove Buttons, tick the buttons to show and tap Done.
   **Check:** The buttons appear in the preview. A note states how many buttons the chosen size shows.
3. Under Look, set the button size, Show Labels, Solid Buttons, One Colour for All Buttons and Custom Background. Tap a button to change its Label or give it its Own Colour.
   **Check:** The preview follows every change. Changes are saved as they are made.
4. On the Home Screen, add the Cam Hub Control Panel widget in the size of the design, touch and hold it, choose Edit Widget, and pick the design under Panel.
   **Check:** The widget shows the buttons. Tapping one sends its request, as on the wall. If a button requires confirmation, it turns amber and displays Tap again to confirm. Tap it again within 5 seconds to send the request.

Delete Widget at the end of the editor removes a design. A button that has been removed from the wall shows No longer on your LiveView Mix wall in the editor.

On the Lock Screen, the Control Panel widget is a circle with the first button of the panel, or a rectangle with the first two. In the circle, a button that requires confirmation shows an exclamation mark after the first tap. Tap it again within 5 seconds to send the request.

### A button in Control Center

1. Open Control Center, add a control and choose Cam Hub Button.
   **Check:** The control shows Choose a Button.
2. Tap the control in edit mode and choose a button of a control panel.
   **Check:** The control shows the label and the symbol of the button. Tapping it sends the button’s request without opening Cam Hub.

The same control can be placed on the buttons at the bottom of the Lock Screen or on the Action button. A button set to ask before it is sent shows Tap again to confirm on the first tap and is sent on the second. When a request fails, the control shows Failed for a moment.

## Adding sample devices

The button Add Demo Devices (App Review) is at the end of the menu. Its note states that the devices are meant for the review of the app and that everyday use does not need them. They can be used by anyone to try the app without equipment. The sample devices draw their own pictures and need no network and no sign-in.

1. Scroll to the end of the Tools tab and tap Add Demo Devices (App Review).
   **Check:** The app adds five recorders and two cameras. Each recorder has three cameras. The recorders are named Demo NVR 1 to Demo NVR 5, and the cameras Demo Camera 1 and Demo Camera 2.
   ![The end of the Tools tab with the button Add Demo Devices (App Review) and its note](https://cam-hub.almx.cc/guide/img/tools-demo-devices.jpg)
   The demo button of the Tools tab
2. Tap the Devices tab.
   **Check:** The list shows the sample devices. Only as many of their cameras are switched on as the current plan covers; the others show Disabled; see [“Plan limits and enabling cameras”](https://cam-hub.almx.cc/guide/devices.html#devices-plan).

- **Added once**: after a tap, the button is dimmed. When the sample devices already exist, it adds nothing.
- **Counted like real devices**: the sample recorders count toward the number of recorders of the plan, and switched-on sample cameras count toward its cameras. Delete the sample devices before a real recorder is added on the free plan; see [“The device list”](https://cam-hub.almx.cc/guide/devices.html#devices-list).
- **Follow the plan**: the app switches the sample cameras on and off again whenever it starts and whenever the plan changes, so that they always show what the plan covers. A switch that was changed by hand on a sample camera is not kept.
- **Limited functions**: sample devices have no recording playback and no camera control, and the device page cannot refresh their list of cameras.
