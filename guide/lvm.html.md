# LiveView Mix

Web page: https://cam-hub.almx.cc/guide/lvm.html

> LiveView Mix places cameras from different devices on one wall. The wall can also hold pictures, clocks, labels, control panels and YouTube or Twitch streams…

LiveView Mix places cameras from different devices on one wall. The wall can also hold pictures, clocks, labels, control panels and YouTube or Twitch streams, and each of them can sit in any tile. This chapter follows the order of the work: the tab and its preview, choosing cameras, layouts, arranging, the optional portrait page, the two canvases of iPhone Duo, the full-screen wall, and the effect of plan limits on the wall.

![Gate on NVR 1](https://cam-hub.almx.cc/guide/img/src/nvr1-gate.jpg)

![Lawn on NVR 1](https://cam-hub.almx.cc/guide/img/src/nvr1-lawn.jpg)

![Patio on NVR 1](https://cam-hub.almx.cc/guide/img/src/nvr1-patio.jpg)

![Counter on NVR 2](https://cam-hub.almx.cc/guide/img/src/nvr2-counter.jpg)

![Shelves on NVR 2](https://cam-hub.almx.cc/guide/img/src/nvr2-shelves.jpg)

![Window on NVR 2](https://cam-hub.almx.cc/guide/img/src/nvr2-window.jpg)

![Street on NVR 3](https://cam-hub.almx.cc/guide/img/src/nvr3-street.jpg)

![Parking lot on NVR 3](https://cam-hub.almx.cc/guide/img/src/nvr3-parking.jpg)

![Rooftop on NVR 3](https://cam-hub.almx.cc/guide/img/src/nvr3-rooftop.jpg)

![Entrance on single camera 1](https://cam-hub.almx.cc/guide/img/src/solo1-entrance.jpg)

![Fish tank on single camera 2](https://cam-hub.almx.cc/guide/img/src/solo2-tank.jpg)

![Three recorders and two single cameras on one landscape LiveView Mix wall, with a control panel and a clock](https://cam-hub.almx.cc/guide/img/lvm-wall-fullscreen.jpg)

Pictures from three recorders and two single cameras on one wall. The wall uses a layout that was drawn by hand; see [“Special layouts: big and small tiles on one wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-special).

**Terms used in this chapter**

**Tile**: one numbered position on the wall. A tile can hold a camera, a picture, a clock, a label or a control panel, or stay empty. Any tile can be filled; the tiles before it do not have to be filled first.

**Layout**: the arrangement of the tiles on the screen, for example 2 × 3 or 1 + 5.

**Wall page**: the tiles that a layout shows at once. When the wall has more tiles than the layout holds, the full-screen wall is divided into wall pages, reached by swiping.

**Landscape page and portrait page**: two separate walls, one for the device held sideways and an optional one for the device held upright; see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages).

## The LiveView Mix tab and its preview

Location: the LiveView Mix tab, the leftmost tab at the bottom of the screen. Before setup, the screen shows an explanation and the Set Up LiveView Mix button; for the procedure, see [“Building a first wall of six cameras”](https://cam-hub.almx.cc/guide/lvm.html#lvm-first). Once the wall holds at least one tile with content (a camera, a picture, a control panel, a clock or a label), the tab shows the preview, with the note Preview only — full screen shows your layout. and the Arrangement: Automatic button below it.

Three buttons in the top-right corner are, from left to right:

| Button | Purpose | Details |
| --- | --- | --- |
| Full screen (gold wall icon) | Opens the wall in the selected layout. | [“The full-screen wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-wall) |
| Choose Cameras (camera icon) | Selects the cameras on the wall and their quality. | [“Choosing cameras and quality”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pick) |
| Adjust the Layout (grid icon) | Selects the layout, the black-bar handling, the watermark and paging, and opens the arrangement. | [“Adjusting the layout”](https://cam-hub.almx.cc/guide/lvm.html#lvm-layout) |

![The LiveView Mix tab held sideways: the gold Full screen icon and two more buttons in the top-right corner, a preview of eight cameras below, and the preview note with Arrangement: Automatic](https://cam-hub.almx.cc/guide/img/lvm-tab-preview.jpg)

The preview held sideways

![The LiveView Mix tab held upright: the preview shows the camera pictures in two columns, with the preview note below](https://cam-hub.almx.cc/guide/img/lvm-preview-portrait.jpg)

The preview held upright

The preview behaves as follows:

- The preview shows the filled tiles in the order of their numbers, in an even grid. Empty tiles are left out, so a wall with cameras only in tiles 2 and 7 shows two pictures side by side. The preview does not take the shape of the selected layout; the layout takes effect on the full-screen wall only.
- The preview uses the SD or HD setting of each camera, the black-bar setting of the wall and the watermark.
- With Automatic (the default), an iPhone held upright shows two columns, and the number of rows depends on the height of the screen. Held sideways, the preview adds columns (typically four) so that two rows fill the screen. On an iPad, the preview normally keeps two columns. When the wall has only one filled tile, that tile fills the whole preview area. A fixed number of columns and rows can be chosen instead; see [“The arrangement of the preview”](https://cam-hub.almx.cc/guide/lvm.html#lvm-preview-grid).
- When there are more tiles than fit, swipe left or right to change the page; page dots appear below the preview.
- While the watermark is off and the arrangement is Automatic, each camera shows its camera number and name in the bottom-left corner. With a fixed number of columns and rows, the camera pictures carry no label; switch on the watermark to name them. YouTube and Twitch tiles never carry this label. When the watermark is on, the watermark replaces this label.
- Tapping a camera picture opens the full-screen viewer; see [“Opening a single camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-closeup). Tapping a YouTube or Twitch tile opens that stream full screen; see [“YouTube and Twitch streams on the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-streams). Tapping a button of a control panel sends its request; when the button is set to ask for confirmation first, a confirmation dialog appears; see [Chapter 9, “Control panels and webhooks”](https://cam-hub.almx.cc/guide/webhook.html).
- A camera that cannot be shown keeps its tile and shows a status text; see [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states).
- While the full-screen wall is open, the preview pauses its streams; they resume when the tab is shown again. On an iPhone, the preview also pauses while the Choose Cameras or Adjust the Layout page covers it.
- When the portrait page is switched on, the tab shows the portrait page while it is taller than wide; see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages). On an iPhone Duo with two canvases, the tab shows both canvases instead; see [“Two canvases on iPhone Duo”](https://cam-hub.almx.cc/guide/lvm.html#lvm-canvases).
- When no tile has anything to show (for example when every tile points at a camera that has been removed), the screen shows LiveView Mix is empty with a pointer to Settings.

**Hold the device sideways**

The layouts are drawn for a wide screen. Held sideways, the tiles keep the wide shape of camera pictures; held upright, the layout is flipped about its diagonal (see [“Black bars, edge-to-edge video and the angle of the device”](https://cam-hub.almx.cc/guide/lvm.html#lvm-fit)), unless a portrait page of its own is switched on (see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages)). The preview and the full-screen wall rearrange themselves with the angle of the device.

### The arrangement of the preview

The Arrangement: Automatic button at the end of the preview note sets how many columns and rows of tiles the preview shows on each of its pages. The choice is one of the app settings, not part of the wall: it does not change the full-screen wall, and it travels with the app settings in a backup or a share code (see [“What backups and codes contain”](https://cam-hub.almx.cc/guide/share.html#share-contents)). The chosen columns and rows stay the same whichever way the device is held.

1. In the LiveView Mix tab, tap Arrangement: Automatic below the preview.
   **Check:** A small window opens over the preview with the Automatic switch, which is on by default.
   ![The arrangement window over the LiveView Mix preview held sideways: Automatic off, Columns 2 and Rows 4 with minus and plus buttons, and 2 × 4 below](https://cam-hub.almx.cc/guide/img/lvm-preview-grid.jpg)
   The arrangement of the preview
2. Switch off Automatic.
   **Check:** The window shows Columns and Rows, each with − and +, set to 2 and 2, and the preview changes to a 2 × 2 grid.
3. Tap − or + beside Columns and Rows until the wanted grid is shown. Each count runs from 1 to 4.
   **Check:** The preview follows every tap, and every tile fills its share of the screen.
4. Tap anywhere outside the window.
   **Check:** The window closes, and the button shows the chosen grid, for example Arrangement: 2 × 4.

To return to the automatic grid, switch Automatic on again. When the last page of a fixed grid is not full, its remaining cells stay empty.

## Building a first wall of six cameras

Purpose: place six cameras on one wall and view it full screen in the 1 + 5 layout. Time needed: about 5 minutes.

Prerequisites:

- The devices have been added and offer at least six cameras to choose from; for adding, see [Chapter 3, “Adding a device”](https://cam-hub.almx.cc/guide/add.html).
- All six cameras are enabled and within the allowance of the plan. The Free plan allows only 2 enabled cameras across the whole app; cameras beyond that appear on the wall as Disabled, or as a still picture with License limit reached. Live view unavailable. For the allowances and for enabling cameras, see [“How plan limits affect the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-limits) and [Chapter 11, “Plans and limits”](https://cam-hub.almx.cc/guide/plans.html).
- The device is an iPhone or an iPad. For Apple TV, see [“Differences on Apple TV”](https://cam-hub.almx.cc/guide/lvm.html#lvm-tv).

1. Tap the LiveView Mix tab at the bottom of the screen.
   **Check:** When LiveView Mix has not been set up, the screen shows an explanation and the Set Up LiveView Mix button.
   ![The LiveView Mix tab before setup, with an explanation and the setup button in the middle of the screen](https://cam-hub.almx.cc/guide/img/lvm-empty.jpg)
   The LiveView Mix tab before setup
2. Tap Set Up LiveView Mix.
   **Check:** The Choose Cameras page opens and lists all cameras, grouped by device. The top of the page shows the Landscape page and Portrait page switch with Landscape page selected, and below it 0 cameras selected.
3. Tap the circle in front of the first of the six cameras.
   **Check:** The circle is ticked, and an SD and HD selector appears on the right of the row, set to SD.
4. Tick five more cameras, in the order in which they should appear on the wall.
   **Check:** The top of the page shows 6 cameras selected.
   ![The Choose Cameras page with 6 cameras selected: the Landscape page and Portrait page switch at the top, the All SD and All HD buttons below it, and an SD and HD selector on the right of each ticked camera](https://cam-hub.almx.cc/guide/img/lvm-pick-selected.jpg)
   6 cameras selected
5. Optional: tap HD beside each camera that should show a sharper picture.
   **Check:** The selector of that camera shows HD. The other cameras are unchanged.
6. Tap Done in the top-right corner.
   **Check:** The page closes and the tab shows a preview of the six cameras.
7. Tap Adjust the Layout (the grid icon) in the top-right corner.
   **Check:** The Adjust the Layout page opens. The top of the page shows This layout holds 4 · 6 placed. The default layout holds only 4 tiles per page, so six cameras would use two wall pages.
8. In the Full-screen layout section, tap 1 + 5.
   **Check:** The layout is highlighted, and the top of the page shows This layout holds 6 · 6 placed.
   ![The Adjust the Layout page with the 1 + 5 layout selected and the line This layout holds 6, 6 placed at the top](https://cam-hub.almx.cc/guide/img/lvm-first-layout.jpg)
   The 1 + 5 layout selected
9. Scroll down to the Watermark section and switch on Show watermark.
   **Check:** The section shows the options for position, content and style. Device name and Camera name are on.
10. Tap Done in the top-right corner.
    **Check:** The page closes. Every camera in the preview is marked with its device name and camera name.
11. Turn the device sideways.
    **Check:** The preview rearranges itself for the new angle. No setting is needed.
12. Tap Full screen (the gold wall icon) in the top-right corner.
    **Check:** The wall fills the screen: the first camera is in the large tile in the top-left corner (two thirds of the width and height), and the other five are to its right and below it. A ✕ button is in the top-left corner.
    ![The full-screen wall held sideways: six cameras in the 1 + 5 layout, with the large tile in the top-left corner and a device name and camera name in the bottom-right corner of each tile](https://cam-hub.almx.cc/guide/img/lvm-first-wall.jpg)
    The full-screen wall in the 1 + 5 layout
13. Tap the picture of any camera.
    **Check:** The screen changes to the single-camera view of that camera, playing in HD, with a back button in the top-left corner.
14. Tap the back button ‹ in the top-left corner.
    **Check:** The screen shows the full-screen wall again.
15. Tap ✕ in the top-left corner.
    **Check:** The wall closes and the preview in the LiveView Mix tab is shown again.

Expected outcome: the LiveView Mix tab shows a preview of six cameras, and the full-screen wall shows them in the 1 + 5 layout, with the first camera in the large tile. To put a different camera in the large tile, see [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange). When some tiles show a status text instead of a picture, see [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states) and [Chapter 15, “Troubleshooting”](https://cam-hub.almx.cc/guide/trouble.html).

## Choosing cameras and quality

Path: LiveView Mix › Choose Cameras. The page can also be opened from Settings › LiveView Mix, where the camera selection and the layout options are on one page; see [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings). When the page is opened from the tab, the switch at the top chooses whether the landscape page or the portrait page is being edited; see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages).

| Item | Description |
| --- | --- |
| Count at the top of the page | 6 cameras selected updates as cameras are ticked. It counts cameras only, not empty tiles, pictures, clocks, labels or control panels. |
| Camera rows | One section per device and one row per camera: a circle, a thumbnail, the camera number and the name. The thumbnail shows a live picture only for cameras that the plan covers and that can play. Otherwise it shows the same plate as a tile on the wall: Paused, Disabled, the still picture of a camera beyond the plan, or No signal; see [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states). YouTube and Twitch streams are listed with their name only. |
| Order of ticking | A newly ticked camera goes into the first unused tile of the wall, or after the last filled tile when no tile is unused. To put a camera in a particular tile, use Put a camera here in Arrange the wall; see [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange). |
| Duplicates | A camera can be placed on a wall only once. |
| SD \| HD | After a camera is ticked, a quality selector appears on the right of its row, or below the name when both do not fit side by side. A newly added camera is set to SD. YouTube and Twitch streams have no selector; their quality follows the size of their tile. |
| All SD, All HD | Two buttons at the top of the page that set the quality of all selected cameras at once. |
| No Devices | Shown when no device has been added yet, with a prompt to add one first. |

![The Choose Cameras page with nothing ticked: cameras and thumbnails grouped by NVR](https://cam-hub.almx.cc/guide/img/lvm-pick-empty.jpg)

Nothing ticked

![The Choose Cameras page: an SD and HD selector appears on the right of each ticked camera](https://cam-hub.almx.cc/guide/img/lvm-pick-selected.jpg)

SD and HD after ticking

### The quality rule of LiveView Mix

- LiveView Mix has its own quality, set for each tile. It is not affected by Single camera and Multiple cameras under Settings › Default quality; those settings apply to the single-camera view and to the ordinary device walls only.
- Each tile on the wall plays in SD or HD according to its own setting. When tiles are small, HD and SD look almost the same. Using SD for most tiles and HD only for the cameras that need to be seen clearly reduces the load on bandwidth and on the device.
- A single camera that is opened from the wall or from the preview always starts in HD, whatever the setting of its tile. In the full-screen viewer of the preview, the quality can be switched for the current viewing; the switch is not saved. See [“Opening a single camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-closeup).
- The thumbnails on the Choose Cameras page and on the arrange canvas always use SD.

To choose cameras:

1. In the LiveView Mix tab, tap Choose Cameras (the camera icon).
   **Check:** The Choose Cameras page opens. Cameras that are already selected are ticked.
2. Tap the circle in front of a camera to add it to the wall.
   **Check:** The circle is ticked, SD and HD appear on the row, and the count at the top increases by 1.
3. To change the quality of that camera, tap HD or SD.
   **Check:** The selector shows the chosen quality. Only this camera is affected.
4. Optional: to change the quality of all selected cameras at once, tap All SD or All HD.
   **Check:** The selectors of all selected cameras show the same quality.
5. To remove a camera from the wall, tap the circle of a ticked camera again.
   **Check:** The circle is empty again, and the count at the top decreases by 1. The tile of that camera becomes empty; no other tile moves.
6. Tap Done in the top-right corner.
   **Check:** The page closes and the preview is updated to the new selection.

**Removing a camera leaves its tile empty**

After a camera is unticked, its tile is left empty in place. Every other tile, including pictures, clocks, labels and control panels, keeps its number and its position on the wall. The empty tile can be filled again later in Arrange the wall; see [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange).

When the page is opened with the button in the top-right corner of the LiveView Mix tab, Cancel in the top-left corner restores the wall to its state before the page was opened. Done keeps the selection.

### Tiles that point at removed cameras

When a tile on the wall points at a camera that Cam Hub no longer has (for example when its device no longer reports that camera), the top of the Choose Cameras page shows 2 slots point at cameras that were removed. and the Empty Those Slots button. These tiles do not appear in the list of ticks.

1. Tap Empty Those Slots.
   **Check:** The note and the button disappear. These tiles become empty in place, and all other cameras keep their positions.
   ![The note at the top of the Choose Cameras page that slots point at removed cameras, with the Empty Those Slots button below it](https://cam-hub.almx.cc/guide/img/lvm-pick-removed.jpg)
   Tiles that point at removed cameras

## Adjusting the layout

Path: LiveView Mix › Adjust the Layout. The top of the page shows This layout holds 6 · 6 placed: the first number is the number of tiles per wall page of the selected layout, the second is the number of tiles on the wall that hold content. Placed tiles include cameras and also configured pictures, control panels, clocks and labels, but not empty tiles.

The Full-screen layout section lists the ready-made layouts in order, with Custom last. Each layout is shown as a small diagram of its shape, with its name below. On the portrait page, the diagrams are drawn tall, because that wall is laid out for an upright screen.

| Layout | Tiles per page | Shape |
| --- | --- | --- |
| 2 × 2 | 4 | 2 columns, 2 rows, tiles of equal size |
| 2 × 3 | 6 | 2 columns, 3 rows, tiles of equal size |
| 3 × 3 | 9 | 3 columns, 3 rows, tiles of equal size |
| 3 × 4 | 12 | 3 columns, 4 rows, tiles of equal size |
| 4 × 4 | 16 | 4 columns, 4 rows, tiles of equal size |
| 1 + 3 | 4 | One large tile on the left (two thirds of the width) and three small tiles in a column on the right |
| 1 + 5 | 6 | One large tile in the top-left corner (two thirds of the width and height) and five small tiles to its right and below it |
| 1 + 7 | 8 | One large tile in the top-left corner (three quarters of the width and height) and seven small tiles to its right and below it |
| Custom | Up to 64 | A layout drawn by hand; see [“Drawing a custom layout”](https://cam-hub.almx.cc/guide/lvm.html#lvm-custom) |

- Tile 1 is the first tile of the layout; in a layout with one large tile, tile 1 is the large one. The other numbers follow the order of the layout.
- When a wall page cannot hold all tiles, the remaining tiles go to the next wall page. For example, 6 tiles in the 2 × 2 layout use 2 wall pages: 4 tiles on the first and 2 on the second, with the remaining positions black.
- A layout with more than 16 tiles carries a TV icon (Best on a large screen) in the top-right corner of its diagram. It is hard to read on a phone and is better viewed on an iPad or an Apple TV.
- On an iPhone and an iPad, the ready-made layouts offered are those with up to 16 tiles. Ready-made layouts with more than 16 tiles (5 × 4 to 7 × 7, 1 + 21 and 1 + 27) are offered only on Apple TV; see [Chapter 14, “Apple TV”](https://cam-hub.almx.cc/guide/appletv.html). A wall that is already set to one of them (for example after a restore) is still shown correctly, and its diagram appears in the list. To place more tiles on a phone or an iPad, use a custom layout.
- The Custom diagram shows the layout that was drawn. Until one has been drawn, it shows the starting shape; tapping it selects that shape.

![The Adjust the Layout page: the number of tiles at the top, the Full-screen layout section with 2 × 2 to 4 × 4, 1 + 3, 1 + 5, 1 + 7 and Custom, and below them Draw a custom layout, Black bars on this wall and Arrange the wall](https://cam-hub.almx.cc/guide/img/lvm-layout.jpg)

The Adjust the Layout page

To select a layout:

1. In the LiveView Mix tab, tap Adjust the Layout (the grid icon).
   **Check:** The Adjust the Layout page opens. The layout in use is highlighted.
2. In the Full-screen layout section, tap the layout to use.
   **Check:** The selected layout is highlighted, and the number of tiles per page at the top is updated.
3. Tap Done in the top-right corner.
   **Check:** The page closes. The preview keeps its even grid, and the selected layout takes effect on the full-screen wall.

The same page also holds the arrangement, the black bars, the watermark and the paging option, described in [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange), [“Black bars, edge-to-edge video and the angle of the device”](https://cam-hub.almx.cc/guide/lvm.html#lvm-fit), [“Watermark”](https://cam-hub.almx.cc/guide/lvm.html#lvm-watermark) and [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings) respectively.

**The scope of Cancel and Done**

The Choose Cameras and Adjust the Layout pages that open from the LiveView Mix tab each have Cancel and Done. Cancel restores every wall to its state before the page was opened, including any arrangement, custom layout, work on the other page and the portrait page switch. Custom Layout, Arrange and Slot N each have their own Cancel and Done: Done only returns to the previous level, and Cancel restores only what was changed since that level was entered. To keep all changes, tap Done all the way back to the outermost page.

## Drawing a custom layout

Path: LiveView Mix › Adjust the Layout › Draw a custom layout. When none of the ready-made layouts fits, the number of rows and columns of the grid can be chosen freely, and neighboring cells can be merged into larger tiles. On the portrait page, the grid is drawn tall.

Drawing a custom layout: a tap splits a large tile, dragging across cells merges them, the steppers change rows and columns, then the layout is used.

| Item | Description |
| --- | --- |
| Starting shape | A 3 × 3 grid whose top-left 2 × 2 block is already merged into one large tile: 6 tiles in all. |
| Rows, Columns | Set with − and +, from 2 to 8. The maximum is 8 × 8, which is 64 tiles. |
| Tiles | The total number of tiles after merging. With more than 16 tiles, a note appears below: That many tiles is best viewed on iPad or Apple TV. |
| Merging | Drag a finger across several cells of the grid; the rectangle that is covered becomes one large tile. A large tile can only be a rectangle, not an L shape or any other irregular shape. |
| Splitting | Tap a merged tile to split it back into single cells. Tapping a single cell does nothing. |
| Split all merged tiles | Splits all large tiles at once. The button is unavailable when there are none. |
| Numbers | The number on each tile follows reading order (left to right, top to bottom) and is the tile number used on the arrange canvas. A large tile takes the position of its top-left cell. |
| Use this layout | Makes the drawn layout the layout of the wall. When it is already in use, the button is replaced by Your wall is using this layout. |

1. In the LiveView Mix tab, tap Adjust the Layout.
   **Check:** The Adjust the Layout page opens.
2. In the Full-screen layout section, tap Draw a custom layout.
   **Check:** The Custom Layout page opens: the grid is at the top, with Rows, Columns and Tiles below it.
   ![The Custom Layout page: a 3 × 3 grid whose top-left 2 × 2 block is merged, 6 tiles, with Rows, Columns, Tiles and the Use this layout button below](https://cam-hub.almx.cc/guide/img/lvm-custom.jpg)
   The starting shape, 6 tiles
3. Set the size of the grid with − and + on the right of Rows and Columns.
   **Check:** The grid is redrawn with the new number of rows and columns, and Tiles is updated. When rows or columns are reduced, any large tile that no longer fits is removed.
4. Drag one finger across the grid, from the first cell to be merged to the last.
   **Check:** During the drag, the covered area is highlighted. After the finger is lifted, the cells in that area are merged into one large tile, Tiles decreases and the numbers are reassigned.
   ![The Custom Layout page while a finger is dragging: the cells that are covered are highlighted](https://cam-hub.almx.cc/guide/img/lvm-custom-drag.jpg)
   Dragging across the cells to be merged
5. To split a large tile, tap it once.
   **Check:** The large tile is split into single cells, and Tiles increases.
6. Tap Use this layout.
   **Check:** The button is replaced by Your wall is using this layout.
7. Tap Done in the top-right corner.
   **Check:** The screen returns to the Adjust the Layout page. The Custom diagram is selected and shows the shape that was drawn last.

- When a drag touches existing large tiles, those tiles are split first, and then only the dragged rectangle is merged. The area is never enlarged automatically.
- When a drag goes beyond the edge of the grid, the area stops at the cells on the edge.
- Every change to the grid and the large tiles is stored immediately. Tapping Cancel in the top-left corner restores everything that was changed since the page was opened.
- Drawing a layout without tapping Use this layout does not change the current wall; a shape that is not in use can also be tidied up here.
- The drawn layout is kept even when a ready-made layout is selected for a while. Tapping the Custom diagram later returns to that shape.
- The custom layout can also be selected in the layout row at the top of the Arrange page, but its shape can only be edited here.
- When the device is held upright, a drawn layout is flipped like the ready-made ones, but each camera stays in the tile it was placed in; see [“Black bars, edge-to-edge video and the angle of the device”](https://cam-hub.almx.cc/guide/lvm.html#lvm-fit).

## Special layouts: big and small tiles on one wall

A custom layout can merge neighboring cells into large tiles. This makes a layout like the video wall of a monitoring center: the important cameras are enlarged, the others are reduced to small tiles, and clocks, labels or control panels share the same wall.

Example: a grid of 4 rows and 4 columns, with a 2 × 2 large tile merged at the top left and at the bottom left, 10 tiles in all. The 2 large tiles and 6 of the small tiles on the right hold 8 cameras; the remaining 2 small tiles hold a control panel and a clock.

Prerequisites: 8 cameras have been selected for the wall as described in [“Choosing cameras and quality”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pick), and the drag operation in [“Drawing a custom layout”](https://cam-hub.almx.cc/guide/lvm.html#lvm-custom) has been read. Time needed: about 3 minutes.

1. In the LiveView Mix tab, tap Adjust the Layout, then tap Draw a custom layout.
   **Check:** The Custom Layout page shows the starting shape: a 3 × 3 grid with a 2 × 2 large tile at the top left.
2. Set Rows to `4` and Columns to `4`.
   **Check:** The grid becomes 4 × 4, the large tile at the top left is kept, and Tiles shows `13`.
3. Drag one finger across the grid, over the 2 × 2 cells at the bottom left (the third and fourth rows, first and second columns).
   **Check:** The four cells are merged into a second large tile, and Tiles shows `10`. The large tiles are numbered 1 and 6.
   ![The Custom Layout page: 4 rows and 4 columns, a 2 × 2 large tile at the top left and at the bottom left, eight small tiles on the right, 10 tiles in all](https://cam-hub.almx.cc/guide/img/lvm-custom-merged.jpg)
   Two large tiles on the left, eight small tiles on the right
4. Tap Use this layout, then tap Done.
   **Check:** The screen returns to the Adjust the Layout page, and the Custom diagram is selected.
5. Tap Arrange the wall and drag the cameras to be enlarged onto the large tiles numbered 1 and 6.
   **Check:** The dragged camera and the content of the target tile swap places. For the arrangement, see [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange).
6. On the Arrange page, give the two unused tiles 9 and 10 a control panel and a clock: tap each tile, choose Picture, control panel, clock or label…, and set Shows to Control for one and to Clock for the other.
   **Check:** The canvas shows the control panel and the clock in the two tiles. For the setup, see [“What a tile can show besides a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-slots).
7. Tap Done repeatedly to return to the LiveView Mix tab, turn the device sideways, and tap Full screen.
   **Check:** The wall shows two large tiles and eight small tiles of mixed sizes, as in the picture below.
   ![The full-screen wall with tiles of mixed sizes: two large tiles on the left, six small camera tiles, a control panel and a clock](https://cam-hub.almx.cc/guide/img/lvm-wall-fullscreen.jpg)
   The full-screen wall of a special layout

Expected outcome: the wall follows the layout that was drawn, and the large tiles hold the important cameras. For control panels, see [Chapter 9, “Control panels and webhooks”](https://cam-hub.almx.cc/guide/webhook.html). The tiles, the positions of the large tiles and the content of each tile are stored on this device; when changing devices, a backup and restore can carry them along; see [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings).

## Arranging the wall and its tiles

Path: LiveView Mix › Adjust the Layout › Arrange the wall. This page decides what goes into each tile. Its title is Arrange. From top to bottom, the page holds the layout row, the canvas, Tips and the Order list. On an iPhone held sideways, the canvas stands beside Tips and the Order list. Arrange the wall is available as soon as cameras have been selected or a device exists.

Arranging the wall: dragging a tile onto another swaps the two, and dragging a tile to an empty cell moves it there.

![The Arrange page: the layout row at the top, the canvas with ten tiles in the middle (tile 9 is a control panel and tile 10 a clock), and Tips and the Order list below](https://cam-hub.almx.cc/guide/img/lvm-arrange-full.jpg)

The Arrange page

- **Layout row**: the same layout diagrams as on Adjust the Layout; the layout can be changed here directly. The Custom diagram appears once a layout has been drawn or while it is in use, and can only be selected here.
- **Canvas**: drawn in 16:9 landscape for the landscape page and in 9:16 portrait for the portrait page, showing the current wall page. The number of each filled tile is in its top-left corner. Camera tiles show a live picture (SD); a camera that is offline or outside the plan shows a black tile with a crossed-out camera icon, and a YouTube or Twitch stream shows its name. While the watermark is off, the camera name is in the bottom-left corner; when it is on, the watermark is previewed. Control panels on the canvas look as they do on the wall, without the crown of a panel that the plan does not cover; tapping one opens its editor and does not send a request. On a device held upright, the real landscape wall is flipped, but each tile keeps its number.
- **Unused tiles**: shown with a dashed outline and a +. They are tiles with nothing in them, either between filled tiles or after the last one. Tapping one offers what to put in it; see the table below.
- **Changing pages**: when there are more tiles than the layout holds, arrows and Page 1 of 2 appear below the canvas. Swiping left or right also changes the page. When the page shown holds nothing at all, Delete This Page appears next to the arrows: it removes the page, and the pages after it move up one, with their tiles in the same places. Cancel on the Arrange page restores it.
- **Tips**: a note that can be folded away. The folded state is remembered.
- **Order list**: the filled tiles only, each under its own tile number. A camera row shows the camera name over the device name, or a single name when both are the same. Other rows show the kind of content (Control, Clock, Label, Slot image or Empty slot for a tile that only has a color); a control panel row also shows the panel title, and a label row the text of the label, so tiles of the same kind can be told apart.
- Toolbar: Cancel in the top-left corner, Done in the top-right corner. Edit is beside the heading Order.

![The Arrange page for a wall of two pages: arrows and Page 1 of 2 below the canvas](https://cam-hub.almx.cc/guide/img/lvm-arrange-pages.jpg)

Changing pages on a wall of two pages

Tapping an unused tile opens a menu titled with the tile number, for example Slot 7:

| Choice | What it does |
| --- | --- |
| Put a camera here | Lists the cameras, grouped by device. The camera that is tapped goes into this tile. Cameras that are already on the wall are listed as well, with In tile 3 (the number of their tile); picking one moves it into this tile and leaves its old tile unused: Picking a camera that is already on the wall moves it here. |
| Move another tile here… | Moves a filled tile from any wall page into this tile; see [“Moving a tile into an empty tile”](https://cam-hub.almx.cc/guide/lvm.html#lvm-move). Offered when the wall has at least one filled tile. |
| Picture, control panel, clock or label… | Opens the Slot N page, where the tile is given a picture, a control panel, a clock, a label or a color; see [“What a tile can show besides a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-slots). |
| Copy from the landscape page… or Copy from the portrait page… | Copies a control panel, clock, label, picture or colored tile from the other page; see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages). Offered on the portrait page, and on the landscape page while the portrait page is switched on. |

To put a camera in a chosen tile:

1. In the LiveView Mix tab, tap Adjust the Layout, then tap Arrange the wall.
   **Check:** The Arrange page opens.
2. Tap an unused tile on the canvas, for example tile 7.
   **Check:** A menu titled Slot 7 appears.
3. Tap Put a camera here.
   **Check:** A list of the cameras, grouped by device, opens, titled Slot 7.
4. Tap a camera.
   **Check:** The list closes. The camera appears in tile 7 on the canvas and in the Order list under number 7. Tiles 1 to 6 that hold nothing stay empty.

To swap the places of two tiles:

1. Drag a filled tile on the canvas with one finger onto another tile. Pressing and holding first is not needed.
   **Check:** The dragged tile lifts and follows the finger, and the target tile shows a highlighted frame.
   ![The Arrange page while a tile is dragged: the dragged tile is lifted and the target tile is marked with a highlighted frame](https://cam-hub.almx.cc/guide/img/lvm-arrange-drag.jpg)
   Dragging onto the target tile
2. Lift the finger.
   **Check:** The two tiles have swapped places, and the Order list is updated.

- When a tile is dropped onto an unused tile, it moves there, and its old tile is left empty. No other tile moves.
- When the finger leaves the canvas before it is lifted, the wall is unchanged.
- A drag reaches only the tiles of the wall page on screen. To bring a tile from another wall page into an empty tile, use Move another tile here…. To move a filled tile to another wall page, drag its row in the Order list; the empty tiles stay where they are.
- Tapping a camera tile does nothing; cameras are removed in Choose Cameras or with the Order list. Tapping a tile that holds a picture, a control panel, a clock or a label opens its editor; see [“What a tile can show besides a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-slots).

To change places and empty tiles with the list:

1. Tap Edit beside the heading Order.
   **Check:** Every row of the Order list shows a reorder handle and a remove button.
2. Drag the reorder handle on the right of a row to a new position in the list.
   **Check:** The row moves to the new position, and each row in between moves up or down by one place. The contents change places among the same filled tiles; the empty tiles stay empty. The canvas is updated, across wall pages as well.
3. To empty a tile, swipe its row to the left and tap Delete; in editing mode, the remove button of the row can be used as well.
   **Check:** The row disappears and the tile becomes empty; no other tile moves. When a camera tile is emptied, that camera is also unticked in Choose Cameras.
4. Tap Done in the top-right corner.
   **Check:** The screen returns to the Adjust the Layout page, and the arrangement is kept.

- The canvas always shows a few unused tiles while the last wall page has room. When every tile of the layout is filled, select a layout with more tiles in the layout row, or empty a tile, before adding something new.
- Tapping Cancel in the top-left corner restores the wall to its state when the Arrange page was entered.

## Moving a tile into an empty tile

Move another tile here… moves any filled tile, from this wall page or another one, into an empty tile that was tapped. Its old tile is left empty, and nothing else moves. This is the way to fill an empty tile on the first wall page with a control panel that sits on the second wall page, which a drag cannot reach.

1. On the Arrange page, tap the unused tile that should receive the content, for example tile 9.
   **Check:** A menu titled Slot 9 appears.
2. Tap Move another tile here….
   **Check:** A list titled Slot 9 opens with every filled tile of the wall, from all wall pages, each under its tile number and described as in the Order list. The note below the list reads The one you pick moves into this tile, and its old tile is left empty. Nothing else moves.
   ![The list opened from Move another tile here… for slot 12: every filled tile under its number with its device, and the note that the picked tile moves and its old tile is left empty](https://cam-hub.almx.cc/guide/img/lvm-move-picker.jpg)
   Moving another tile into an empty tile
3. Tap the tile to move, for example the control panel in tile 12.
   **Check:** The list closes. The control panel is in tile 9, and tile 12 is empty. All other tiles keep their places.

To leave the list without moving anything, tap Cancel in its top-left corner.

## What a tile can show besides a camera

A tile does not have to hold a camera. Tap an unused tile and choose Picture, control panel, clock or label…, or tap a tile that already holds one of these, to open the Slot N page, and choose the content with the Shows menu:

| Content | Options and description |
| --- | --- |
| Empty | A plain colored space. Color selects the color; the default is black. Choosing Empty removes any picture, control panel, clock or label that the tile held. A tile given a color other than black stays on the wall as a colored tile and shows Tap to fill on the canvas; a black tile with nothing in it counts as unused. |
| Image | Choose Photo picks a picture from the photo library, and Take Photo takes one with the camera (not shown when the device has no camera). After a picture is chosen, Fill sets how it fills the tile: Default (the whole picture, possibly with black bars), Enlarge to fill (fills the tile, the edges are cropped) or Stretch to fill (fills the tile, the picture is distorted). Best size shows the size in pixels that the tile covers on a `3840 × 2160` screen (`2160 × 3840` for the portrait page). When a picture is already set, the button changes to Choose a Different Photo, and Remove Image appears. A picture is stored reduced to at most `512` pixels on its long side, so a picture in a large tile can look soft. |
| Control | A row of buttons; each button sends an HTTP request when it is tapped. For the setup of control panels and their buttons, see [Chapter 9, “Control panels and webhooks”](https://cam-hub.almx.cc/guide/webhook.html). |
| Clock | Shows the current time. Options: 24-hour (on by default; when off, the convention of the app language applies), Show seconds, Show date (on by default) and Show day of the week. The names of days and months follow the language of the app, and their order follows the convention of that language. |
| Label | Text on several lines. Text holds the content, Icon names a system symbol that is shown above the text (SF Symbol (optional); empty means no symbol), and Text color and Background set the colors. The defaults are white text on a black background. |

![The page for tile 7: the Shows menu lists Empty, Image, Control, Clock and Label](https://cam-hub.almx.cc/guide/img/lvm-slot-kinds.jpg)

The Shows menu

**Changing the kind of content removes the previous content**

When another kind is selected in the Shows menu, the previous content is removed at once. For example, changing Control to Clock removes the button settings of the control panel. Cancel in the top-left corner restores them.

To place a picture in an unused tile:

1. On the Arrange page, tap an unused tile on the canvas.
   **Check:** A menu titled with the tile number appears.
2. Tap Picture, control panel, clock or label….
   **Check:** The Slot N page opens, with Shows set to Empty.
3. Tap Shows and select Image.
   **Check:** The page shows the Image section with the Choose Photo button.
4. Tap Choose Photo, then tap a photo in the photo selection screen of the system.
   **Check:** The page shows a preview of the picture, with Fill, Best size, Choose a Different Photo and Remove Image.
   ![The tile page with Shows set to Image: a preview of the picture, then Fill, Best size, Choose a Different Photo and Remove Image](https://cam-hub.almx.cc/guide/img/lvm-slot-image.jpg)
   The options of a picture tile
5. In the Fill menu, select how the picture fills the tile.
   **Check:** The menu shows the chosen way.
6. Tap Done in the top-right corner.
   **Check:** The tile on the canvas shows the picture.

To place a clock in an unused tile:

1. Tap an unused tile on the canvas, tap Picture, control panel, clock or label…, and select Clock in the Shows menu.
   **Check:** The page shows the Clock section with 24-hour, Show seconds, Show date and Show day of the week.
   ![The page for tile 10 with Shows set to Clock: four switches for 24-hour, Show seconds, Show date and Show day of the week](https://cam-hub.almx.cc/guide/img/lvm-clock-slot.jpg)
   The options of a clock
2. Switch each option on or off as needed.
   **Check:** The clock on the canvas reflects the settings at once.
3. Tap Done in the top-right corner.
   **Check:** The page closes, and the canvas shows the clock.

To place a label in an unused tile:

1. Tap an unused tile on the canvas, tap Picture, control panel, clock or label…, and select Label in the Shows menu.
   **Check:** The page shows the Label section with Text, Icon, Text color and Background.
   ![The tile page with Shows set to Label: Text, Icon, Text color and Background](https://cam-hub.almx.cc/guide/img/lvm-slot-label.jpg)
   The options of a label
2. Enter the text to be shown in the Text field.
   **Check:** The tile on the canvas shows the text.
3. Optional: enter the name of a system symbol in the Icon field, and adjust the colors with Text color and Background.
   **Check:** The tile shows the symbol, and the colors change accordingly.
4. Tap Done in the top-right corner.
   **Check:** The page closes, and the canvas shows the label.

When the Slot N page of a new tile is closed without giving the tile anything, the tile stays unused. Pictures, clocks and labels do not use the camera allowance of the plan; control panels do. See [“How plan limits affect the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-limits).

## Watermark

Path: LiveView Mix › Adjust the Layout, then scroll to the Watermark section. The watermark overlays text on the picture of each camera tile, showing which camera of which device the picture comes from. On the full-screen wall, pictures carry no label by default, so the watermark is recommended when cameras of several devices share one wall. Each wall (the landscape page, the portrait page and each canvas of an iPhone Duo) has its own watermark settings.

| Option | Description | Default |
| --- | --- | --- |
| Show watermark | The main switch. The options below appear only when it is on. | Off |
| Position | Top left, Top, Top right, Center, Bottom left, Bottom or Bottom right. | Bottom right |
| Device name | Shows the name of the device. | On |
| Camera name | Shows the name of the camera. | On |
| IP address | Shows the address of the camera itself; when the device does not report one, the address of the device. | Off |
| Opacity | A slider from 0.2 to 1. | 0.85 |
| Color | The color of the text. | White |
| Text size | A slider from 8 to 28. | 11 |
| Font | System, Rounded, Monospaced or Serif. | System |
| Legibility | Keeps the text readable over the picture: Shadow, Outline, Backdrop (a semi-transparent plate behind the text) or None. When the background is too bright or too busy, use Backdrop. | Shadow |
| Preview | Previews the watermark on a light and a dark swatch. The sample names come from the first camera on the wall. | — |

1. On the Adjust the Layout page, scroll down to the Watermark section and switch on Show watermark.
   **Check:** The section expands and shows the options.
   ![The upper half of the watermark options: Show watermark, Position, Device name, Camera name, IP address and Opacity](https://cam-hub.almx.cc/guide/img/lvm-watermark.jpg)
   Switch, position and content
   ![The lower half of the watermark options: Color, Text size, Font, Legibility and the preview on a light and a dark swatch](https://cam-hub.almx.cc/guide/img/lvm-watermark-b.jpg)
   Color, size, font and preview
2. Select the Position, and switch on the names to be shown: Device name, Camera name or IP address.
   **Check:** The two swatches of Preview show the selected content and position.
3. Adjust Opacity, Color, Text size, Font and Legibility.
   **Check:** Preview reflects the adjustments at once.
4. Tap Done in the top-right corner.
   **Check:** The page closes. The camera pictures in the preview, on the arrange canvas and on the full-screen wall show the watermark.

- The watermark is drawn on camera tiles only, not on control panels, pictures, clocks or labels.
- When all three names are switched off, no text is shown.
- The watermark does not intercept touches; tapping a picture behaves as before.
- While the watermark is off, camera tiles in the preview show the camera number and name (with the Automatic arrangement only), camera tiles on the arrange canvas show the camera name, and the full-screen wall shows no label at all.

## Black bars, edge-to-edge video and the angle of the device

Path: LiveView Mix › Adjust the Layout › Black bars on this wall. When the shape of a camera picture differs from the shape of its tile, black bars appear. Black bars on this wall decides how all camera pictures on the wall handle them. There are three options:

- Default: the whole picture is shown, and black bars may appear.
- Enlarge to fill: the picture is enlarged in proportion until it fills the tile. The edges are cropped, and there are no black bars.
- Stretch to fill: the picture is stretched to fill the tile. Nothing is cropped and there are no black bars, but the picture is distorted.

YouTube and Twitch streams always show the whole picture, whatever this setting is; see [“YouTube and Twitch streams on the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-streams).

1. On the Adjust the Layout page, tap Black bars on this wall.
   **Check:** A menu lists Default, Enlarge to fill and Stretch to fill.
2. Select an option.
   **Check:** The menu shows the selected option. The camera pictures in the preview and on the full-screen wall follow it.
   ![A wall held sideways with Black bars on this wall set to Default: the camera pictures are shown whole, with black bars around the tiles](https://cam-hub.almx.cc/guide/img/lvm-fill-default.jpg)
   Default
   ![A wall held sideways with Black bars on this wall set to Enlarge to fill: the camera pictures fill the tiles and the edges are cropped](https://cam-hub.almx.cc/guide/img/lvm-fill-enlarge.jpg)
   Enlarge to fill

- This setting belongs to LiveView Mix only and is independent of the default under Settings › Picture › Black bars. Picture tiles have their own Fill option.
- The single-camera view that opens from the full-screen wall always shows the whole picture. The full-screen viewer of the preview has its own switch; see [“Opening a single camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-closeup).
- Settings › Picture › Edge-to-edge video is on by default. It lets full-screen video extend under the Dynamic Island and the rounded corners of the screen for the largest picture. When it is off, the picture keeps clear of these areas, at the cost of black bars. The setting applies to the full-screen wall of LiveView Mix as well.

### The angle of the device

The full-screen wall is not locked to an orientation. It rearranges itself with the angle of the device; no setting is needed. What decides is the shape of the space the wall fills, so an iPad window narrowed in Split View counts as upright.

| Angle of the device | What the wall looks like |
| --- | --- |
| Held sideways (wider than tall) | The layout is shown as it is. |
| Held upright (taller than wide), ready-made layout | The layout is flipped about its diagonal: 4 columns by 2 rows becomes 2 columns by 4 rows, and a large tile on the left moves to the top. The tiles are numbered again in reading order (left to right, then top to bottom), and the content follows the numbers. |
| Held upright, drawn layout | The layout is flipped about its diagonal as well, but each camera stays in the tile it was placed in, so a camera put in a large tile is still in that large tile. |
| Held upright, portrait page switched on | The portrait page is shown instead, as it was laid out; nothing is flipped. See [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages). |
| An area whose width equals its height | The layout is not flipped. |

![The full-screen wall held upright: after the 1 + 5 layout is flipped, the large tile is at the top and the other five tiles are below it and to its right](https://cam-hub.almx.cc/guide/img/lvm-wall-portrait.jpg)

Held upright, the layout is flipped about its diagonal

The canvas of the landscape page on the Arrange page is always drawn in landscape; held upright, the real wall is flipped as described above.

## The portrait page

LiveView Mix is laid out for a device held sideways. The portrait page is an optional second wall that is shown while the device is held upright, with its own cameras, layout, control panels, clocks, labels, pictures and watermark. It is off by default; while it is off, an upright device shows the landscape wall flipped (see [“Black bars, edge-to-edge video and the angle of the device”](https://cam-hub.almx.cc/guide/lvm.html#lvm-fit)). On an iPad, the portrait page is shown while the iPad or its window is taller than wide.

- The portrait page is laid out for an upright screen: its layout diagrams, its drawing grid and its arrange canvas are tall, and the wall is never flipped.
- The tab, the preview and the full-screen wall swap between the landscape page and the portrait page as the device turns. While a camera opened from the wall is shown, the wall stays as it is until the camera is closed.
- When the portrait page is switched on but has nothing on it yet, the upright tab shows Portrait page with the note This wall shows while the phone is upright. Pick its cameras, and lay it out for a tall screen. and the Set Up LiveView Mix button.
- The Choose Cameras and Adjust the Layout buttons of the tab open the page that is on screen. At the top of these pages, the switch with Landscape page and Portrait page moves between the two pages. On the portrait page, the switch Show this page when the phone is upright (on an iPad, Show this page when the screen is upright) turns the portrait page on or off. The first change made to the portrait page turns it on, unless the switch was already used in this editor.
- The portrait page can also be switched on and off with Settings › Portrait page, and set up there; see [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings).
- While the two canvases of an iPhone Duo are shown, they are shown instead of the portrait page; see [“Two canvases on iPhone Duo”](https://cam-hub.almx.cc/guide/lvm.html#lvm-canvases).
- The control panels of the portrait page count toward the plan while the portrait page is switched on; see [“How plan limits affect the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-limits). Their buttons also appear on the Apple Watch; see [“Buttons on Apple Watch”](https://cam-hub.almx.cc/guide/webhook.html#webhook-watch).

To set up the portrait page from the LiveView Mix tab:

1. In the LiveView Mix tab, tap Choose Cameras.
   **Check:** The Choose Cameras page opens with the Landscape page and Portrait page switch at the top.
2. Tap Portrait page in the switch.
   **Check:** The page shows the cameras of the portrait page, and below the page switch the switch Show this page when the phone is upright, which is off.
   ![The Choose Cameras page with Portrait page selected: the switch Show this page when the phone is upright turned on and 2 cameras selected](https://cam-hub.almx.cc/guide/img/lvm-page-switch.jpg)
   Choosing the cameras of the portrait page
3. Tick the cameras for the upright wall.
   **Check:** The count at the top increases, and Show this page when the phone is upright switches on with the first tick.
4. Tap Done in the top-right corner.
   **Check:** The page closes.
5. Hold the phone upright.
   **Check:** The tab shows the preview of the portrait page. Held sideways, it shows the landscape page again.
6. Hold the phone upright and tap Adjust the Layout.
   **Check:** The Adjust the Layout page opens on the portrait page, with tall layout diagrams. Choose a layout and arrange the tiles as for the landscape page; see [“Adjusting the layout”](https://cam-hub.almx.cc/guide/lvm.html#lvm-layout) and [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange).
   ![The full-screen wall of the portrait page on an upright iPhone: a 2 × 3 layout with two cameras in the top row and the close button in the top-left corner](https://cam-hub.almx.cc/guide/img/lvm-portrait-wall.jpg)
   The portrait page in full screen

### Copying control panels, clocks, labels and pictures between the pages

A control panel, clock, label, picture or colored tile that has been set up on one page can be copied to the other instead of being built again. Cameras are not copied; they are placed with Put a camera here.

1. On the Arrange page of the portrait page, tap an unused tile.
   **Check:** The menu titled with the tile number shows Copy from the landscape page… among its choices. On the landscape page, the choice is Copy from the portrait page…, offered while the portrait page is switched on.
2. Tap Copy from the landscape page….
   **Check:** A list opens under the heading Landscape page. Each row shows the kind of tile, a control panel's title or a label's text, and its tile number on that page. When there is nothing to copy, the list shows Nothing to copy.
3. Tap the tile to copy.
   **Check:** The list closes, and the copy appears in the tile that was tapped.

The copy is independent of the original, as the note under the list says: The copy is set up on its own: changing it later leaves the other page as it is. A copied control panel counts toward the plan on its own. A copied picture is stored twice; when the other page holds a picture, a second note says so: A copied picture is kept twice, so it counts twice towards the size of your iCloud backup.

## Two canvases on iPhone Duo

On an iPhone Duo held half-folded, with the fold across the screen, LiveView Mix can be split at the fold into two canvases: the upper canvas above the fold and the lower canvas below it. Each canvas is a wall of its own, with its own cameras, layout, wall pages, control panels and close-up; a typical use is cameras on the upper canvas and control panels on the lower one. The setting appears only on an iPhone Duo; for the iPhone Duo in general, see [“iPhone Duo”](https://cam-hub.almx.cc/guide/tour.html#tour-duo).

| Position of the iPhone Duo | What LiveView Mix shows |
| --- | --- |
| Half-folded, fold across the screen | The upper canvas above the fold and the lower canvas below it, separated by a dark strip that lies on the fold. |
| Opened flat, closed, or held upright like a book | The upper canvas alone. Swiping past its last wall page shows the lower canvas; swiping back past the first wall page of the lower canvas returns to the upper one. Two dots at the top of the screen show which canvas is on screen. With the portrait page switched on and the screen upright, the portrait page takes the place of the upper canvas. |

To switch on the two canvases and set up the lower one:

1. On the iPhone Duo, tap the Settings tab and switch on Two canvases.
   **Check:** The switch is on. The LiveView Mix section now lists Upper canvas and Lower canvas.
2. Half-fold the iPhone Duo, and tap the LiveView Mix tab.
   **Check:** The tab shows the upper canvas above the fold and the lower canvas below it. An empty canvas shows its name and the Set Up LiveView Mix button. The top-right corner of the screen keeps only the Full screen button.
   ![iPhone Duo half folded with Two canvases on: four cameras on the upper canvas above the fold, four on the lower canvas below it, and a dark strip on the fold](https://cam-hub.almx.cc/guide/img/duo-lvm-canvases.png)
   Two canvases: the wall is cut at the fold
3. Tap the round button with sliders in the top-right corner of the lower canvas.
   **Check:** A menu titled Lower canvas offers Choose Cameras and Adjust the Layout. The same button on the upper canvas opens the same choices for the upper canvas, in a menu titled Upper canvas (or Portrait page while the portrait page takes its place).
4. Tap Adjust the Layout, then set up the lower canvas as any wall; see [“Adjusting the layout”](https://cam-hub.almx.cc/guide/lvm.html#lvm-layout) and [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange).
   **Check:** After Done, the lower canvas shows its tiles below the fold.

- In the LiveView Mix tab, each canvas shows its wall in its own layout, with its own wall pages, as on the full-screen wall. There is no preview note and no Arrangement: Automatic button.
- Tapping a camera on a canvas opens the single-camera view of that camera inside the canvas, as described under "From the full-screen wall" in [“Opening a single camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-closeup). Tapping the still picture of a camera beyond the plan does nothing.
- Full screen opens both canvases edge to edge, with the ✕ button in the top-left corner of the upper canvas.
- While only one canvas fits (the iPhone Duo opened flat, closed or held upright like a book), the full-screen wall shows one canvas at a time, as in the tab. Tap ✕ on the visible canvas to close the wall.
- While the two canvases are shown, the editors have no Landscape page and Portrait page switch.
- The control panels of the lower canvas count toward the plan, and appear on the Apple Watch, only while the two canvases are switched on.
- The lower canvas travels in a backup. Restored on an iPhone or an iPad, it is kept but not shown; restored on an iPhone Duo again, it returns.

## The full-screen wall

Path: LiveView Mix › Full screen. The full-screen wall places all tiles in the selected layout and fills the screen. The wall carries no labels unless the watermark is switched on.

The full-screen wall: swiping moves between pages, a tap on a camera opens its close-up, and Back returns to the wall.

1. In the LiveView Mix tab, tap Full screen (the gold wall icon) in the top-right corner.
   **Check:** The screen changes to the full-screen wall. The status bar is hidden, and a ✕ button (Close) is in the top-left corner.
   ![The full-screen wall held sideways: two large tiles, six small camera tiles, a control panel and a clock, with the close button in the top-left corner](https://cam-hub.almx.cc/guide/img/lvm-wall-fullscreen.jpg)
   The full-screen wall
2. When the wall has several wall pages, swipe to the left.
   **Check:** The next wall page is shown, and the page dots at the bottom of the screen move to the next dot.
   ![The full-screen wall held sideways: a wall of two pages, with page dots at the bottom of the screen](https://cam-hub.almx.cc/guide/img/lvm-wall-paging.jpg)
   A wall of two pages
3. Swipe to the right.
   **Check:** The previous wall page is shown again.
4. Tap ✕ in the top-left corner.
   **Check:** The wall closes and the LiveView Mix tab is shown again.

- **Paging**: when there are more tiles than the layout holds, the wall is divided into wall pages. The number of wall pages is the number of tiles divided by the tiles per page, rounded up. Positions that a wall page does not fill, and empty tiles, are black. With several wall pages, page dots appear at the bottom of the screen.
- **Opening page**: the wall opens on the first wall page that has something to show. When a long wall begins with a run of cameras that cannot be shown, it does not stop on a page that consists only of status texts.
- **Streams**: only the wall page that is being looked at plays; neighboring pages are not connected, which saves bandwidth. Keep cameras connected between pages changes this; see [“LiveView Mix in Settings”](https://cam-hub.almx.cc/guide/lvm.html#lvm-settings).
- **Buttons over the picture**: the close button, and the buttons over a camera opened from the wall, are large white symbols on a dark disc with a thin white ring, so they stay visible and can be hit reliably over a black or a bright picture.
- **Tapping a camera**: opens the single-camera view of that camera; see [“Opening a single camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-closeup).
- **Tapping a YouTube or Twitch tile**: opens that stream full screen; see [“YouTube and Twitch streams on the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-streams).
- **Tapping a button of a control panel**: sends the request. When the button is set to ask for confirmation first, a confirmation dialog appears; see [Chapter 9, “Control panels and webhooks”](https://cam-hub.almx.cc/guide/webhook.html).
- **Status texts**: a tile that cannot be shown keeps its position and shows a status text. Tapping a tile marked No signal, Disabled, License limit reached. Live view unavailable. or Camera removed does nothing. When a camera of the wall is beyond the plan, a line above the tiles reads, for example, Your plan can play 2 cameras. The others show a still picture.; tapping it opens the plans page. Tapping a Paused tile opens the single-camera view, which also shows Paused. See [“When a tile cannot show a camera”](https://cam-hub.almx.cc/guide/lvm.html#lvm-states).
- **The wall cannot be rearranged by dragging.** To adjust the tiles, return to Arrange; see [“Arranging the wall and its tiles”](https://cam-hub.almx.cc/guide/lvm.html#lvm-arrange).
- **Turning the device**: with the portrait page switched on, the wall changes between the landscape page and the portrait page as the device turns; see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages). On an iPhone Duo with two canvases, see [“Two canvases on iPhone Duo”](https://cam-hub.almx.cc/guide/lvm.html#lvm-canvases).
- **Screen**: while live pictures are on the wall, the device does not lock the screen automatically.
- **Nothing to show**: when there are no tiles at all, the screen shows LiveView Mix is empty. When every tile, from tile 1 to the last filled tile, is a camera that cannot be shown (No signal, Disabled, License limit reached. Live view unavailable. or Camera removed), the screen shows These cameras aren't set up here with the note Add cameras in Settings → LiveView Mix on your iPhone or iPad. instead of the tiles. A single other tile is enough to show the wall: a camera that can play, a Paused camera, a picture, a clock, a label, a control panel, a colored tile or an empty tile. The preview in the LiveView Mix tab still shows the tiles with their status texts, unless every camera on the wall has been removed; it then shows LiveView Mix is empty. The same applies to each canvas of an iPhone Duo and to the full-screen wall of an Apple TV.

## Opening a single camera

Tapping a camera on the wall or in the preview opens a large picture of that camera. The two entry points open different screens. A YouTube or Twitch tile opens its own full-screen view instead; see [“YouTube and Twitch streams on the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-streams).

### From the full-screen wall

The screen is the single-camera view of that camera, always playing in HD. In the top-left corner are the back button ‹ (Back) and the camera name. When the device supports recording playback, the Recordings button (a clock icon) is in the top-right corner. When the camera supports PTZ, a PTZ pad is in the bottom-right corner. When the picture carries sound, a speaker button (Mute, Unmute) is in the bottom-left corner. This view has no SD and HD switch and no black-bar switch.

1. On the full-screen wall, tap the picture of a camera.
   **Check:** The screen changes to the single-camera view of that camera.
   ![The single-camera view opened from the wall: the back button and the name in the top-left corner and the PTZ pad in the bottom-right corner](https://cam-hub.almx.cc/guide/img/lvm-wall-zoom.jpg)
   The single-camera view opened from the wall
   ![The full-screen viewer opened from the preview: the close button in the top-left corner, the name, the HD button and the black-bar button at the top, and page dots below](https://cam-hub.almx.cc/guide/img/lvm-immersive.jpg)
   The full-screen viewer opened from the preview
2. Spread two fingers apart on the picture.
   **Check:** The picture is enlarged, up to 5 times. While it is enlarged, dragging with one finger moves the picture.
3. Double-tap the picture.
   **Check:** The picture is enlarged to 2 times; another double-tap returns it to its original size.
4. When the device supports recording playback, tap Recordings in the top-right corner.
   **Check:** The screen opens the picture and the recording playback of that camera, with Done in the top-right corner. For the operation, see [Chapter 6, “Single-camera view”](https://cam-hub.almx.cc/guide/single.html) and [Chapter 7, “Recording playback and speed”](https://cam-hub.almx.cc/guide/playback.html).
5. Tap the back button ‹ in the top-left corner.
   **Check:** The screen shows the full-screen wall again. A camera head that is still turning stops. For PTZ control, see [“PTZ control: moving the camera”](https://cam-hub.almx.cc/guide/single.html#single-ptz).

### From the preview

The screen is the full-screen viewer: one camera at a time, and swiping left or right changes to the next camera. The cameras that can be reached are those in the preview that can play (online, within the plan and not paused), in the same order as on the wall. Page dots are at the bottom of the screen.

- ✕ (Close): closes the viewer and returns to the preview.
- The camera name is at the top center.
- The HD / SD button in the top-right corner switches the quality; the text on the button is the current quality. The viewer always opens in HD, and a switch applies to the current viewing only and is not saved.
- The black-bar button in the top-right corner switches between Default and Stretch to fill, again for the current viewing only. When the black-bar setting of the wall is anything other than Default, the viewer starts on Stretch to fill.
- The speaker button in the bottom-left corner appears only when the picture carries sound.

Tapping a camera in the preview that the plan does not cover (a still picture with License limit reached. Live view unavailable.) opens the plans page; see [Chapter 11, “Plans and limits”](https://cam-hub.almx.cc/guide/plans.html). Tapping a camera that is offline, disabled or paused does nothing. Sound plays only in the single-camera view and in this full-screen viewer; for switching it on, see [Chapter 6, “Single-camera view”](https://cam-hub.almx.cc/guide/single.html).

## YouTube and Twitch streams on the wall

A YouTube live stream or a Twitch channel that has been added to Cam Hub (see [“Adding YouTube live streams and Twitch channels”](https://cam-hub.almx.cc/guide/add.html#add-streams) and [“YouTube and Twitch streams”](https://cam-hub.almx.cc/guide/single.html#single-streams)) can be placed in a tile like a camera, through Choose Cameras or Put a camera here.

- The tile plays the stream in the site's own player, without sound, so several tiles never compete for sound.
- Tapping the tile, in the preview or on the full-screen wall, opens the stream as large as the screen allows; the picture carries on without loading the stream again. The site's own controls work there, and the ✕ button (Close) and a speaker button (Mute, Unmute) sit beside the picture, never over it. The speaker button follows the same sound switch as the cameras.
- The stream has no SD and HD setting; its quality follows the size of the tile, and the full-screen view plays it at the size of the screen.
- The stream is always shown whole, with black bars where its shape differs from the tile. Black bars on this wall applies to cameras only, because the site's own player may not be cropped.
- Until the terms of the site have been agreed on this device, the tile shows the stream name and Agree to YouTube's terms to play this stream. or Agree to Twitch's terms to play this channel. Tapping the tile opens the full-screen view with Review Terms…; after Agree and Continue, the stream plays.
- Where YouTube and Twitch are not available, a stream that arrives in a share code or a backup shows its name and Not available in this region or language.
- YouTube and Twitch streams never count toward the plan and are never locked.
- On Apple TV, these tiles show the stream name only; see [“Differences on Apple TV”](https://cam-hub.almx.cc/guide/lvm.html#lvm-tv).

## When a tile cannot show a camera

A camera that cannot be shown keeps its position on the wall, and its tile shows a dark plate with a status text. Because the position is kept, no other tile moves.

| Display | Meaning | What to do |
| --- | --- | --- |
| No signal | The device reports the camera as offline. | Check the power and the network of the camera; see [Chapter 15, “Troubleshooting”](https://cam-hub.almx.cc/guide/trouble.html). |
| Disabled | The camera has not been enabled. | Enable the camera on the device page or in Settings › Choose which cameras to show; see [Chapter 4, “The Devices tab and cameras”](https://cam-hub.almx.cc/guide/devices.html). |
| A darkened still picture with a crown and License limit reached. Live view unavailable. | The camera is enabled, but the plan does not cover it. The tile shows one snapshot of the camera; in a small tile only the crown. | See [“How plan limits affect the wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-limits) and [Chapter 11, “Plans and limits”](https://cam-hub.almx.cc/guide/plans.html). |
| Paused | The camera was paused with Pause Video; the tile shows a gray plate. | Resume it with Resume Video on the device page; see [Chapter 4, “The Devices tab and cameras”](https://cam-hub.almx.cc/guide/devices.html). |
| Camera removed | The tile points at a camera that Cam Hub no longer has. | Handle it with Empty Those Slots on the Choose Cameras page; see [“Choosing cameras and quality”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pick). |

When every tile of the wall, up to the last filled one, shows No signal, Disabled, License limit reached. Live view unavailable. or Camera removed, the full-screen wall shows These cameras aren't set up here instead of the plates; see [“The full-screen wall”](https://cam-hub.almx.cc/guide/lvm.html#lvm-wall).

![The full-screen wall held sideways: several tiles show No signal, a still picture beyond the plan, Disabled and Camera removed](https://cam-hub.almx.cc/guide/img/lvm-wall-states.jpg)

Tiles that cannot show a camera

![The preview of the LiveView Mix tab with six tiles: one live picture, two tiles Camera removed, and one tile each for Disabled, No signal and a camera beyond the plan; the note Preview only — full screen shows your layout. is at the bottom](https://cam-hub.almx.cc/guide/img/lvm-unavailable-plates.jpg)

The same plates in the preview of the LiveView Mix tab

- While a tile is connecting, it shows a spinning circle. When the connection fails, the tile explains the reason in a short text; a temporary failure is retried automatically.
- While Keep cameras connected between pages is off, a tile first shows only the camera name at the moment its wall page comes into view, and the picture follows.
- Hide offline cameras in Settings applies to the walls of the Live tab only. It does not remove tiles from LiveView Mix.
- Deleting a device in the app empties the tiles that belong to it, on every wall. No other tile moves, and control panels keep their places too.

## How plan limits affect the wall

LiveView Mix itself does not limit the number of cameras on the wall. The number of cameras that can play at the same time is decided by the plan; for the details of the allowances, see [Chapter 11, “Plans and limits”](https://cam-hub.almx.cc/guide/plans.html).

- **Free plan**: at most 2 enabled cameras across the whole app (single cameras and cameras on recorders together), and at most 1 recorder. A camera beyond the allowance shows Disabled on the wall; a camera that is enabled but not covered shows its still picture and License limit reached. Live view unavailable. In both cases, the position of the tile is kept.
- **The one-time purchase and subscriptions**: the one-time purchase allows 6 cameras in total, those of up to 2 recorders included; camera plans raise the number of single cameras, and NVR plans the number of recorders, with every camera of a covered recorder. See [“How plans combine”](https://cam-hub.almx.cc/guide/plans.html#plans-stack).
- **Enabling cameras**: after a plan is upgraded, cameras that were disabled are not enabled automatically; they must be switched on on the device page or in Settings › Choose which cameras to show. A plan with no limit on either axis enables all cameras automatically, and Choose which cameras to show is then not shown in Settings.
- **Control panels use the camera allowance, after the cameras**: each control panel counts as one single camera against the camera allowance of the plan, and not against the recorder allowance. Panels only use what the cameras leave of that allowance (on the Free plan, what standalone cameras and cameras on recorders leave), so a control panel never takes a picture away from a camera. When the allowance is used up, the control panel stays in place, but its buttons are unavailable. On the full-screen wall, the tile shows a crown, the panel title and Not in your plan (a small tile shows only the crown and the title, or only the crown). In the preview, the tile shows a crown and Not in your plan. The arrange canvas still draws the panel with its buttons. Pictures, clocks and labels do not use the allowance.
- **Each panel on each wall counts**: the control panels of the landscape page always count; those of the portrait page count while it is switched on, and those of the lower canvas while the two canvases of an iPhone Duo are switched on. A panel copied to the other page counts on its own. Panels are covered in the order landscape page, lower canvas, portrait page, each wall in tile order.
- **YouTube and Twitch streams**: never count toward the plan and always play.
- **Cameras beyond the plan**: they show a still picture (see [“Cameras the plan does not cover”](https://cam-hub.almx.cc/guide/plans.html#plans-locked)); tapping one in the preview opens the plans page. On the Choose Cameras page and on the arrange canvas, these cameras show no live picture.
- **Custom layouts**: at most 8 × 8, which is 64 tiles; see [“Drawing a custom layout”](https://cam-hub.almx.cc/guide/lvm.html#lvm-custom).

## LiveView Mix in Settings

Path: Settings › LiveView Mix. The LiveView Mix section lists one row per wall, each with the number of selected cameras at its end (6 cameras), or Not set up before setup:

- LiveView Mix: the wall. While the portrait page is switched on, this row is called Landscape page; on an iPhone Duo with two canvases, Upper canvas.
- Portrait page: shown while the portrait page is switched on.
- Lower canvas: shown on an iPhone Duo while the two canvases are switched on.

Tapping a row opens a page that holds the camera selection, the full-screen layout, the watermark and paging of that wall on one page. The options work as described in the sections above. Cancel in the top-left corner restores everything changed since the page was entered, and Done in the top-right corner keeps the changes.

Below the LiveView Mix section, the Portrait page switch has a section of its own (see [“The portrait page”](https://cam-hub.almx.cc/guide/lvm.html#lvm-pages)), and on an iPhone Duo, so does the Two canvases switch (see [“Two canvases on iPhone Duo”](https://cam-hub.almx.cc/guide/lvm.html#lvm-canvases)). Both are off by default.

![The Settings tab: the LiveView Mix section with the number of cameras at the end of the row, the Open on launch menu below it, currently set to Last viewed, and the Portrait page switch](https://cam-hub.almx.cc/guide/img/settings-2.jpg)

The LiveView Mix section of the Settings tab

### Open on launch

Open on launch decides which screen the app shows when it starts:

- Last viewed (the default).
- LiveView Mix: opens the LiveView Mix tab.
- LiveView Mix Full Screen: opens the LiveView Mix tab and goes straight into the full-screen wall after the start, once. Tapping ✕ returns to the preview in the tab.
- Each device: opens the Live tab and shows that device.

The options LiveView Mix and LiveView Mix Full Screen appear only after the wall has been set up, or while the portrait page or the two canvases are switched on.

1. Tap the Settings tab at the bottom of the screen and scroll to the LiveView Mix section.
   **Check:** The screen shows the LiveView Mix row and the Open on launch menu.
2. Tap Open on launch.
   **Check:** The screen shows the list of options, with the current option ticked.
   ![The options of Open on launch: Last viewed, LiveView Mix, LiveView Mix Full Screen and each device](https://cam-hub.almx.cc/guide/img/lvm-open-on-launch.jpg)
   The options of Open on launch
3. Select LiveView Mix Full Screen.
   **Check:** The menu shows LiveView Mix Full Screen. The next time the app starts, it goes straight into the full-screen wall.

### Keep cameras connected between pages

Keep cameras connected between pages in the Paging section is off by default. When it is on, wall pages that are not being looked at stay connected, so the picture appears at once when swiping instead of a black tile while the camera reconnects. The cost is more bandwidth and battery; the effect is largest for recorders that sign in with a session. At most 12 streams are kept. When the switch is turned off, the kept connections are closed at once. The switch applies to the streams of the whole app.

1. On the Adjust the Layout page, scroll down to the Paging section.
   **Check:** The screen shows the Keep cameras connected between pages switch with its explanation.
   ![The lower half of the Adjust the Layout page: the Watermark section and the Paging section with the Keep cameras connected between pages switch](https://cam-hub.almx.cc/guide/img/lvm-layout-2.jpg)
   The Paging section
2. Switch on Keep cameras connected between pages.
   **Check:** The switch is on.

### Backup and restore

The settings of every wall (the landscape page, the portrait page and the lower canvas, each with its cameras and tiles, layout, custom layout, watermark, control panels and pictures), the portrait page and two canvases switches and the arrangement of the preview belong to the app settings and are stored with an iCloud backup (see [“Several named backups: renaming and deleting”](https://cam-hub.almx.cc/guide/share.html#share-versions)); when cameras are exported, switching on Include app settings carries them along as well. On restore, a camera tile whose device the backup does not bring back becomes an empty tile; no other tile moves. Pictures make a backup larger, and a picture copied to the other page counts twice. For the procedure, see [Chapter 10, “Sharing and backup”](https://cam-hub.almx.cc/guide/share.html).

## Differences on Apple TV

Apple TV shows the wall that arrives with a backup or a share code, and it can choose the cameras of that wall itself in Settings › LiveView Mix: select a camera once to add it at SD, again for HD and once more to remove it; All SD and All HD set the quality of every chosen camera at once. The row under Full-screen layout chooses a ready-made layout, or a custom layout that was drawn on an iPhone or iPad, and Black bars on this wall sets the black bars. Arranging the wall, editing its tiles, drawing a custom layout and creating control panels are done on the iPhone or iPad; see [“The LiveView Mix tab”](https://cam-hub.almx.cc/guide/appletv.html#appletv-lvm). Apple TV shows the landscape page only: the portrait page and the lower canvas of an iPhone Duo are not shown, and their control panels do not count toward the plan there. Control panels appear, and can be pressed, on the full-screen wall only; see [“How a panel looks on the wall”](https://cam-hub.almx.cc/guide/webhook.html#webhook-wall). YouTube and Twitch tiles show the stream name with the note that these streams play only on iPhone and iPad.
