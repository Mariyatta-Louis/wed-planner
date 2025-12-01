import { useState } from 'react'
import { Plus, Edit2, Calendar as CalendarIcon, MapPin, Clock, FileText, CheckSquare } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'
import { format, isPast, isFuture } from 'date-fns'

const EVENT_TYPES = [
    { value: 'engagement', label: 'Engagement', color: 'bg-pink-500' },
    { value: 'haldi', label: 'Haldi', color: 'bg-yellow-500' },
    { value: 'mehendi', label: 'Mehendi', color: 'bg-green-500' },
    { value: 'wedding', label: 'Wedding', color: 'bg-wedding-rose-500' },
    { value: 'reception', label: 'Reception', color: 'bg-purple-500' },
    { value: 'custom', label: 'Custom Event', color: 'bg-blue-500' },
]

export default function Events() {
    const [events, setEvents] = useLocalStorage(STORAGE_KEYS.EVENTS, [])
    const [tasks] = useLocalStorage(STORAGE_KEYS.TASKS, [])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingEvent, setEditingEvent] = useState(null)

    const [formData, setFormData] = useState({
        name: '',
        type: 'custom',
        date: '',
        time: '',
        venue: '',
        description: '',
    })

    const handleOpenModal = (event = null) => {
        if (event) {
            setEditingEvent(event)
            setFormData({
                name: event.name,
                type: event.type,
                date: event.date,
                time: event.time,
                venue: event.venue,
                description: event.description,
            })
        } else {
            setEditingEvent(null)
            setFormData({
                name: '',
                type: 'custom',
                date: '',
                time: '',
                venue: '',
                description: '',
            })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingEvent(null)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingEvent) {
            setEvents(events.map(ev =>
                ev.id === editingEvent.id
                    ? { ...ev, ...formData }
                    : ev
            ))
        } else {
            const newEvent = {
                ...formData,
                id: crypto.randomUUID(),
                linkedTaskIds: [],
            }
            setEvents([...events, newEvent])
        }
        handleCloseModal()
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const getEventColor = (type) => {
        const eventType = EVENT_TYPES.find(t => t.value === type)
        return eventType ? eventType.color : 'bg-gray-500'
    }

    const getLinkedTasks = (eventId) => {
        return tasks.filter(task => task.eventId === eventId)
    }

    const upcomingEvents = events
        .filter(e => e.date && isFuture(new Date(e.date)))
        .sort((a, b) => new Date(a.date) - new Date(b.date))

    const pastEvents = events
        .filter(e => e.date && isPast(new Date(e.date)))
        .sort((a, b) => new Date(b.date) - new Date(a.date))

    const unscheduledEvents = events.filter(e => !e.date)

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Events</h1>
                    <p className="text-gray-600 mt-1">Manage your wedding events and ceremonies</p>
                </div>
                <Button icon={Plus} onClick={() => handleOpenModal()}>
                    Add Event
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Total Events</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{events.length}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Upcoming</p>
                    <p className="text-3xl font-bold text-wedding-rose-600 mt-1">{upcomingEvents.length}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Unscheduled</p>
                    <p className="text-3xl font-bold text-gray-600 mt-1">{unscheduledEvents.length}</p>
                </Card>
            </div>

            {/* Upcoming Events */}
            {upcomingEvents.length > 0 && (
                <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {upcomingEvents.map(event => {
                            const linkedTasks = getLinkedTasks(event.id)
                            const completedTasks = linkedTasks.filter(t => t.status === 'completed').length
                            return (
                                <Card key={event.id} className="border-l-4" style={{ borderLeftColor: getEventColor(event.type).replace('bg-', '#') }}>
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900">{event.name}</h3>
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white mt-2 ${getEventColor(event.type)}`}>
                                                {EVENT_TYPES.find(t => t.value === event.type)?.label || event.type}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        {event.date && (
                                            <div className="flex items-center text-sm text-gray-600">
                                                <CalendarIcon className="w-4 h-4 mr-2 text-gray-400" />
                                                {format(new Date(event.date), 'EEEE, MMMM dd, yyyy')}
                                            </div>
                                        )}
                                        {event.time && (
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Clock className="w-4 h-4 mr-2 text-gray-400" />
                                                {event.time}
                                            </div>
                                        )}
                                        {event.venue && (
                                            <div className="flex items-center text-sm text-gray-600">
                                                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                                {event.venue}
                                            </div>
                                        )}
                                        {event.description && (
                                            <div className="flex items-start text-sm text-gray-600">
                                                <FileText className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                                                <span className="flex-1">{event.description}</span>
                                            </div>
                                        )}
                                        {linkedTasks.length > 0 && (
                                            <div className="flex items-center text-sm text-gray-600">
                                                <CheckSquare className="w-4 h-4 mr-2 text-gray-400" />
                                                {completedTasks}/{linkedTasks.length} tasks completed
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            icon={Edit2}
                                            onClick={() => handleOpenModal(event)}
                                        >
                                            Edit
                                        </Button>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            )}

            {/* Unscheduled Events */}
            {unscheduledEvents.length > 0 && (
                <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Unscheduled Events</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {unscheduledEvents.map(event => (
                            <Card key={event.id} className="border-l-4 border-gray-400">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">{event.name}</h3>
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white mt-2 ${getEventColor(event.type)}`}>
                                            {EVENT_TYPES.find(t => t.value === event.type)?.label || event.type}
                                        </span>
                                    </div>
                                </div>

                                {event.description && (
                                    <p className="text-sm text-gray-600 mb-4">{event.description}</p>
                                )}

                                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        icon={Edit2}
                                        onClick={() => handleOpenModal(event)}
                                    >
                                        Schedule Event
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Past Events */}
            {pastEvents.length > 0 && (
                <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Past Events</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {pastEvents.map(event => (
                            <Card key={event.id} className="border-l-4 border-gray-300 opacity-75">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">{event.name}</h3>
                                        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gray-500 text-white mt-2">
                                            Completed
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    {event.date && (
                                        <div className="flex items-center text-sm text-gray-600">
                                            <CalendarIcon className="w-4 h-4 mr-2 text-gray-400" />
                                            {format(new Date(event.date), 'MMMM dd, yyyy')}
                                        </div>
                                    )}
                                    {event.venue && (
                                        <div className="flex items-center text-sm text-gray-600">
                                            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                            {event.venue}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty State */}
            {events.length === 0 && (
                <Card>
                    <div className="text-center py-12">
                        <CalendarIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No events yet</h3>
                        <p className="text-gray-600 mb-4">Start planning by adding your wedding events</p>
                        <Button icon={Plus} onClick={() => handleOpenModal()}>
                            Add Event
                        </Button>
                    </div>
                </Card>
            )}

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingEvent ? 'Edit Event' : 'Add New Event'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Event Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="input"
                                required
                            />
                        </div>

                        <div>
                            <label className="label">Event Type *</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                {EVENT_TYPES.map(type => (
                                    <option key={type.value} value={type.value}>{type.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Time</label>
                            <input
                                type="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label">Venue</label>
                        <input
                            type="text"
                            name="venue"
                            value={formData.venue}
                            onChange={handleChange}
                            className="input"
                            placeholder="Event venue or location"
                        />
                    </div>

                    <div>
                        <label className="label">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="input"
                            rows="3"
                            placeholder="Event details and notes..."
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            {editingEvent ? 'Update Event' : 'Add Event'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
