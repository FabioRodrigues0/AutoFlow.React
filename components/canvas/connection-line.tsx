"use client"

interface ConnectionLineProps {
  start: { x: number; y: number }
  end: { x: number; y: number }
}

export function ConnectionLine({ start, end }: ConnectionLineProps) {
  // Calculate control points for smooth curve
  const controlPointOffset = Math.abs(end.x - start.x) * 0.5
  const controlPoint1 = { x: start.x + controlPointOffset, y: start.y }
  const controlPoint2 = { x: end.x - controlPointOffset, y: end.y }

  const pathData = `M ${start.x} ${start.y} C ${controlPoint1.x} ${controlPoint1.y}, ${controlPoint2.x} ${controlPoint2.y}, ${end.x} ${end.y}`

  return (
    <path
      d={pathData}
      stroke="#4CAF50"
      strokeWidth="2"
      fill="none"
      className="drop-shadow-sm"
      markerEnd="url(#arrowhead)"
    />
  )
}
