import { useState, useEffect } from 'react'
import { getFromStorage, setToStorage } from '../utils/storage'

// Custom hook for managing localStorage with React state
export const useLocalStorage = (key, initialValue) => {
    // State to store our value
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = getFromStorage(key)
            return item !== null ? item : initialValue
        } catch (error) {
            console.error(error)
            return initialValue
        }
    })

    // Return a wrapped version of useState's setter function that
    // persists the new value to localStorage
    const setValue = (value) => {
        try {
            // Allow value to be a function so we have same API as useState
            const valueToStore = value instanceof Function ? value(storedValue) : value
            setStoredValue(valueToStore)
            setToStorage(key, valueToStore)
        } catch (error) {
            console.error(error)
        }
    }

    return [storedValue, setValue]
}

export default useLocalStorage
