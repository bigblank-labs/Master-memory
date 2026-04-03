'use client'
import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [data, setData] = useState<T>(defaultValue)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(key)
    if (stored) {
      try { setData(JSON.parse(stored)) } catch { setData(defaultValue) }
    }
    setLoaded(true)
  }, [key, defaultValue])

  useEffect(() => {
    if (loaded) localStorage.setItem(key, JSON.stringify(data))
  }, [data, loaded, key])

  const update = useCallback((updater: T | ((prev: T) => T)) => {
    setData(updater)
  }, [])

  return { data, loaded, update }
}
