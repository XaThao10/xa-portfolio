// Replacement for the unmaintained `react-typical` package (React 15/16 only).
// Same props and same typing/deleting effect, plus proper cleanup on unmount.
import { useEffect, useRef } from 'react'
import styles from './index.module.css'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const getOverlap = (start, end) =>
  [...start, NaN].findIndex((char, i) => end[i] !== char)

const Typical = ({ steps, loop, className, wrapper: Wrapper = 'p' }) => {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    let cancelled = false

    const edit = async (text) => {
      const current = [...node.textContent]
      const target = [...text]
      const overlap = getOverlap(current, target)
      const frames = []
      for (let end = current.length - 1; end >= overlap; end--) {
        frames.push(current.slice(0, end).join(''))
      }
      for (let end = overlap + 1; end <= target.length; end++) {
        frames.push(target.slice(0, end).join(''))
      }
      for (const frame of frames) {
        if (cancelled) return
        node.textContent = frame
        await wait(60 + 60 * (Math.random() - 0.5))
      }
    }

    const runSteps = async () => {
      for (const step of steps) {
        if (cancelled) return
        if (typeof step === 'string') await edit(step)
        else if (typeof step === 'number') await wait(step)
      }
    }

    const run = async () => {
      if (loop === Infinity) {
        while (!cancelled) await runSteps()
      } else {
        const times = typeof loop === 'number' ? loop : 1
        for (let i = 0; i < times && !cancelled; i++) await runSteps()
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [steps, loop])

  return (
    <Wrapper
      ref={ref}
      className={[className, styles.typicalWrapper].filter(Boolean).join(' ')}
    />
  )
}

export default Typical
