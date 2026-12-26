// Shapes for the Overwatch-style ult meter, drawn around (0, 0) in a 520-unit box

const point = (radius, angle) =>
  `${(radius * Math.sin(angle)).toFixed(2)} ${(-radius * Math.cos(angle)).toFixed(2)}`

// SVG path for a ring of `count` blocks, covering the part of the circle between two fractions
export const ringPath = (count, inner, outer, gap, from, to) => {
  const step = (2 * Math.PI) / count
  const innerGap = gap / 2 / inner
  const outerGap = gap / 2 / outer
  let path = ''

  for (let i = Math.floor(from * count + 1e-6); i < to * count - 1e-6; i++) {
    const start = Math.max(i, from * count) * step
    const end = Math.min(i + 1, to * count) * step
    if (end - start <= 2 * innerGap) continue
    path +=
      `M${point(outer, start + outerGap)}A${outer} ${outer} 0 0 1 ${point(outer, end - outerGap)}` +
      `L${point(inner, end - innerGap)}A${inner} ${inner} 0 0 0 ${point(inner, start + innerGap)}Z`
  }
  return path
}

export const INNER_RING = ringPath(18, 146, 164, 3, 0, 1)
export const FILL_INNER_RADIUS = 184
export const filledPath = (amount) => ringPath(36, FILL_INNER_RADIUS, 254, 4, 0, amount)
export const emptyPath = (amount) => ringPath(36, 202, 252, 4, amount, 1)

const DIGITS = [
  'M10 0H24Q34 0 34 10V66Q34 76 24 76H10Q0 76 0 66V10Q0 0 10 0Z',
  'M5 9L20 -1V82.5',
  'M0 20V10Q0 0 10 0H24Q34 0 34 10V20Q34 28 30 35L0 70V76H40',
  'M0 18V10Q0 0 10 0H24Q34 0 34 10V28Q34 37 25 37H12M25 37Q34 37 34 46V66Q34 76 24 76H10Q0 76 0 66V56',
  'M20 -6.5L0 54V60H41M28 34V82.5',
  'M38 0H0V34H24Q34 34 34 44V66Q34 76 24 76H10Q0 76 0 66V56',
  'M34 18V10Q34 0 24 0H10Q0 0 0 10V66Q0 76 10 76H24Q34 76 34 66V44Q34 34 24 34H0',
  'M-6 0H34V6L12 82.5',
  'M10 0H24Q34 0 34 10V27Q34 37 24 37H10Q0 37 0 27V10Q0 0 10 0ZM10 37H24Q34 37 34 47V66Q34 76 24 76H10Q0 76 0 66V47Q0 37 10 37',
  'M0 58V66Q0 76 10 76H24Q34 76 34 66V10Q34 0 24 0H10Q0 0 0 10V32Q0 42 10 42H34',
]
const PERCENT =
  'M8 0H12Q20 0 20 8V22Q20 30 12 30H8Q0 30 0 22V8Q0 0 8 0ZM56 46H60Q68 46 68 54V68Q68 76 60 76H56Q48 76 48 68V54Q48 46 56 46ZM52 -6L16 82'
const DIGIT_WIDTH = 54

// SVG markup for a slanted number with a small percent sign, sized to fit inside the inner ring
export const percentMarkup = (value) => {
  const digits = [...String(value)]
  const width = digits.length * DIGIT_WIDTH + 34
  const scale = Math.min(1.62, 250 / width)
  const paths = digits.map((digit, i) => `<path transform="translate(${i * DIGIT_WIDTH} 0)" d="${DIGITS[digit]}"/>`)
  const percentX = digits.length * DIGIT_WIDTH - 4

  return (
    `<g transform="scale(${scale.toFixed(3)}) skewX(-12) translate(${6 - width / 2} -38)">${paths.join('')}` +
    `<path transform="translate(${percentX} 41) scale(.5)" d="${PERCENT}"/></g>`
  )
}
