# Supported brands and connection methods

Web page: https://cam-hub.almx.cc/guide/brands.html

> This is the only chapter that names brands. It lists the connection methods of the add-device form, what each one makes possible, what a device must offer, and…

This is the only chapter that names brands. It lists the connection methods of the add-device form, what each one makes possible, what a device must offer, and what to prepare on a device before it is added. Everything else in this manual describes functions without naming a brand.

**In short**

Cam Hub connects directly to Hikvision, Dahua, Synology Surveillance Station, ACTi and Xiongmai (XMEye) devices, with live view and recording playback, and to devices of other brands through ONVIF or RTSP. Plain RTSP offers live view only. A device that works only through the cloud app of its maker cannot be added. The functions of each method are compared in [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix).

## Connection methods

The list Advanced › Connect using in the add-device form starts with four methods: Auto-detect, ONVIF, Xiongmai (XMEye) and RTSP. Below them, the section Brands lists 71 brands in alphabetical order, with a search field that also finds a brand by other names under which its cameras are sold. Hikvision, Dahua and Synology are not in the list: Auto-detect finds them with their own protocols. The form itself is described in [“The Add Device form”](https://cam-hub.almx.cc/guide/add.html#add-form) and the choice in [“Choosing the connection method”](https://cam-hub.almx.cc/guide/add.html#add-methods).

![The Connect using list: a search field, Auto-detect with a check mark, the protocols and device families, then the Brands section in alphabetical order](https://cam-hub.almx.cc/guide/img/add-connect-using.jpg)

The Connect using list

| Choice | What Cam Hub does | Suitable for | Account |
| --- | --- | --- | --- |
| Auto-detect (default) | First checks, without signing in, which ports are open at the address. Then tries, in this order: on the main web port, a brand recognized there, then the protocol of Hikvision, the protocol of Dahua and the programming interface of Synology Surveillance Station; one of these three recognized on another port, for example the web port `5000` of a Synology NAS; Xiongmai's own protocol on port `34567`, at local addresses only; ONVIF on each port where it answered; and plain RTSP on each RTSP port that answered, with the paths of a brand that the device revealed, then the paths that most cameras use, then the paths of every brand in the list. The first way that connects is kept, with its port. A refused sign-in from Hikvision, Dahua, Synology or Xiongmai ends the attempt at once; ONVIF and RTSP end it after the second refusal. A port typed under Advanced is tried first, and a typed port other than `80` or `554` that is open is used alone. | Most devices: cameras and recorders of Hikvision, Dahua and Synology, Xiongmai devices in the local network, any device with ONVIF, and cameras that serve RTSP at a common path or at a path of a brand in the list. | The account of the device. For Synology: an account of the network storage device that may use Surveillance Station. |
| ONVIF | Skips the detection and uses only the open ONVIF protocol, on the port in HTTP Port, or on the HTTPS port when Use HTTPS is on. Cam Hub looks for the service at `/onvif/device_service` and, when that address does not answer, at `/onvif/service` and `/onvif/device`. The video is fetched at the address that the device announces. | Any camera or recorder with ONVIF; also a Hikvision, Dahua or Synology device that is to be used over ONVIF. | The ONVIF user of the device. Where the device keeps a separate list of ONVIF users, a user has to exist in that list. |
| Xiongmai (XMEye) | Uses Xiongmai's own protocol (XMEye / NetSurveillance) on the port in Device Port, `34567` unless it was changed or forwarded. Any address is accepted, also one outside the local network; for such an address the form warns that the protocol does not encrypt the video and that many devices protect the password only weakly. | Xiongmai cameras and recorders that Auto-detect does not find, that use another port, or that are reached from outside the local network. | The account of the device. |
| RTSP | Connects over plain RTSP and tries the paths that most cameras use, or the path entered. No control interface of the device is contacted. Live view only. | A camera of any brand with ONVIF switched off, when its brand is not in the list. | The camera account of the device. |
| A brand from the list (see [“The brands in the list”](https://cam-hub.almx.cc/guide/brands.html#brands-profiles)) | Connects over plain RTSP, at the stream paths that the maker documents. No control interface of the device is contacted. Live view only. | Devices of that brand when ONVIF is switched off or does not work, and recorders of that brand that offer only RTSP. | The camera account of the device; for five of the brands a separate account. |

Auto-detect is the starting point. ONVIF is the next choice when Auto-detect reports Not a supported device., or when a device is to be used over ONVIF on purpose. Xiongmai (XMEye) is the choice for a Xiongmai device that Auto-detect cannot reach. A brand from the list, or RTSP, is the last choice, for a device with ONVIF switched off. A Xiongmai recorder that reports that it encrypts its video cannot be watched over Xiongmai's own protocol; Auto-detect then moves on to ONVIF, and such a recorder is added with ONVIF. The developer has tested selected Hikvision, Dahua and Synology devices. Whether a particular model works, with any method, depends on its firmware, its settings, its stream format, its account rights and the network.

On Apple TV, the add form has no Connect using list and no Brands section. Two switches take their place, and only one of them can be on. Connect via ONVIF corresponds to ONVIF. Connect via Xiongmai corresponds to Xiongmai (XMEye): it replaces HTTP Port and RTSP Port with Device Port, filled in with `34567` when the field still holds `80`, removes Use HTTPS, and shows the same warning in orange for an address outside the local network. With both switches off, the form uses Auto-detect. RTSP and the brands from the list cannot be selected on Apple TV; Auto-detect still tries their stream paths and adds such a camera as a single camera.

## What works with which method

The table shows what Cam Hub offers for each method. **Yes** means that the function is offered. **If supported** means that the function appears only when the device itself offers it. **No** means that Cam Hub does not offer the function with this method. The notes below the table give the details.

| Function | Hikvision | Dahua | Synology Surveillance Station | Xiongmai (XMEye) | ONVIF | RTSP and brands from the list |
| --- | --- | --- | --- | --- | --- | --- |
| Live view | Yes | Yes | Yes | Yes | If supported | Yes |
| SD and HD | Yes | Yes | Hidden | Yes | If supported | If supported |
| Recording playback | Yes | Yes | Yes | Yes | If supported | No |
| Playback speed 2×, 4×, 8× | If supported | If supported | No | No | If supported | No |
| Days with recordings marked in the calendar | If supported | No | No | No | No | No |
| Events list | Yes | If supported | Yes | If supported | No | No |
| PTZ | If supported | If supported | If supported | If supported | If supported | No |
| Aiming by tapping or drawing a box | If supported | No | No | No | No | No |
| Snapshot | Yes | Yes | Yes | Yes | If supported | No |
| Clip recording | Yes | Yes | Yes | Yes | If supported | Yes |
| Sound (listening) | If supported | If supported | If supported | If supported | If supported | If supported |
| Talking through the camera | If supported | No | No | No | No | No |
| Disk Health | Yes | Yes | If set up | No | No | No |
| HTTPS | If supported | If supported | If supported | No | If supported | No |
| Camera list | For recorders | For recorders | Yes | Yes | Yes | Typed number |

- **Live view**: with ONVIF, the device must announce a stream address; when the device does not name its media service, Cam Hub asks at the usual addresses of that service. Video is fetched over RTSP on TCP, and over UDP when the device refuses TCP.
- **SD and HD**: with Synology Surveillance Station, the choice is hidden, and SD uses the low-resolution stream of a camera that has one. With Xiongmai, HD is the main stream and SD the extra stream. With ONVIF, the largest profile of the device is HD and the smallest is SD, and a single profile serves both. With RTSP and the brands from the list, SD uses the second stream that belongs to the path found, where the device serves it; otherwise SD shows the same stream as HD.
- **Recording playback**: with Hikvision, a camera with its own storage plays back like a recorder. With Dahua, the recorder's main stream is played, and moving to another time starts the playback again at that moment. With Synology Surveillance Station and Xiongmai, the recording is streamed from the chosen moment. With ONVIF, the device needs the search and replay services that ONVIF defines for playback. Some recorders that are reached through ONVIF list only the recordings of about the last 24 hours.
- **Playback speed**: with Hikvision, Dahua and ONVIF, the recorder may refuse a faster speed, and Cam Hub then shows a notice. With Synology Surveillance Station and Xiongmai, streamed playback has no speed button.
- **Calendar**: a Hikvision recorder that reports which days hold recordings has those days marked in the calendar of the playback date; see [“The recording calendar”](https://cam-hub.almx.cc/guide/playback.html#playback-calendar).
- **Events list**: the switch between Continuous and Events above the list of recordings; see [“The list of recordings and events”](https://cam-hub.almx.cc/guide/playback.html#playback-list). With Hikvision, the list shows detected people (Person detected) where the device keeps an index of them, and the recordings that the device made because of an event (Event recording). Synology Surveillance Station lists motion (Motion detected) and alarm inputs (Alarm input). Dahua and Xiongmai list the recordings that the device made because of an event (Event recording); for them, the switch appears only when the chosen day or the day before holds such a recording. With ONVIF, every recording counts as continuous, so there is no Events list.
- **PTZ**: with Hikvision, a camera needs PTZ switched on; saved positions appear when the device lists them, and the home position is always available. With Dahua, PTZ must be bound to that camera; saved positions are offered, but there is no home position. With Synology Surveillance Station, the controls follow what the system reports for the camera: four directions, and the home position when it is reported. With Xiongmai, a camera with a head gets directions, zoom and saved positions 1 to 16 by number, without a home position. With ONVIF, the axes follow what the device reports; a camera with zoom only gets no direction pad. See [“PTZ control: moving the camera”](https://cam-hub.almx.cc/guide/single.html#single-ptz).
- **Aiming**: offered when a Hikvision camera reports that it supports positioning by a point or an area of the picture.
- **Snapshot**: with Xiongmai, the picture is taken from the first full frame of the live stream. With ONVIF, the picture comes from the snapshot address of the device; when the device refuses it, the picture is taken from the live stream.
- **Clip recording**: works with the pictures in `H.264` and `H.265` that the view plays; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip). With Synology Surveillance Station, an account without permission to fetch the video stream receives single pictures (`MJPEG`) instead, and its view has no record button. A recording that Synology Surveillance Station delivers as a file is shared whole.
- **Sound**: with Synology Surveillance Station, only `G.711` plays over its usual streaming path. Xiongmai devices send `G.711`.
- **Talking**: offered for standalone Hikvision cameras that report a two-way audio channel in `G.711`; not for the cameras of a recorder. See [“Two-way talk”](https://cam-hub.almx.cc/guide/single.html#single-talk).
- **Disk Health**: Hikvision reports the state of each disk, with S.M.A.R.T. details where the device provides them. Dahua reports state, capacity and, where available, temperature, but no S.M.A.R.T. details. A Synology NAS is read over SNMP, which must be switched on at the NAS and set up in Cam Hub. See [“Disk Health”](https://cam-hub.almx.cc/guide/devices.html#devices-health).
- **Camera list**: Hikvision and Dahua list the cameras of a recorder with names and signal state, and a device that is not a recorder has one camera. Synology Surveillance Station lists every camera of the system with its signal state. Xiongmai devices report their number of cameras and the names given to them, without a signal state. ONVIF lists one camera for each separate video source and does not report a signal state. RTSP and the brands from the list have no list: the number of cameras is entered (1 to 64), and every camera is shown as online.
- **HTTPS**: offered when the device serves HTTPS on its web interface, and turned on for each device; see [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https) and [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https). Xiongmai's own protocol and plain RTSP have no web interface for it. Video over RTSP is not encrypted by it.

Not available with any method: focus and iris control, saving or exporting recordings (apart from a recording that arrives as a file, which can be shared whole), and logging in to a cloud account.

## The brands in the list

The brands in the Brands section are connected over plain RTSP. Selecting a brand adds a section named after it, with the field Cameras (1 to 64) and a path field. With `1`, the device is added as a camera that is named after the brand; with a larger number, it is added as a recorder with cameras `CH1` to `CHn`, and it counts as a recorder for the plan. A blank path field makes Cam Hub try the documented paths in turn and keep the one that the device answers. Only a particular path needs to be entered. The choice RTSP works the same way with the paths that most cameras use.

The 71 brands: 2N, 3S Vision / A-Linking, ACTi, Acumen, AirLive, ANNKE, Apexis / Sumpple, Arecont Vision, Avigilon, AVTECH, Axis, Basler, Beward, Bosch Security, Brickcom, Canon, COMPRO, D-Link, DIGITUS, DynaColor, EDIMAX, eneo, EnGenius, Etrovision, eufy, EverFocus, EZVIZ, FlexWATCH, Foscam, GeoVision, Grandstream, Hanwha Vision (Wisenet), HVIEW, i-PRO (Panasonic), IDIS, Imou, INSTAR, iPUX, IQinVision (IQeye), Jovision, JVC, LILIN, Lorex, Messoa, Milesight, MOBOTIX, NEXCOM, Night Owl, Oncam, Pelco, PiXORD, Reolink, SHANY, Siemens, Sony, Sricam, StarDot, Sunell, Swann, TP-Link (Tapo / VIGI), TRENDnet, TVT, UniFi (Ubiquiti), Uniview (UNV), VIVOTEK, Vstarcam, Wansview, Wyze, Y-cam, YI / Kami, Zavio.

- **Separate account**: Axis, TP-Link (Tapo / VIGI), ANNKE, MOBOTIX and 2N need their own camera or ONVIF account, created in the web interface or the app of the maker, before RTSP works. The administrator login alone may be refused.
- **RTSP port**: three brands use another default port, which the form fills in when the brand is selected: ACTi `7070`, Foscam `88` and Vstarcam `10554`.
- **Recorders**: a documented recorder form exists for 3S Vision / A-Linking, ANNKE, AVTECH, Beward, DIGITUS, eneo, eufy, GeoVision, Hanwha Vision (Wisenet), IDIS, Imou, Lorex, Milesight, Night Owl, Pelco (encoders), Reolink, Sunell, Swann, TP-Link (Tapo / VIGI) (VIGI recorders), TRENDnet, TVT, Uniview (UNV) and VIVOTEK. For the other brands, the same camera paths are used for every camera of the recorder; only a path that contains a camera number reaches a different camera each time.
- **Paths that vary**: for many brands, some paths depend on the model or the firmware, so the first attempt may not match. The form shows a note below the path field for these brands.
- **Auto-detect uses the same paths**: when no other way connects, Auto-detect tries the paths of every brand in the list by itself and adds the camera as a single camera. Selecting a brand by hand is needed mainly for a recorder, to enter the number of cameras, or to pin one path.

Notes on selected brands:

| Brand in the list | Devices | Recorder form | Notes |
| --- | --- | --- | --- |
| Axis | Cameras | No | Needs its own camera or ONVIF account, created in the web interface or the app of the maker; the administrator login alone may be refused. The device offers a single stream path, so SD differs from HD only by a resolution parameter. |
| Hanwha Vision (Wisenet) | Cameras and recorders | Yes | The second profile is the usual main stream. The first profile of some models sends `MJPEG`, which cannot be played. The profile that serves as SD is a best effort. |
| Uniview (UNV) | Cameras and recorders | Yes | The stream index of a recorder starts at 0 while cameras start at 1; Cam Hub takes care of this. |
| VIVOTEK | Cameras and recorders | Yes | Older firmware uses other paths than newer firmware. Both are tried. |
| i-PRO (Panasonic) | Cameras | No | One path for the main stream and one for the second stream. |
| Bosch Security | Cameras and encoders of one product line | No | Recorders of this brand are not covered. Some paths vary by model or firmware, so the first attempt may not match. |
| Avigilon | Cameras | No | The path of the second stream is an estimate. Some paths vary by model or firmware. The RTSP port can be changed on the device. |
| Pelco | Cameras and encoders | Yes (encoders) | Two firmware families use different paths. Both are tried. Some paths vary by model or firmware. |
| TP-Link (Tapo / VIGI) | Tapo cameras, VIGI cameras, VIGI recorders | Yes | For Tapo, two steps in the Tapo app come first, in this order. (1) Turn on Me › Third-Party Services › Third-Party Compatibility; in older versions of the app, the switch is under Tapo Lab instead of Third-Party Services. (2) In the settings of the camera, set a username and password under Advanced Settings › Camera Account. The login to enter in Cam Hub is this camera account, not the TP-Link account. On Tapo cameras, ONVIF listens on port `2020`, where Auto-detect also finds it. |
| Reolink | Cameras and recorders | Yes | Recorder cameras are numbered with two digits in the path. Newer and older firmware use different paths; both are tried. |
| Foscam | Cameras | No | RTSP is served on the web port `88`. |

These paths follow the documentation of each maker and, where a maker publishes none, common references. Results depend on the model and the firmware. A device with ONVIF switched on is better connected with Auto-detect or ONVIF, because Cam Hub then asks the device for its stream address instead of trying paths.

**Live view only**

A connection through RTSP or one of these brands has no recording playback, no PTZ control, no snapshot and no camera list. The functions are listed in [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix).

## Requirements and limits

| Topic | Requirement or limit |
| --- | --- |
| HTTP and HTTPS | Cam Hub contacts devices over plain HTTP, or over HTTPS where it is turned on for a device; Xiongmai devices over their own protocol instead. Video is fetched over RTSP, on TCP first and on UDP when the device refuses TCP; HTTPS does not encrypt it. With HTTPS, Cam Hub trusts the certificate that the device presented when HTTPS was turned on, a self-signed one included, or a certificate that a public certificate authority issued for the address. A device with HTTP switched off, or one that accepts HTTPS only, is added with Use HTTPS; see [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https). Auto-detect finds the HTTP web interface of a network storage device on port `5000` by itself; enter the port in HTTP Port only when the web interface uses another port. With Use HTTPS, Cam Hub also finds its HTTPS port `5001` by itself. |
| ONVIF switched on | For the choice ONVIF, ONVIF must be switched on at the device. Cam Hub looks for the service at `/onvif/device_service`, `/onvif/service` or `/onvif/device` on the port entered in HTTP Port, or on the HTTPS port when Use HTTPS is on. Some devices have ONVIF switched off in the factory settings. |
| RTSP switched on | Video is fetched over RTSP. With Auto-detect, Cam Hub finds the RTSP port; otherwise it uses the port entered in RTSP Port (usually `554`). A network storage device may use its own streaming path first. Where the device has a setting for RTSP authentication, `Digest` is the method to select. |
| A separate ONVIF user | Some devices keep a list of ONVIF users that is separate from the users of the web interface, and the administrator login does not work for ONVIF. Create a user in that list. Five brands in the list need their own camera or ONVIF account before RTSP works: Axis, TP-Link (Tapo / VIGI), ANNKE, MOBOTIX and 2N. |
| Account rights | The account needs the right to view live video, and for playback the right to read recordings. For Synology, the account must be allowed to use Surveillance Station. Cam Hub has no field for a verification code, so an account that requires two-step verification cannot be used. |
| Clock of the device | The ONVIF sign-in carries a time stamp of the device. A clock that is minutes off makes the sign-in fail. Set the time on the device, for example with network time. The times of recordings are the clock of the recorder. |
| Same network, no cloud | Cam Hub connects directly to the address of the device and uses no cloud service in between. From outside the home network, a device can be reached only through an address that is reachable from the internet, or through a VPN. Devices that work only through the cloud app of their maker cannot be added, and Cam Hub offers no sign-in to a cloud account. |
| Xiongmai outside the local network | Auto-detect speaks Xiongmai's own protocol only to local addresses. A Xiongmai device behind a forwarded port or a dynamic domain name is added with Xiongmai (XMEye). The protocol does not encrypt the video, and many devices protect the password only weakly. How you reach a device from outside, for example through a VPN, is your own choice. |
| Video formats | Cam Hub plays `H.264` and `H.265`, decoded in hardware by the phone. A phone without hardware support for `H.265`, and a picture size above the limit of the decoder, give no picture. `MJPEG` is used only as a fallback for live view with one of the families. |
| Sound | For listening, `G.711` (A-law and µ-law) and `AAC-LC` are played; any other format is silent. Talking through the camera works only with standalone Hikvision cameras that offer two-way audio in `G.711`. |
| Locked accounts | After several wrong attempts, a device can lock the account, often for about 30 minutes. The port check of Auto-detect sends no sign-in. Cam Hub stops at the first sign-in refused by a brand's own protocol and after the second one refused over ONVIF or RTSP, and the device report sends no further sign-in after a refusal. |
| Adding a device again | The same address, port and username update the stored device instead of creating a second one; see [“The Add Device form”](https://cam-hub.almx.cc/guide/add.html#add-form). |

## Cameras and recorders

The badge in the device list reads Camera or Recorder. A recorder uses a place in the recorder allowance of the plan, as described in [“What counts toward a plan”](https://cam-hub.almx.cc/guide/plans.html#plans-count). Cam Hub decides as follows.

| Method | A device counts as a recorder when |
| --- | --- |
| Hikvision | the device type reported by the device contains NVR or DVR |
| Dahua | the model name contains NVR, DVR or XVR; otherwise the device is one camera |
| Synology Surveillance Station | always; the cameras of the system are treated together as one recorder |
| Xiongmai (XMEye) | the device reports more than one camera, or its device type contains DVR or NVR |
| ONVIF | the device has more than one separate video source; a camera with several sensors can therefore count as a recorder |
| RTSP found by Auto-detect | never; the device is added as one camera |
| RTSP and brands from the list, selected by hand | the number in the field Cameras is larger than 1 |

## What to prepare on the device

The following checklist applies to every brand. Items that the device does not have can be skipped.

- Activate the device and set an administrator password. A new device must be activated before any app can sign in; see [“Activating a new device”](https://cam-hub.almx.cc/guide/brands.html#brands-activate).
- Give the device a fixed address in the home network, in the device or as a reservation in the router. Cam Hub keeps the address that was entered; see [“A device is added, but it is not reachable”](https://cam-hub.almx.cc/guide/trouble.html#trouble-add).
- Place the phone and the device in the same network, without a guest network, a separate VLAN, client isolation or a VPN between them.
- Switch on the HTTP service of the device and note its port, usually `80`.
- Switch on RTSP and note its port, usually `554`. Select `Digest` for RTSP authentication where the device offers the choice.
- Switch on ONVIF where the device has the setting, and create a separate ONVIF or camera user where the device keeps its own list or the brand requires one.
- Set the date, the time and the time zone, for example with network time.
- Set the video to `H.264` or `H.265`, at a moderate resolution, with a key frame interval of one to two seconds. Use a sub stream with a lower resolution for SD where the device offers one.
- Use an account that may view live video and, for playback, read recordings of the cameras that are to be shown.
- For playback, check that the device records and that a disk or card is present.
- For Disk Health of a Synology NAS, switch on SNMP at the NAS.
- Note the address, the username and the password, which the add-device form asks for, and the ports in case Auto-detect does not find the device.

**Devices that cannot be added**

A device that works only through the cloud app of its maker, or offers no connection on the local network, cannot be added to Cam Hub. A device that accepts HTTPS only is added with Use HTTPS; see [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https).

## Activating a new device

A new or reset device of some brands, Hikvision among them, has no administrator password yet. It must be activated before any app can sign in: activation sets the administrator password. Until then, every sign-in is refused, and adding the device fails with Wrong username or password.

The network scan can show that a Hikvision device is not activated yet:

- When the device answers the scan's question and reports that it is not activated, its row in Found Devices shows Not activated; see [“Finding devices with the network scan”](https://cam-hub.almx.cc/guide/add.html#add-scan).
- The add-device form opened from that row starts with the notice This Hikvision device has not been activated yet. Activate it first — with Hikvision's SADP tool or the device's own web page — by setting an admin password.
- A device that does not answer the scan's question shows no such mark, whether it is activated or not.

To activate a device:

1. Activate the device with the maker's own tool or on the device's own web page, as its documentation describes, and set the administrator password there.
   **Check:** The device accepts a sign-in with the administrator account and the new password, for example on its web page.
2. In the add-device form of Cam Hub, enter the administrator account, usually `admin`, and the new password, then tap Add.
   **Check:** The form closes and the device appears in the device list.

If adding still fails, see [“When adding fails: the checklist”](https://cam-hub.almx.cc/guide/add.html#add-failed).

## The compatibility reference in the app

Path: Devices › ＋ › Add Device › Compatibility reference. The page Compatibility lists what the developer states as supported and not supported.

![The Compatibility page: Supported with Hikvision and Dahua marked Recommended, Synology, Xiongmai (XMEye), SoCatch (iWatch) on the local network, TP-Link Tapo, Most RTSP cameras and Most ONVIF cameras, and Not supported below](https://cam-hub.almx.cc/guide/img/brands-compat.jpg)

The Compatibility page

- Supported: Hikvision and Dahua, both marked Recommended, then Synology, Xiongmai (XMEye), SoCatch (iWatch) with the note Local-network (LAN) connection, TP-Link Tapo, Most RTSP cameras and Most ONVIF cameras.
- Not supported: the connection of SoCatch (iWatch) over the wide area, because it runs through the remote-access service of its maker, which is closed to other apps. Such cameras are to be added on the local network.
- The Hikvision entry has the button How to keep it off the internet, with notes on keeping a camera without a gateway, on blocking its internet access, and on the trade-off that such a camera can then be watched only from the network it is on. In some regions, the button is not shown.
- A note at the bottom states that the names are trademarks of their owners, that Cam Hub is developed independently, and that a successful connection means technical compatibility only.
- The entry Compatibility reference is not shown in a form that was opened from a scan result that named the brand of the device.

## Common questions

Short answers to what owners of these devices ask most. The sections above give the details.

### Can I watch a Hikvision NVR on iPhone without Hik-Connect?

Yes. Cam Hub connects to a Hikvision recorder or camera directly, with the user name and password of the device; Hik-Connect, its cloud and any other account are not needed. A recorder shows all its cameras with their names and signal state. Live view, SD and HD, recording playback, snapshots and clip recording are offered; faster playback, the recording calendar, PTZ, aiming by touch and talking through a standalone camera appear where the device supports them; Disk Health shows the state of its disks. You can also connect directly on iPad and Apple TV. Some features are unavailable on Apple TV. See [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix) and [“What differs on the Apple TV”](https://cam-hub.almx.cc/guide/appletv.html#appletv-differs).

### Do I need a cloud account?

No. Cam Hub talks to each device directly and has no cloud service of its own, and no method signs in to a maker's cloud account. The user name and password of the device are all it needs. A device that can be reached only through its maker's remote-access service cannot be added; see [“The compatibility reference in the app”](https://cam-hub.almx.cc/guide/brands.html#brands-compat).

### Is recording playback supported?

Yes, with Hikvision, Dahua, Synology Surveillance Station, ACTi and Xiongmai (XMEye), and through ONVIF on recorders of other brands that offer its search and replay services. Plain RTSP has no playback. On iPhone and iPad, Hikvision, Dahua and ONVIF recorders support 2×, 4× and 8× playback where available. The calendar marks days with recordings when a Hikvision recorder reports them.

### Can I watch my cameras from outside my home network?

Yes, when the device can be reached from the internet: through a VPN back to the home network, or through a forwarded port or a DDNS name that points at the device. Cam Hub uses no cloud service of its own, so how the device is reached is your choice; a VPN keeps the device itself off the internet. For a device reached over the internet, turn on HTTPS where it offers it; see [“Adding a device over HTTPS”](https://cam-hub.almx.cc/guide/add.html#add-https) and [“HTTPS for a saved device”](https://cam-hub.almx.cc/guide/devices.html#devices-https).

### Does it also work with Dahua, Synology, ACTi and other cameras?

Yes. Dahua, Synology Surveillance Station, ACTi and Xiongmai (XMEye) are supported, with live view and recording playback. An ACTi recorder is added with Auto-detect; the ACTi entry in the brand list is for older ACTi cameras over RTSP. Cameras and recorders of other brands connect through ONVIF or RTSP; Auto-detect tries these by itself. What each method offers is in [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix).
