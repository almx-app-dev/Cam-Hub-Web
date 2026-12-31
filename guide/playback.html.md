# Recording playback and speed

Web page: https://cam-hub.almx.cc/guide/playback.html

> For devices that support playback, the single-camera view switches from the live picture to recorded footage.

For devices that support playback, the single-camera view switches from the live picture to recorded footage. A day is chosen, on supported devices from a calendar that marks the days with recordings, a 24-hour timeline is moved to the wanted time, and a recording or an event, such as a detected person or motion, is played from the list. A recording can be played faster at 2×, 4× or 8×. Days and times follow the clock of the device.

## Where playback is available

The recording panel appears below the picture of the single-camera view (see [Chapter 6, “Single-camera view”](https://cam-hub.almx.cc/guide/single.html)) only for devices that support playback. For all other devices, the view shows the live picture and the controls bar only. Playback is reached from three places: the single-camera view itself, the Recordings button in the close-up of a camera on a full-screen wall (see [“The full-screen wall of a device”](https://cam-hub.almx.cc/guide/devices.html#devices-fullwall)), and the same button on a LiveView Mix wall.

| Offer | Shown when |
| --- | --- |
| Recording panel with day, timeline and list | The device was added with a connection method that offers playback; see [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix). When the device refuses the sign-in, because the account may not read recordings or because the username or password is wrong, the panel is still shown, with This account cannot read recordings on this device. above the timeline. |
| Button for the recording calendar | The device also keeps a daily index of its recordings; see [“The recording calendar”](https://cam-hub.almx.cc/guide/playback.html#playback-calendar). |
| Switch Continuous and Events | The device was added with a connection method that offers an index of events: of detected people, or of motion and alarm inputs; see [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix). The switch is shown even when the device itself does not answer the search of that index; see [“The list of recordings and events”](https://cam-hub.almx.cc/guide/playback.html#playback-list). With any other connection method, the switch appears only when the chosen day or the day before holds a recording that the device made because of an event. Otherwise, only the list of continuous recordings is shown, with no switch. |
| Speed button | During playback, when the device can play the recording faster. If it cannot, a notice appears; see [“Playback speed”](https://cam-hub.almx.cc/guide/playback.html#playback-speed). |

- **Recorder camera**: the recordings of the camera come from the storage of the recorder. The single-camera view of a camera shows the recordings of that camera only.
- **Standalone camera**: the recordings come from the storage of the camera itself, for cameras that offer a search for recordings. A camera without recordings shows an empty day. A camera that reports that it keeps no recordings of its own, for example because a recorder records it, shows This camera doesn't keep recordings of its own. If a recorder records it, play the footage back from the recorder. in place of the list.
- The screen and the controls are the same for both. A recorder and a camera differ only in where the recordings are kept and in whether the device supports playback.
- Playback is offered by devices that are connected through their own protocol or through ONVIF, when the connection supports it. Which brands and connection methods offer playback is listed in [Chapter 16, “Supported brands and connection methods”](https://cam-hub.almx.cc/guide/brands.html).
- A device that was added through ONVIF shows the recording panel only when it offers the ONVIF services for searching and replaying recordings. A camera without them shows the live picture and the controls bar only.
- Some recorders that are reached through ONVIF list only the recordings of about the last 24 hours. Older days then show No continuous recordings on this day., although the recorder still keeps the footage. Such footage can be played on the recorder itself.
- A device that was added through a brand from the list provides live view only, without playback; see [“Choosing the connection method”](https://cam-hub.almx.cc/guide/add.html#add-methods). The sample cameras and YouTube and Twitch streams contain no recordings.

## Choosing a day

Prerequisite: the single-camera view of a camera that supports playback is open; see [“Opening the view”](https://cam-hub.almx.cc/guide/single.html#single-open). Below the controls bar, the heading Recordings shows the current day on its right, with the timeline below it and the list of recordings below the timeline.

1. Tap the day on the right of the heading Recordings.
   **Check:** A calendar opens.
   ![The calendar for choosing the day, open over the recording panel of the single-camera view](https://cam-hub.almx.cc/guide/img/playback-day-picker.jpg)
   The calendar for choosing the day
2. Tap the wanted day.
   **Check:** The calendar closes, and the heading shows the new day. Loading recordings… appears briefly, then the timeline and the list show the recordings of that day. The picture does not change.

- The cursor of the timeline starts at the current time of the device for today, and at 12:00 for any other day.
- Choosing a day does not start playback by itself. Playback starts from the timeline or from the list.
- The timeline shows the chosen day and the day before it, so that footage across midnight can be reached.
- Any day can be chosen, including days without recordings. Such a day shows an empty list. To see which days have recordings, use the recording calendar where the device offers it.

### The clock of the device

Days and times in playback are those of the device, not of the iPhone. For devices that report their time zone, "today" and "now" are the date and time of the device, also when the iPhone is in another time zone: seen from a place where it is still yesterday, the day picker opens on the day of the device and the cursor on its current time. The right day is also found when the iPhone uses another calendar than the Gregorian one. For devices that do not report a time zone, the time zone of the iPhone is used.

## The recording calendar

On devices that keep a daily index of their recordings, a calendar button sits between the heading Recordings and the day. Its calendar marks the days that have recordings, so that a day does not have to be tried one after another. Without such an index, the button is not shown and the day is chosen as described in [“Choosing a day”](https://cam-hub.almx.cc/guide/playback.html#playback-day).

![The Recording calendar sheet over the single-camera view: the month with arrows, days with recordings marked with a dot, the chosen day in a filled circle and the line Days with a dot have recordings.](https://cam-hub.almx.cc/guide/img/playback-calendar.jpg)

The recording calendar

1. Tap the calendar button (Recording calendar) next to the day.
   **Check:** The sheet Recording calendar opens on the month of the chosen day. A spinner next to the name of the month shows while the device is asked. Then the days with recordings appear in bold with a dot below them, and the line Days with a dot have recordings. appears below the month. The chosen day is in a filled circle. Days after today on the clock of the device are dimmed and cannot be chosen.
2. Tap one of the arrows beside the name of the month (Previous month or Next month).
   **Check:** The calendar shows the other month and marks its days with recordings. The arrow to the next month is unavailable in the current month of the device.
3. Tap a day.
   **Check:** The sheet closes, and the day is chosen as with the day picker: Loading recordings… appears, then the timeline and the list show the recordings of that day.

- Tap Done to close the sheet without choosing a day.
- Each month is asked once while the sheet is open.
- The week starts on the day set by the region of the iPhone. Month and weekday names follow the language of the app.

| Below the month | Meaning |
| --- | --- |
| Days with a dot have recordings. | The device answered; the dots show its days with recordings. |
| This recorder cannot tell which days have recordings. | The device did not describe this month. The days have no dots and can still be chosen. |
| Could not load this month. with Try Again | The question failed on the way, for example because of the connection. Tap Try Again. |

## Using the timeline

The timeline shows the recordings of the chosen day along a ruler. The orange cursor stays in the middle, and the ruler moves under it. All times are the clock of the device, not the time zone of the iPhone; see [“Choosing a day”](https://cam-hub.almx.cc/guide/playback.html#playback-day).

The timeline: a short drag returns to the live picture, a longer drag starts playback at the chosen time, and the magnifier buttons zoom the timeline.

![The single-camera view during playback: the red badge PLAYBACK with the time, the speed button 1×, Back to Live in the controls bar, and the timeline with the orange cursor and the list of recordings](https://cam-hub.almx.cc/guide/img/playback-1x.jpg)

The timeline during playback

| Element | Meaning |
| --- | --- |
| Orange line with a bubble above it | The cursor, fixed in the middle. The bubble shows the time at the cursor, and the date as well while the cursor is on the day before the chosen day. |
| Blue bars | Continuous recordings. |
| Red bars | Recordings that the device made because of an event. They are listed under Events as Event recording. |
| Thin red marks | The start of each event in the Events list: a detected person, motion, an alarm input, or a recording that the device made because of an event. The marks are shown whichever list is selected. |
| Dark gaps | No recording exists at that time. |
| Dimmed part at the left, with a dashed line and a date | The day before the chosen day. A dashed line with a date marks every midnight. |
| Hour labels below the bar | The scale. The divisions become finer when the timeline is enlarged. |
| Two magnifier buttons in the row of the heading Recordings | Zoom in (plus) and Zoom out (minus) change the span that the timeline shows. |

1. Touch the timeline and drag sideways.
   **Check:** The ruler moves under the cursor, and the time in the bubble changes. The picture stays live while the finger moves.
2. Lift the finger when the cursor is at the wanted time.
   **Check:** The picture switches to the recording from that time. The badge turns red and shows PLAYBACK 15:00:03 with the time of the playback, and Back to Live replaces the SD/HD switch.
3. Tap Zoom in (the plus magnifier), or spread two fingers apart on the timeline.
   **Check:** The timeline shows a shorter span, down to 10 minutes. The button is dimmed at that limit.
4. Tap Zoom out (the minus magnifier), or bring two fingers together on the timeline.
   **Check:** The timeline shows a longer span, up to 48 hours (both days). The button is dimmed at that limit. The timeline opens with a span of 24 hours.

- A drag shorter than about 6 points on the screen is ignored, so that touching the timeline does not leave the live picture by accident.
- When the finger is lifted in a gap, the next recording after the gap plays. The badge and the cursor jump to the start of that recording. When no recording follows, the message No recording at the selected time. appears with Retry.
- While a recording plays, the cursor follows the playback by itself. While the timeline is being touched, the cursor stays where the finger puts it.
- With VoiceOver, the timeline is one element: swiping up or down moves the cursor, and a double tap plays from there.

## The list of recordings and events

Below the timeline, a list shows the recordings of the chosen day. When the device offers events (see [“Where playback is available”](https://cam-hub.almx.cc/guide/playback.html#playback-avail)), a switch above the list selects Continuous or Events.

- **Continuous**: one row per continuous recording, newest first. Each row shows a blue dot, the start time and the length of the recording in hours, minutes and seconds. A row of the day before starts with the date. The row of the recording that is playing is highlighted and shows a speaker symbol. Recordings that the device made because of an event are not in this list.
- **Events**: one row per event of the chosen day, newest first. Each row shows a red symbol and a title for the kind of event, the start time below the title, and a play symbol at the right. An event that began on the day before starts with the date. Events of the same kind that follow each other within 2 seconds are merged into one row. The row of the event that is playing is highlighted and shows a speaker symbol.

| Row under Events | Symbol | Meaning |
| --- | --- | --- |
| Person detected | A person | A person that the device detected, on devices that keep an index of detected people. |
| Motion detected | A walking figure | Motion, on devices that mark motion and alarm inputs beside their recordings, such as a NAS that records events. |
| Alarm input | A bell | A signal at an alarm input of the device, on the same devices. |
| Event recording | A record symbol | A recording that the device made because of an event. The row stands for the whole recording, which also appears as a red bar on the timeline. |

Where the connection method offers no index of events, the list under Events holds only the recordings that the device made because of an event.

![The recording panel of the single-camera view with Events selected: the timeline with blue bars and red marks, and below it two rows Event recording with a record symbol and their start times](https://cam-hub.almx.cc/guide/img/playback-event-recordings.jpg)

Event recordings in the Events list

### Playing a recording from the list

1. Tap a row under Continuous.
   **Check:** The picture switches to that recording, from its start. The row is highlighted, and the cursor jumps to the start time.

### Playing an event

1. Tap Events above the list.
   **Check:** The list shows the events of the chosen day, for example Person detected or Motion detected.
   ![The recording panel with Events selected: the timeline with thin red marks and a list of rows Person detected with their times](https://cam-hub.almx.cc/guide/img/playback-events.jpg)
   Detected people in the Events list
2. Tap a row.
   **Check:** Playback starts about 5 seconds before the event, or at the start of the recording when the recording began later. The row is highlighted, and the badge shows the playback time.

Which kinds of event a device lists is shown in [“What works with which method”](https://cam-hub.almx.cc/guide/brands.html#brands-matrix). Other kinds of detection, for example vehicles, are not searched. Cam Hub reads at most about 2,000 recordings and 2,000 detected people per camera and day; anything beyond that is not listed.

| Message | Meaning |
| --- | --- |
| Loading recordings… | The device is being searched for the day. |
| No continuous recordings on this day. | The day has no continuous recording. Recordings that the device made because of an event are listed under Events. |
| This camera doesn't keep recordings of its own. If a recorder records it, play the footage back from the recorder. | The camera reports that it has no recordings of its own. Open the recordings of this camera from the recorder that records it. |
| No people detected on this day. | The day has no event, on a device that is searched for detected people. |
| No events on this day. | The day has no event, on any other device. |
| This device could not search its person-event index. | Shown under Events in place of the list when the device does not answer the search for detected people, for example an older recorder without an index of people. Recordings that the device made because of an event are then not listed, but can still be played from their red bars on the timeline. The continuous list is not affected. |
| This device could not search its events. | The same, on a device that marks motion and alarm inputs. |
| Message with a warning symbol above the timeline: This account cannot read recordings on this device., Could not reach the device., The device did not recognize this camera's recordings. or This camera is offline. | The search for the day failed for the reason that the message names. The day can be changed, and another day tried, while the message is shown. In place of the list, Retry searches the same day again. For the account, check its username, password and rights on the device; for the connection, see [Chapter 15, “Troubleshooting”](https://cam-hub.almx.cc/guide/trouble.html). |
| Too many requests just now. Try again in a minute. | The device or its service refused the search because of too many requests, or the device was still busy with an earlier search. Wait a minute, then tap Retry. |
| Other messages in the same place, for example The device sent an unexpected reply., The connection timed out. or Something went wrong. Please try again. | The search failed for another reason. Tap Retry. When the message persists, see [Chapter 15, “Troubleshooting”](https://cam-hub.almx.cc/guide/trouble.html). |

## While a recording plays

- **Badge**: the red badge at the top right of the picture shows the playback time on the clock of the device, and the time moves with the picture. It matches the time that the camera prints into its picture, when the camera does so. When the playback time is on the day before the chosen day, the date precedes the time.
- **Continuing**: when a recording file ends, playback continues into the next recording by itself, so that an evening can be watched without a stop at every file. Cam Hub looks for newer recordings first, because the device may still be writing.
- **Sound**: the speaker button works at normal speed only; see [“Snapshot, sound and quality”](https://cam-hub.almx.cc/guide/single.html#single-controls).
- **Snapshot**: takes the current live picture of the device, not a frame of the recording.
- **Clip**: the record button records the recording as it plays, to send it or save it in the photo library; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip).
- **Zoom and pan**: work as in live mode; see [“Zoom and pan”](https://cam-hub.almx.cc/guide/single.html#single-zoom). The camera control for PTZ and the talk button are hidden during playback.
- **Refused recording**: when the recorder does not play a recording, for example because it was overwritten, the picture shows The recorder would not play this recording. It may have been overwritten — choose another time. Choose another time on the timeline.
- **Recordings that arrive as a file**: some devices deliver a recording as a file. The picture area then shows Downloading recording… 45% with a progress bar, and the recording plays in the video player of the system, which has its own controls. The timeline cursor does not follow in that case. The downloaded files are kept in a cache of up to `500 MB` on the iPhone, so that the same recording does not have to be downloaded again; Delete All Data removes the cache, and deleting the device removes the files downloaded from it. In place of the record button, the share button (Share Recording) offers the whole file; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip).
- **Background**: when the app leaves the foreground or the iPhone is locked, playback stops. When the app returns, playback resumes at the point it had reached.

### Returning to the live picture

1. Tap Back to Live in the controls bar.
   **Check:** The live picture returns with the quality that was used before. The badge shows LIVE, the day changes to today on the clock of the device, the cursor moves to the current time of the device, and the speed returns to 1×.

### At the end of the last recording

When the playback passes the end of the last recording, the last picture stays on the screen, and a card with End of recording and Back to Live appears. This is not an error.

1. Tap Back to Live on the card.
   **Check:** The live picture returns as described above.
   ![The picture area at the end of the last recording: the last frame with the End of recording card and the Back to Live button](https://cam-hub.almx.cc/guide/img/playback-end.jpg)
   The end of the last recording

## Playback speed

The speed button is a round button at the lower right of the picture. It shows the current speed, 1× at normal speed. Each tap selects the next of four speeds, in the order 1×, 2×, 4×, 8× and back to 1×. The button is shown only during playback and only when the recording can be played faster; it appears a moment after the recording starts. Live pictures always run at normal speed.

The speed button cycles through 1×, 2×, 4× and 8× and returns to 1×.

1. Start a recording, as described in [“Using the timeline”](https://cam-hub.almx.cc/guide/playback.html#playback-timeline) or [“The list of recordings and events”](https://cam-hub.almx.cc/guide/playback.html#playback-list).
   **Check:** The speed button at the lower right of the picture shows 1×.
2. Tap the speed button.
   **Check:** The button shows 2× and is tinted. The picture reopens at the current position, and the time advances twice as fast. About one second of the picture is lost when the stream reopens.
   ![Playback at double speed: the tinted speed button with 2× at the lower right of the picture and the badge PLAYBACK with the time](https://cam-hub.almx.cc/guide/img/playback-2x.jpg)
   Playback at 2×
3. Tap the speed button again.
   **Check:** The button shows 4×, and the time advances four times as fast.
   ![Playback at four times the speed: the speed button with 4× at the lower right of the picture](https://cam-hub.almx.cc/guide/img/playback-4x.jpg)
   Playback at 4×
4. Tap the speed button again.
   **Check:** The button shows 8×, and the time advances eight times as fast.
5. Tap the speed button again.
   **Check:** The button shows 1×, and the recording plays at normal speed.

- The speed stays selected when another recording or another time is chosen during the same playback. Back to Live returns it to 1×.
- Sound plays at 1× only. Above 1×, the picture runs without sound.
- A higher speed makes the device send the picture faster, which uses more bandwidth.
- The button is not shown for devices that stream recordings in a way that does not allow a change of speed.
- In landscape orientation, the speed button is part of the strip over the picture; see [“Playback in landscape”](https://cam-hub.almx.cc/guide/playback.html#playback-landscape). The notice for a device that cannot play faster is not shown there; the button only returns to 1×.

**A device that cannot play faster**

Not every device accepts a faster speed. When the device cannot play the recording faster, the notice This recorder can't play faster than normal speed. appears above the button for about 4 seconds, and the button returns to 1×. The notice can take a few seconds to appear, because Cam Hub tries several ways of requesting the faster speed before it gives up. The same happens when the device accepts the request but the picture does not run faster. The recording continues at normal speed.

![The notice above the speed button, which has returned to 1×, over the picture of the single-camera view](https://cam-hub.almx.cc/guide/img/playback-speed-notice.jpg)

The notice for a device that cannot play faster

## Playback in landscape

Prerequisite: the rotation lock of the iPhone is off. On an iPad, the layout does not change with the orientation; the steps below apply to the iPhone. On a half-folded iPhone Duo, the timeline stays on the lower half; see [“The view on a folded iPhone Duo”](https://cam-hub.almx.cc/guide/single.html#single-duo).

1. Start a recording and turn the iPhone sideways.
   **Check:** The picture fills the screen. The badge PLAYBACK 15:00:03 is at the top of the picture. A strip over the lower edge of the picture holds the speed button, Back to Live and the timeline.
   ![Playback in landscape: the picture over the full height of the screen, the back button, the playback badge in the middle and the red record button at the top, and a strip at the lower edge that holds the speed button, Back to Live and the timeline](https://cam-hub.almx.cc/guide/img/playback-landscape.jpg)
   Playback in landscape
2. Drag the timeline in the strip and lift the finger at the wanted time.
   **Check:** The picture plays the recording from that time, as in upright orientation.
3. Leave the strip untouched for about 5 seconds.
   **Check:** While the cursor follows the playback, the strip and the buttons at the top of the picture stay on screen. When the cursor stands still, for example at the end of the last recording or while a recording downloads or plays in the video player of the system, they fade out after about 5 seconds. A tap on the picture shows them again, except while a recording downloads or plays in the video player of the system: the controls then return when the iPhone is turned upright.
4. Tap Back to Live in the strip, or turn the iPhone upright again.
   **Check:** The live picture returns, or the upright layout with the recording panel is shown again.

The strip appears only during playback, because a live picture has nothing to scrub. The day, the recording calendar, the list of recordings, Snapshot and the SD/HD switch are available in upright orientation only. The record button is at the top right of the picture; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip).

## What is not available

- Playback for devices that were added through a brand from the list, for the sample cameras and for YouTube and Twitch streams; see [“Where playback is available”](https://cam-hub.almx.cc/guide/playback.html#playback-avail).
- A recording calendar for devices that keep no daily index of their recordings.
- A search for kinds of detection other than people, motion and alarm inputs, for example vehicles.
- A timeline that spans more than the chosen day and the day before it.
- Deleting recordings. To keep or send a part of a recording, record it as a clip of up to 10 minutes; see [“Recording a clip”](https://cam-hub.almx.cc/guide/single.html#single-clip). A snapshot always shows the current live picture.
- A choice between SD and HD during playback, slow motion, reverse playback, and speeds other than 1×, 2×, 4× and 8×.
- Sound at speeds above 1×.
- A pause button, frame-by-frame stepping, jumps of a few seconds, a box for entering a time, buttons for the next or previous recording, and a free-text search.
- Playback on Apple TV is described in [Chapter 14, “Apple TV”](https://cam-hub.almx.cc/guide/appletv.html).
