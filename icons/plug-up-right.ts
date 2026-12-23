import { icon, line, path, scaled } from '../compiler/dsl.ts'

// The plug turned 45 degrees to point to the top right, and drawn larger to fill the same space as pin
const plug = [
  line(17, 3, 12.25, 7.75),
  line(21, 7, 16.25, 11.75),
  path('M10.25 5.75l8 8-2 2a5.656 5.656 0 0 1-8-8Z'),
  line(8.25, 15.75, 3, 21),
]

export default icon({
  24: plug,
  20: scaled(plug, 29 / 36, 1 / 3, 1 / 3),
  16: scaled(plug, 25 / 36, -1 / 3, -1 / 3),
})
