// LocalStorage utility functions for managing wedding planner data

const STORAGE_KEYS = {
    TASKS: 'wedding_planner_tasks',
    VENDORS: 'wedding_planner_vendors',
    EVENTS: 'wedding_planner_events',
    GUESTS: 'wedding_planner_guests',
    BUDGET: 'wedding_planner_budget',
}

// Generic get function
export const getFromStorage = (key) => {
    try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : null
    } catch (error) {
        console.error(`Error reading from localStorage (${key}):`, error)
        return null
    }
}

// Generic set function
export const setToStorage = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value))
        return true
    } catch (error) {
        console.error(`Error writing to localStorage (${key}):`, error)
        return false
    }
}

// Initialize default data
export const initializeStorage = () => {
    const defaultEvents = [
        {
            id: crypto.randomUUID(),
            name: 'Engagement',
            type: 'engagement',
            date: '',
            time: '',
            venue: '',
            description: '',
            linkedTaskIds: [],
        },
        {
            id: crypto.randomUUID(),
            name: 'Haldi',
            type: 'haldi',
            date: '',
            time: '',
            venue: '',
            description: '',
            linkedTaskIds: [],
        },
        {
            id: crypto.randomUUID(),
            name: 'Mehendi',
            type: 'mehendi',
            date: '',
            time: '',
            venue: '',
            description: '',
            linkedTaskIds: [],
        },
        {
            id: crypto.randomUUID(),
            name: 'Wedding',
            type: 'wedding',
            date: '',
            time: '',
            venue: '',
            description: '',
            linkedTaskIds: [],
        },
        {
            id: crypto.randomUUID(),
            name: 'Reception',
            type: 'reception',
            date: '',
            time: '',
            venue: '',
            description: '',
            linkedTaskIds: [],
        },
    ]

    const defaultBudget = {
        totalBudget: 0,
        expenses: [],
    }

    if (!getFromStorage(STORAGE_KEYS.TASKS)) {
        setToStorage(STORAGE_KEYS.TASKS, [])
    }
    if (!getFromStorage(STORAGE_KEYS.VENDORS)) {
        setToStorage(STORAGE_KEYS.VENDORS, [])
    }
    if (!getFromStorage(STORAGE_KEYS.EVENTS)) {
        setToStorage(STORAGE_KEYS.EVENTS, defaultEvents)
    }
    if (!getFromStorage(STORAGE_KEYS.GUESTS)) {
        setToStorage(STORAGE_KEYS.GUESTS, [])
    }
    if (!getFromStorage(STORAGE_KEYS.BUDGET)) {
        setToStorage(STORAGE_KEYS.BUDGET, defaultBudget)
    }
}

// Export all data as JSON
export const exportAllData = () => {
    const data = {
        tasks: getFromStorage(STORAGE_KEYS.TASKS) || [],
        vendors: getFromStorage(STORAGE_KEYS.VENDORS) || [],
        events: getFromStorage(STORAGE_KEYS.EVENTS) || [],
        guests: getFromStorage(STORAGE_KEYS.GUESTS) || [],
        budget: getFromStorage(STORAGE_KEYS.BUDGET) || { totalBudget: 0, expenses: [] },
        exportedAt: new Date().toISOString(),
    }
    return data
}

// Import data from JSON
export const importAllData = (data) => {
    try {
        if (data.tasks) setToStorage(STORAGE_KEYS.TASKS, data.tasks)
        if (data.vendors) setToStorage(STORAGE_KEYS.VENDORS, data.vendors)
        if (data.events) setToStorage(STORAGE_KEYS.EVENTS, data.events)
        if (data.guests) setToStorage(STORAGE_KEYS.GUESTS, data.guests)
        if (data.budget) setToStorage(STORAGE_KEYS.BUDGET, data.budget)
        return true
    } catch (error) {
        console.error('Error importing data:', error)
        return false
    }
}

// Download data as JSON file
export const downloadJSON = (data, filename = 'wedding-planner-backup.json') => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
}

export { STORAGE_KEYS }
