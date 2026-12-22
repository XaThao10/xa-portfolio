import './index.scss';

// Floating sparks behind every page, the same effect as the resume header.
// Positions and timings come from a fixed formula so they're the same on
// every render (no layout shift, no random re-shuffling).
const COUNT = 36

const sparks = Array.from({ length: COUNT }, (_, i) => {
    const r = (n) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1
    return {
        left: `${(r(1) * 100).toFixed(2)}%`,
        size: `${(2.5 + r(2) * 3).toFixed(1)}px`,
        duration: `${(16 + r(3) * 16).toFixed(1)}s`,
        delay: `${(-r(4) * 32).toFixed(1)}s`,
        drift: `${Math.round((r(5) - 0.5) * 120)}px`,
        tone: i % 4 === 0 ? 'gold' : i % 3 === 0 ? 'mint' : 'teal',
    }
})

const Sparks = () => (
    <div className='site-sparks' aria-hidden='true'>
        {sparks.map((s, i) => (
            <span
                key={i}
                className={`site-sparks__dot is-${s.tone}`}
                style={{
                    '--x': s.left,
                    '--size': s.size,
                    '--dur': s.duration,
                    '--delay': s.delay,
                    '--drift': s.drift,
                }}
            />
        ))}
    </div>
)

export default Sparks
