import { useState, useEffect } from 'react'

const AVAILABILITY_KEY = 'pats-coffee-menu-availability'

interface MenuAvailability {
  breadAvailable: boolean
}

const getStoredAvailability = (): MenuAvailability => {
  const stored = localStorage.getItem(AVAILABILITY_KEY)
  return stored ? JSON.parse(stored) : { breadAvailable: true }
}

const saveAvailability = (availability: MenuAvailability) => {
  localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(availability))
  window.dispatchEvent(new CustomEvent('availabilityUpdated'))
}

export function useMenuAvailability() {
  const [availability, setAvailability] = useState<MenuAvailability>(getStoredAvailability)

  const toggleBreadAvailability = () => {
    const newAvailability = { ...availability, breadAvailable: !availability.breadAvailable }
    setAvailability(newAvailability)
    saveAvailability(newAvailability)
  }

  useEffect(() => {
    const handleUpdate = () => {
      setAvailability(getStoredAvailability())
    }

    window.addEventListener('availabilityUpdated', handleUpdate)
    window.addEventListener('storage', handleUpdate)

    return () => {
      window.removeEventListener('availabilityUpdated', handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  return {
    breadAvailable: availability.breadAvailable,
    toggleBreadAvailability
  }
}
