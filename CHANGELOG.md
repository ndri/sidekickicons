# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Add new icon (`plug-up-right`)

## [0.24.0] - 2026-11-22

### Added

- Add new icons (`bicycle`, `plug-slash`, `handshake`, `skip-forward`, `skip-backward`, `step-forward`, `step-backward`)

### Fixed

- Declare `@types/react` as an optional peer dependency of `@sidekickicons/react` and `@sidekickicons/react-native`, so their types resolve when packages are installed outside the project, as with pnpm's global virtual store

## [0.23.0] - 2026-11-07

### Added

- Add new icons (`calendar-plus`, `calendar-minus`, `calendar-check`, `calendar-x-mark`, `user-check`, `user-x-mark`, `document-x-mark`, `folder-check`, `folder-arrow-up`, `cloud-check`, `cloud-slash`, `wifi-slash`, `camera-slash`, `photo-slash`, `computer-desktop-slash`, `shield-x-mark`, `cloud-x-mark`, `cloud-plus`, `cloud-exclamation`, `cloud-arrow-path`, `calendar-arrow-path`, `calendar-exclamation`, `document-exclamation`, `folder-exclamation`, `bookmark-plus`, `bookmark-check`, `bookmark-x-mark`, `trash-arrow-up`, `trash-x-mark`, `map-pin-slash`, `heart-slash`, `star-slash`, `document-arrow-path`, `folder-arrow-path`, `user-exclamation`, `shield-plus`)

## [0.22.0] - 2026-11-05

### Added

- Add new icons (`barrier`, `cc`, `ad`, `plug`, `usb`, `stethoscope`, `fork-knife`, `car`)

## [0.21.0] - 2026-11-04

### Added

- Add new icons (`arrow-uturn-left-down`, `arrow-uturn-right-down`, `battery-charging`, `folder-x-mark`, `chart-line-up`, `chart-line-down`, `hammer`, `dumbbell`, `face-id`)

## [0.20.0] - 2026-11-02

### Added

- Add new icons (`bluetooth`, `leaf`, `gauge`, `git-branch`, `headset`, `pill`, `forward-bar`, `backward-bar`, `anchor`)

## [0.19.0] - 2026-11-01

### Added

- Add new icons (`arrow-curve-up-left`, `arrow-curve-up-right`, `arrow-curve-down-left`, `arrow-curve-down-right`, `arrow-curve-left-up`, `arrow-curve-left-down`, `arrow-curve-right-up`, `arrow-curve-right-down`, `section-sign`, `crosshair`, `gender-male`, `gender-female`, `gender-trans`, `gender-ambiguous`, `corners-pointing-out`, `corners-pointing-in`, `hourglass`, `crop`, `circle-half-full`, `battery-25`, `battery-75`)

## [0.18.0] - 2026-10-31

### Added

- Add new icons (`target`, `coffee`, `star-half`, `snowflake`, `eraser`, `check-square`, `inbox-arrow-up`, `percent`, `infinity`)

## [0.17.0] - 2026-10-30

### Added

- Add new icons (`keyboard`, `italic-slash`, `paint-brush-slash`, `arrow-uturn-down-right`, `arrow-uturn-up-left`, `table-cells-merge`, `table-cells-split`, `video-camera-arrow-down-left`, `video-camera-arrow-up-right`, `video-camera-x-mark`, `camera-rotate`)

### Changed

- Make the gap beside the slash in the outline `pin-slash` icon a full pen wide, like in the other slashed icons

## [0.16.0] - 2026-10-29

### Changed

- Generate every icon from a code definition instead of drawing it by hand. Icons look the same except:
  - Redesign the micro `dice` icon as a flat die showing five, and round the corners of the other `dice` icons
  - Show two letters instead of three in the micro `lettered-list` icon, so they stay legible
  - Make strokes and cut-outs in mini and micro icons consistently 1.5 wide, like Heroicons (slightly bolder mini `lettered-list` letters, slightly wider gaps in a few others)
  - Fix the solid `chevron-down-up`, `chevron-left-right` and `chevron-right-left` icons being slightly off the pixel grid

## [0.15.0] - 2026-01-13

### Added

- Add new icons (`face-meh`, `arrow-bottom-left-on-square`)

## [0.14.0] - 2025-07-24

### Added

