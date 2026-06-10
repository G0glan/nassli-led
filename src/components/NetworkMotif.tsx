interface NetworkMotifProps {
  className?: string;
}

/**
 * Nassli's signature connected-node "network" motif.
 * Rendered in the brand lime-green via currentColor (text-primary).
 */
export function NetworkMotif({ className }: NetworkMotifProps) {
  const nodes = [
    [20, 30],
    [70, 18],
    [120, 45],
    [55, 70],
    [105, 95],
    [160, 60],
    [150, 120],
    [40, 120],
    [95, 145],
    [185, 35],
  ] as const;

  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 2],
    [2, 5],
    [3, 4],
    [4, 5],
    [5, 6],
    [4, 6],
    [3, 7],
    [7, 8],
    [4, 8],
    [6, 8],
    [1, 5],
    [5, 9],
    [2, 9],
  ] as const;

  return (
    <svg
      viewBox="0 0 205 165"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="currentColor" />
      ))}
    </svg>
  );
}
