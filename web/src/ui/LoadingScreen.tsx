import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { CRT_ON_EVENT } from './crt'

const TURN_ON_MS = 900

export default function LoadingScreen() {
  const { progress } = useProgress()
  const [done, setDone] = useState(false)
  const peak = useRef(0)

  useEffect(() => {
    peak.current = Math.max(peak.current, Math.min(Math.max(progress, 0), 100))
    document.getElementById('crt')?.style.setProperty('--p', String(peak.current))
    if (progress >= 100) setDone(true)
  }, [progress])

  useEffect(() => {
    if (!done) return
    const el = document.getElementById('crt')
    if (!el) return
    let removeTimer = 0
    const start = window.setTimeout(() => {
      el.classList.add('on')
      window.dispatchEvent(new Event(CRT_ON_EVENT))
      removeTimer = window.setTimeout(() => el.remove(), TURN_ON_MS)
    }, 150)
    return () => {
      clearTimeout(start)
      clearTimeout(removeTimer)
    }
  }, [done])

  return null
}
