export default function Stars({ value, count, size = 13 }: { value: number; count?: number; size?: number }) {
  const rounded = Math.round(value * 2) / 2
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
      <span className="inline-flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = rounded >= i ? 1 : rounded >= i - 0.5 ? 0.5 : 0
          return (
            <svg key={i} width={size} height={size} viewBox="0 0 20 20" className="text-line">
              <defs>
                <linearGradient id={`half-${i}-${size}`}>
                  <stop offset="50%" stopColor="#c58f3b" />
                  <stop offset="50%" stopColor="#e6ded2" />
                </linearGradient>
              </defs>
              <path
                d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z"
                fill={fill === 1 ? '#c58f3b' : fill === 0.5 ? `url(#half-${i}-${size})` : '#e6ded2'}
              />
            </svg>
          )
        })}
      </span>
      <span>{value.toFixed(1)}</span>
      {typeof count === 'number' && <span className="text-[11px] text-muted">({count})</span>}
    </span>
  )
}