- Add new icons (`arrow-path-single-clockwise`, `arrow-path-single-counter-clockwise`, `archive-box-arrow-up`)

### Changed

- Fix centering of `radial-rays` solid24 icon

## [0.13.0] - 2025-05-24

### Added

- Add new icons (`dots-3x3`, `dots-2x2`, `radial-rays`, `circle-dashed`)

### Changed

- Made `dots-3x2` and `dots-2x3` icons more consistent with other dot icons

## [0.12.0] - 2025-01-26

### Added

- Add new icons (`dice`, `arrows-crossing`, `gamepad`, `robot`)

## [0.11.0] - 2025-01-13

### Added

- Add new icons (`circle`, `triangle`, `square`, `badge`)

## [0.10.0] - 2025-01-11

### Added

- Add new icons (`bars-3-bottom-center`, `lettered-list`, `checklist-boxes`, `pilcrow`, `photo-plus`)

## [0.9.1] - 2025-01-05

### Changed

- Add new icons to npm packages

## [0.9.0] - 2025-01-05

### Added

- Add new icons (`password`, `password-pencil`, `check-double`, `computer-laptop`)

### Changed

- Specify the license and attribution for Heroicons and Sidekickicons separately

## [0.8.0] - 2024-12-28

### Added

- Add new icons (`checklist`, `indent`, `outdent`, `blockquote`, `quotation-mark`)

## [0.7.0] - 2024-12-03

### Added

- Add new icons (`lock-semi-open`, `dots-2x3`, `dots-3x2`, `face-smile-plus`)

### Changed

- Add support for React 19

## [0.6.0] - 2024-11-30

### Added

- Add new icons (`h4`, `h5`, `h6`, `heading`)

### Changed

- Add `stroke-linecap="round"` and `stroke-linejoin="round"` to `pin-slash` icon

## [0.5.0] - 2024-11-10

### Added

- Add new icons (`pin`, `pin-slash`)

## [0.4.0] - 2024-11-08

### Added

- Add new icons (`chevron-left-right`, `chevron-right-left`, `view-split`, `cookie`)

### Changed

- Remove `xml:space="preserve"` from SVG-s
- Remove duplicate `stroke-linecap="round"` and `stroke-linejoin="round"` from SVG-s
- Link to the app to browse the icons in the README

## [0.3.0] - 2024-10-30

### Added

- Add new icons (`chevron-down-up`, `floppy-disk`, `sidebar-left`, `sidebar-right`, `shield`, `arc-third`)

## [0.2.0] - 2024-10-28

### Added

- Add new icons (`headphones`, `headphones-slash`, `microphone-slash`)
- Add usage guides for React and Vue

## [0.1.0] - 2024-10-27

Forked from [Heroicons](https://github.com/tailwindlabs/heroicons) v2.1.5.

### Changed

- Rename Heroicons to Sidekickicons

### Removed

- All Heroicons

### Added

- Add first icons (`arrow-path-clock`, `compass`, `crown`, `mask`)

[unreleased]: https://github.com/ndri/sidekickicons/compare/v0.24.0...HEAD
[0.24.0]: https://github.com/ndri/sidekickicons/compare/v0.23.0...v0.24.0
[0.23.0]: https://github.com/ndri/sidekickicons/compare/v0.22.0...v0.23.0
[0.22.0]: https://github.com/ndri/sidekickicons/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/ndri/sidekickicons/compare/v0.20.0...v0.21.0
[0.20.0]: https://github.com/ndri/sidekickicons/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/ndri/sidekickicons/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/ndri/sidekickicons/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/ndri/sidekickicons/compare/v0.16.0...v0.17.0
[0.16.0]: https://github.com/ndri/sidekickicons/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/ndri/sidekickicons/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/ndri/sidekickicons/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/ndri/sidekickicons/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/ndri/sidekickicons/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/ndri/sidekickicons/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/ndri/sidekickicons/compare/v0.9.1...v0.10.0
[0.9.1]: https://github.com/ndri/sidekickicons/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/ndri/sidekickicons/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/ndri/sidekickicons/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/ndri/sidekickicons/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/ndri/sidekickicons/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/ndri/sidekickicons/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/ndri/sidekickicons/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/ndri/sidekickicons/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/ndri/sidekickicons/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ndri/sidekickicons/releases/tag/v0.1.0
