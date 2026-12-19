# Changelog

All notable changes to `@eightmile/icons`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.11.0] - 2026-12-19

### Added

- Three icons, under Tabler's names, so that PencePal's web client and site can draw only from
  this package: Folder (lifts and tips back about its lower left corner, as if picked up; the cut
  is on the top edge, right of the tab), Menu2 (its three lines nudge right in turn; the top line
  carries the cut) and Camera (the lens blinks like a shutter; the cut is on the body's right
  shoulder). 213 icons in all.

## [0.10.0] - 2026-12-18

### Added

- Four icons, under Tabler's names, for the menu of Megalife's developer docs: Rocket (lifts off
  up and to the right as its exhaust is drawn out behind it; the cut is on the body's right
  shoulder), Alarm (the clock shakes on its feet and its bells ring a beat behind), Gauge (the
  needle sweeps across the dial and settles) and Webhook (an event passes from node to node, each
  popping in turn; the top node carries a narrow cut). 210 icons in all.

## [0.9.0] - 2026-12-10

### Added

- Eight icons, under Tabler's names, so that the TradeOps staff area can draw only from this
  package: Notebook (a ledger whose entries are written in again), Package (a parcel that hops as
  it is set down), BuildingWarehouse (the top crate hops onto the stack), ClipboardCheck (a job
  sheet whose tick redraws), Speakerphone (the horn buzzes and its sound goes out a beat behind),
  Signature (written out again on its line, which carries the cut), Login (the arrow nudges in
  through the door, Logout's mirror) and Eraser (scrubs along its line). 206 icons in all.

## [0.8.0] - 2026-11-28

### Added

- Heart, under Tabler's name: an outline heart, for TicketOps' favourite events (the heart on an
  event card and the event page, and a customer's Favourites page). It swells about its centre on
  hover, like a beat; the right lobe carries the cut on its upper shoulder, clear of the cusp. A
  favourited heart is filled by the consumer's own CSS, so the drawing stays a stroke. 198 icons
  in all.

## [0.7.0] - 2026-11-28

### Added

- GiftCard, under Tabler's name: a card tied with a bow, for TicketOps' gift cards (the dashboard's
  Gift cards page, a customer's balance and the cart's switch). The bow springs about its knot on
  hover; the card carries the cut on its top edge at the right, as CreditCard's does. 197 icons
  in all.

## [0.6.0] - 2026-11-27

### Added

- Wheelchair, under Tabler's name: an empty wheelchair facing right, for the seats a venue marks
  accessible (TicketOps' Show accessible seats switch and the seat card). It rolls forward on hover;
  the big wheel carries the cut, low on its right, clear of the frame that meets it. 196 icons in all.

## [0.5.0] - 2026-11-27

### Added

- BrandLinkedin, under Tabler's name: LinkedIn's own mark, unaltered, from simple-icons 10.4.0,
  the last release before LinkedIn had it removed there. It was the one TicketOps icon not carried
  over in 0.1.0, so TicketOps can now draw from this package alone. It pops on hover like the other
  brand marks. 195 icons in all.

## [0.4.0] - 2026-11-27

### Added

- LayoutSidebarLeftCollapse and LayoutSidebarLeftExpand, under Tabler's names, for the button that
  folds a dashboard's menu down to its icons and opens it out again (acs-ui and the ticketops
  dashboards). A panel with its sidebar's edge and a chevron; on hover the edge slides the way the
  sidebar goes and the chevron follows. 194 icons in all.

## [0.3.0] - 2026-11-27

### Added

- ShieldX and ShieldQuestion, beside ShieldCheck, so acs-ui's live map can say whether a reader would carry on if
  its server went down, would stop, or can't be told. The same shield and cut as ShieldCheck; the cross shakes as
  CircleX's does, and the question mark tilts as HelpCircle's does. 192 icons in all.

## [0.2.0] - 2026-11-27

### Added

- 27 icons, under Tabler's names, so that acs-ui can draw only from this package: Scan,
  TextScan2, FocusCentered, PlayerPlay, PlayerPause, PlayerStop, UserShield, Note, ExternalLink,
  DeviceCameraPhone, Cloud, AlertOctagon, Dashboard, TopologyStar3, Restore, PlugConnectedX,
  LayoutGrid, LayoutGridAdd, LayoutDashboard, LayersSubtract, Flag, FileText, ClockCheck,
  CircleX, CircleDashed, ArrowsMaximize and ArrowsMinimize. 190 icons in all.

### Changed

- The gallery is a page that follows the viewer's light or dark setting. Controls on the page
  switch the segment and freeze every motion. It can be published as it is, and the query
  parameters still work for headless screenshots.
- An icon is left uncut when no stroke in it is long enough to cut (11 units), not only when it
  is made of dots. This is what the tests already measured. CircleDashed is the first such icon
  that isn't dots: its dashes are too short, and its gaps are already its breaks. The test now
  measures every subpath of a path, so a long stroke drawn after a dot can no longer pass uncut.

## [0.1.0] - 2026-11-25

### Added

- 163 icons in 15 groups, each in three segments: **dynamic**, whose parts move when the icon's
  control is hovered or focused; **static**; and **cropped**, whose strokes are broken by soft
  cuts.
- 116 icons drawn for TicketOps, carried over with their motions. LinkedIn's mark is not one of
  them: LinkedIn had it removed from simple-icons.
- 47 new icons, among them Message, Phone, Send, ArrowRight, ArrowDown, BrandGithub, CoinPound,
  and the technology set Eight Mile's pages draw (Server, Database, Robot, GitBranch…).
- `@eightmile/icons/manifest`, listing every icon with its group.
- `gallery.html` (`npm run gallery`) for reviewing every icon in every segment.
- Published to the GitLab package registry of `projects4833423/eightmile-icons`, which anyone
  can pull from.
