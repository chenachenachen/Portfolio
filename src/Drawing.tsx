
// The approved drawing is a 1774 × 886 composition. Keep its intersections
// in a single coordinate system, and place the text from the same endpoints.
function arcHeight(u: number, crest: number, radius: number) {
  return crest + radius - Math.sqrt(radius ** 2 - (u - 967.1) ** 2)
}

export type Size = { width: number; height: number; signature: number }

export function compose({ width, height, signature }: Size, open: number, extension: number) {
  const mix = (start: number, finish: number) => start + (finish - start) * open
  const compact = width < 680
  const scale = width / 1774
  const x = (n: number) => n * scale

  const rise = height - x(886)
  const homeHeight = Math.min(height, width * 1.14, x(886) + 0.38 * rise)
  const frameHeight = mix(homeHeight, Math.max(homeHeight, 0.94 * height))
  const y = (n: number) => (height - frameHeight) / 2 + frameHeight * (n / 886)
  const rail = mix(313.25, compact ? 139 : 213)
  // Shared horizontal position for signature-line and right-horizon
  const horizon = mix(336.95, compact ? 156 : 145)
  const signatureX = mix(343, compact ? 211 : 243)
  const slope = (44.5 - 545.1) / (1636.4 - 436.55)
  const diagonal = (u: number) => 545.1 + (u - 436.55) * slope
  const nameLimit = diagonal(343 + signature / scale) - 886 * 21 / homeHeight
  const nameY = mix(Math.max(80, Math.min(220, nameLimit)), compact ? 101 : 89)

  const projectY = mix(705.2, 799)
  const projectX = mix(843.8, 449)
  const aboutX = mix(1482, compact ? 1474 : 1482)
  // Check the curve at the outer edge of the word, not just at its center.
  const aboutGap = Math.max(18, x(22))

  const aboutY = mix(
    705.2 - aboutGap * 886 / frameHeight,
    compact ? 250 : 261
  )
  const aboutElbow = mix(203.5, compact ? 106 : 104)
  const start = mix(83.3, 0)
  const end = mix(1719.4, 1774)

  // Keep the broad arc tangent to the horizontal at its crest while it rises.
  // Ellipse radii are measured in screen pixels, so the end points and crest
  // remain exact even in portrait orientation.
  const crown = mix(360.55, compact ? 193 : 193)
  const radius = mix(1150.0937613, 5950)
  const edgeY = (u: number) => arcHeight(u, crown, radius)
  const arc = [
    'M', x(start), y(edgeY(start)),
    'A', x(radius), radius * frameHeight / 886, 0, 0, 1, x(end), y(edgeY(end)),
  ].join(' ')

  return {
    x, y, scale, rail, slope, diagonal, horizon, start, end, arc,
    width, height, frameHeight,
    name: { left: x(signatureX), top: y(nameY) },
    // Start point, endpoint, and hover state of signature-line
    blue: {
      left: x(start * (1 - extension)),
      right: x(646 + (1774 - 646) * extension),
    },
    projects: {
      left: x(projectX) + Math.max(9, x(22.4)),
      top: y(projectY),
      points: [
        [x(start), y(mix(827.5, 799))],
        [x(rail), y(projectY)],
        [x(projectX), y(projectY)],
      ],
    },
    about: {
      left: x(aboutX),
      top: y(aboutY) + aboutGap,
      points: [
        [x(aboutX), y(aboutY)],
        [x(aboutX), y(aboutElbow)],
        [x(end), y(mix(129.35, compact ? 55 : 74))],
      ],
    },
  }
}

export type Composition = ReturnType<typeof compose>


// [CSS class, start X, start Y, end X, end Y]. Assign each new line a unique name.
const construction = [
  ['guide-small-vertical', 194, 386.5, 194, 814.7],
  ['guide-crossbar', 123.1, 565.5, 385, 565.5],
  ['guide-descending', 83.3, 333.4, 713.7, 699.6],
  ['guide-short-diagonal', 112.5, 368.7, 255.7, 451.1],
  ['guide-bottom-horizontal', 113.9, 741, 512.2, 741],
  ['guide-bottom-diagonal', 142.0, 710.9, 380.4, 842.5],
  ['guide-middle-horizontal', 137.8, 662.75, 351.2, 662.75],
  ['guide-ascending', 229.6, 844.3, 460.9, 613.1],
  ['guide-low-slope', 313.25, 771.1, 767.2, 653.1],
  ['guide-circle-spoke', 436.55, 609.4, 601.4, 635.5],
] as const

function Construction({ layout, open }: { layout: Composition; open: number }) {
  const { x, y, diagonal, slope, frameHeight, scale } = layout
  const cx = x(436.55)
  const cy = y(545.1)
  const radius = Math.max(11, x(40.35))
  const angle = Math.atan(slope * frameHeight / (886 * scale))
  const ax = cx - radius * Math.cos(angle)
  const ay = cy - radius * Math.sin(angle)
  const size = 1 - open ** 2

  return (
    <g
      opacity={1 - open}
      transform={`translate(${cx - x(234) * open} ${cy - frameHeight * 0.28 * open}) scale(${size}) translate(${-cx} ${-cy})`}
    >
      {construction.map(([name, x1, y1, x2, y2]) => (
        <line key={name} className={'construction-line ' + name} x1={x(x1)} y1={y(y1)} x2={x(x2)} y2={y(y2)} />
      ))}
      <circle className="small-circle" cx={x(194)} cy={y(448.7)} r={Math.max(3, x(11.55))} />
      <path d={`M${cx} ${cy} L${ax} ${ay} A${radius} ${radius} 0 0 1 ${cx} ${cy - radius} Z`}
        className="main-sector" />
      <circle className="main-circle" cx={cx} cy={cy} r={radius} />
      <line className="main-diagonal" x1={x(83.3)} y1={y(diagonal(83.3))} x2={x(1636.4)} y2={y(44.5)} />
      {/* One continuous diameter above the sector, with no mask or break. */}
      <line className="circle-diameter" x1={cx} y1={y(399.05)} x2={cx} y2={y(783.25)} />
    </g>
  )
}

export default function Drawing({ layout, open, catalog }: { layout: Composition; open: number; catalog: boolean }) {
  const { x, y, rail, horizon, end, arc, blue, projects, about } = layout
  const right = x(1351.1)
  const baseline = y(horizon)
  const span = Math.min(right - blue.right, layout.width * 0.39)
  const show = catalog && span >= 95 && baseline >= 30
  // Leave a small gap between the two horizontal lines.
  const finalStart = right - span * (544 / 600)
  const start = show ? right - (right - finalStart) * open : right
  return (
    <svg className="drawing" aria-hidden="true">
      <line className="left-rail" x1={x(rail)} y1={y(62.5)} x2={x(rail)} y2={y(830 + open * 26)} />
      {open < 1 && <Construction layout={layout} open={open} />}
      <line className="right-horizon" x1={start} y1={y(horizon)} x2={x(end)} y2={y(horizon)} />
      <path className="main-arc" d={arc} />
      <polyline className="leader projects-line" points={projects.points.join(' ')} />
      <polyline className="leader about-line" points={about.points.join(' ')} />
      <line className="signature-line" x1={blue.left} x2={blue.right}
        y1={y(horizon)} y2={y(horizon)} />
    </svg>
  )
}
