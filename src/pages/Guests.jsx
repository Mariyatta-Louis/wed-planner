import { useState, useMemo } from 'react'
import { Plus, Edit2, Trash2, Phone, Mail, Users as UsersIcon, Download } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'
import SearchFilter from '../components/SearchFilter'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'

const GUEST_CATEGORIES = ['Family', 'Friend', 'Office', 'Other']

export default function Guests() {
    const [guests, setGuests] = useLocalStorage(STORAGE_KEYS.GUESTS, [])
    const [events] = useLocalStorage(STORAGE_KEYS.EVENTS, [])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingGuest, setEditingGuest] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [categoryFilter, setCategoryFilter] = useState('all')
    const [rsvpFilter, setRsvpFilter] = useState('all')

    const [formData, setFormData] = useState({
        name: '',
        category: 'Family',
        contact: { phone: '', email: '' },
        invitationStatus: 'not-sent',
        rsvpStatus: 'pending',
        eventIds: [],
        plusOne: false,
        notes: '',
    })

    // Filter guests
    const filteredGuests = useMemo(() => {
        return guests.filter(guest => {
            const matchesSearch = guest.name.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory = categoryFilter === 'all' || guest.category === categoryFilter
            const matchesRsvp = rsvpFilter === 'all' || guest.rsvpStatus === rsvpFilter
            return matchesSearch && matchesCategory && matchesRsvp
        })
    }, [guests, searchTerm, categoryFilter, rsvpFilter])

    const handleOpenModal = (guest = null) => {
        if (guest) {
            setEditingGuest(guest)
            setFormData(guest)
        } else {
            setEditingGuest(null)
            setFormData({
                name: '',
                category: 'Family',
                contact: { phone: '', email: '' },
                invitationStatus: 'not-sent',
                rsvpStatus: 'pending',
                eventIds: [],
                plusOne: false,
                notes: '',
            })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingGuest(null)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingGuest) {
            setGuests(guests.map(g => g.id === editingGuest.id ? { ...formData, id: g.id } : g))
        } else {
            const newGuest = {
                ...formData,
                id: crypto.randomUUID(),
            }
            setGuests([...guests, newGuest])
        }
        handleCloseModal()
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this guest?')) {
            setGuests(guests.filter(g => g.id !== id))
        }
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        if (name.startsWith('contact.')) {
            const contactField = name.split('.')[1]
            setFormData(prev => ({
                ...prev,
                contact: { ...prev.contact, [contactField]: value }
            }))
        } else if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, [name]: checked }))
        } else {
            setFormData(prev => ({ ...prev, [name]: value }))
        }
    }

    const handleEventSelection = (eventId) => {
        setFormData(prev => ({
            ...prev,
            eventIds: prev.eventIds.includes(eventId)
                ? prev.eventIds.filter(id => id !== eventId)
                : [...prev.eventIds, eventId]
        }))
    }

    const getEventNames = (eventIds) => {
        return eventIds
            .map(id => events.find(e => e.id === id)?.name)
            .filter(Boolean)
            .join(', ')
    }

    const exportGuestList = () => {
        const csv = [
            ['Name', 'Category', 'Phone', 'Email', 'RSVP Status', 'Plus One', 'Events'],
            ...filteredGuests.map(g => [
                g.name,
                g.category,
                g.contact.phone || '',
                g.contact.email || '',
                g.rsvpStatus,
                g.plusOne ? 'Yes' : 'No',
                getEventNames(g.eventIds)
            ])
        ].map(row => row.join(',')).join('\n')

        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'guest-list.csv'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }

    const rsvpFilters = [
        { label: 'All', value: 'all', active: rsvpFilter === 'all' },
        { label: 'Pending', value: 'pending', active: rsvpFilter === 'pending' },
        { label: 'Accepted', value: 'accepted', active: rsvpFilter === 'accepted' },
        { label: 'Declined', value: 'declined', active: rsvpFilter === 'declined' },
    ]

    const stats = {
        total: guests.length,
        totalWithPlusOne: guests.reduce((sum, g) => sum + (g.plusOne ? 2 : 1), 0),
        accepted: guests.filter(g => g.rsvpStatus === 'accepted').length,
        declined: guests.filter(g => g.rsvpStatus === 'declined').length,
        pending: guests.filter(g => g.rsvpStatus === 'pending').length,
    }

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Guests</h1>
                    <p className="text-gray-600 mt-1">Manage your guest list and invitations</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={Download} onClick={exportGuestList}>
                        Export
                    </Button>
                    <Button icon={Plus} onClick={() => handleOpenModal()}>
                        Add Guest
                    </Button>
                </div>
            </div>

            {/* Search and Filters */}
            <Card>
                <SearchFilter
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    placeholder="Search guests..."
                    filters={rsvpFilters}
                    onFilterChange={setRsvpFilter}
                />
                <div className="mt-3">
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="input max-w-xs"
                    >
                        <option value="all">All Categories</option>
                        {GUEST_CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Total Guests</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
                    <p className="text-xs text-gray-500 mt-1">+{stats.totalWithPlusOne - stats.total} plus ones</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Accepted</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">{stats.accepted}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-3xl font-bold text-gray-600 mt-1">{stats.pending}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Declined</p>
                    <p className="text-3xl font-bold text-red-600 mt-1">{stats.declined}</p>
                </Card>
            </div>

            {/* Guests List */}
            {filteredGuests.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredGuests.map(guest => (
                        <Card key={guest.id}>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{guest.name}</h3>
                                    <div className="flex flex-wrap items-center gap-2 mt-2">
                                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-wedding-purple-100 text-wedding-purple-800">
                                            {guest.category}
                                        </span>
                                        {guest.plusOne && (
                                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                +1
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <StatusBadge status={guest.rsvpStatus} type="rsvp" />
                            </div>

                            <div className="space-y-2 mb-3">
                                {guest.contact.phone && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                        {guest.contact.phone}
                                    </div>
                                )}
                                {guest.contact.email && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                        {guest.contact.email}
                                    </div>
                                )}
                                {guest.eventIds.length > 0 && (
                                    <div className="flex items-start text-sm text-gray-600">
                                        <UsersIcon className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                                        <span className="flex-1">Invited to: {getEventNames(guest.eventIds)}</span>
                                    </div>
                                )}
                                <div className="text-sm text-gray-600">
                                    Invitation: <StatusBadge status={guest.invitationStatus} type="invitation" />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={Edit2}
                                    onClick={() => handleOpenModal(guest)}
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="danger"
                                    size="sm"
                                    icon={Trash2}
                                    onClick={() => handleDelete(guest.id)}
                                >
                                    Delete
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card>
                    <div className="text-center py-12">
                        <UsersIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No guests found</h3>
                        <p className="text-gray-600 mb-4">
                            {searchTerm || categoryFilter !== 'all' || rsvpFilter !== 'all'
                                ? 'Try adjusting your filters'
                                : 'Start building your guest list'}
                        </p>
                        {!searchTerm && categoryFilter === 'all' && rsvpFilter === 'all' && (
                            <Button icon={Plus} onClick={() => handleOpenModal()}>
                                Add Guest
                            </Button>
                        )}
                    </div>
                </Card>
            )}

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingGuest ? 'Edit Guest' : 'Add New Guest'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Guest Name *</label>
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
                            <label className="label">Category *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                {GUEST_CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Phone</label>
                            <input
                                type="tel"
                                name="contact.phone"
                                value={formData.contact.phone}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Email</label>
                            <input
                                type="email"
                                name="contact.email"
                                value={formData.contact.email}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Invitation Status *</label>
                            <select
                                name="invitationStatus"
                                value={formData.invitationStatus}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                <option value="not-sent">Not Sent</option>
                                <option value="sent">Sent</option>
                                <option value="delivered">Delivered</option>
                            </select>
                        </div>

                        <div>
                            <label className="label">RSVP Status *</label>
                            <select
                                name="rsvpStatus"
                                value={formData.rsvpStatus}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                <option value="pending">Pending</option>
                                <option value="accepted">Accepted</option>
                                <option value="declined">Declined</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="label">Invite to Events</label>
                        <div className="space-y-2 mt-2">
                            {events.map(event => (
                                <label key={event.id} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={formData.eventIds.includes(event.id)}
                                        onChange={() => handleEventSelection(event.id)}
                                        className="mr-2 rounded text-wedding-rose-500 focus:ring-wedding-rose-500"
                                    />
                                    <span className="text-sm text-gray-700">{event.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                name="plusOne"
                                checked={formData.plusOne}
                                onChange={handleChange}
                                className="mr-2 rounded text-wedding-rose-500 focus:ring-wedding-rose-500"
                            />
                            <span className="text-sm font-medium text-gray-700">Plus One</span>
                        </label>
                    </div>

                    <div>
                        <label className="label">Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="input"
                            rows="2"
                            placeholder="Any special notes..."
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            {editingGuest ? 'Update Guest' : 'Add Guest'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
