import { icon, polyline, scaled } from '../compiler/dsl.ts'

// The Model Context Protocol mark: three diagonal strokes with rounded hairpin turns, the long one
// ending in a small hook at the bottom. Traced from the official logo's centerlines, with the arms
// shortened slightly so the 24px drawing keeps about 2.36 units of padding top and bottom.
const mcp = [
  polyline([4.203, 10.179], [12.511, 1.87, 3], [16.754, 6.113, 3], [10.523, 12.344]),
  polyline([12.511, 6.113], [6.412, 12.212, 3], [10.656, 16.454, 3], [16.754, 10.355]),
  polyline([10.61, 12.256], [16.754, 6.113, 3], [21.04, 10.399, 3], [12.836, 18.604, 1], [15.119, 20.887]),
]

export default icon({
  24: mcp,
  20: scaled(mcp, 29 / 36, 1 / 3, 1 / 3),
  16: scaled(mcp, 25 / 36, -1 / 3, -1 / 3),
})
