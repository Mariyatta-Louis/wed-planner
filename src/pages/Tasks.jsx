import { useState, useMemo } from 'react'
import { Plus, Edit2, Trash2, Calendar as CalendarIcon, Tag } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'
import SearchFilter from '../components/SearchFilter'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'
import { format, isPast } from 'date-fns'

const TASK_CATEGORIES = [
    'Venue', 'Catering', 'Decoration', 'Photography', 'Invitations',
    'Attire', 'Music', 'Transportation', 'Accommodation', 'Other'
]

export default function Tasks() {
    const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.TASKS, [])
    const [events] = useLocalStorage(STORAGE_KEYS.EVENTS, [])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTask, setEditingTask] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [categoryFilter, setCategoryFilter] = useState('all')

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        category: 'Other',
        dueDate: '',
        eventId: '',
    })

    // Filter tasks
    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.description.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesStatus = statusFilter === 'all' || task.status === statusFilter
            const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter
            return matchesSearch && matchesStatus && matchesCategory
        })
    }, [tasks, searchTerm, statusFilter, categoryFilter])

    const handleOpenModal = (task = null) => {
        if (task) {
            setEditingTask(task)
            setFormData(task)
        } else {
            setEditingTask(null)
            setFormData({
                title: '',
                description: '',
                status: 'pending',
                category: 'Other',
                dueDate: '',
                eventId: '',
            })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingTask(null)
        setFormData({
            title: '',
            description: '',
            status: 'pending',
            category: 'Other',
            dueDate: '',
            eventId: '',
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingTask) {
            setTasks(tasks.map(t => t.id === editingTask.id ? { ...formData, id: t.id } : t))
        } else {
            const newTask = {
                ...formData,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
            }
            setTasks([...tasks, newTask])
        }
        handleCloseModal()
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this task?')) {
            setTasks(tasks.filter(t => t.id !== id))
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const getEventName = (eventId) => {
        const event = events.find(e => e.id === eventId)
        return event ? event.name : 'No event'
    }

    const statusFilters = [
        { label: 'All', value: 'all', active: statusFilter === 'all' },
        { label: 'Pending', value: 'pending', active: statusFilter === 'pending' },
        { label: 'In Progress', value: 'in-progress', active: statusFilter === 'in-progress' },
        { label: 'Completed', value: 'completed', active: statusFilter === 'completed' },
    ]

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
                    <p className="text-gray-600 mt-1">Manage your wedding planning tasks</p>
                </div>
                <Button icon={Plus} onClick={() => handleOpenModal()}>
                    Add Task
                </Button>
            </div>

            {/* Search and Filters */}
            <Card>
                <SearchFilter
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    placeholder="Search tasks..."
                    filters={statusFilters}
                    onFilterChange={setStatusFilter}
                />
                <div className="mt-3">
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="input max-w-xs"
                    >
                        <option value="all">All Categories</option>
                        {TASK_CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Total Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{tasks.length}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">In Progress</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1">
                        {tasks.filter(t => t.status === 'in-progress').length}
                    </p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Completed</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">
                        {tasks.filter(t => t.status === 'completed').length}
                    </p>
                </Card>
            </div>

            {/* Tasks List */}
            {filteredTasks.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                    {filteredTasks.map(task => {
                        const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'completed'
                        return (
                            <Card key={task.id} className={isOverdue ? 'border-l-4 border-red-500' : ''}>
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                                                {task.description && (
                                                    <p className="text-gray-600 mt-1">{task.description}</p>
                                                )}
                                                <div className="flex flex-wrap items-center gap-3 mt-3">
                                                    <StatusBadge status={task.status} type="task" />
                                                    <div className="flex items-center text-sm text-gray-600">
                                                        <Tag className="w-4 h-4 mr-1" />
                                                        {task.category}
                                                    </div>
                                                    {task.dueDate && (
                                                        <div className={`flex items-center text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                                                            <CalendarIcon className="w-4 h-4 mr-1" />
                                                            {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                                                            {isOverdue && ' (Overdue)'}
                                                        </div>
                                                    )}
                                                    {task.eventId && (
                                                        <span className="text-sm text-gray-600">
                                                            Event: {getEventName(task.eventId)}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            icon={Edit2}
                                            onClick={() => handleOpenModal(task)}
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            icon={Trash2}
                                            onClick={() => handleDelete(task.id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        )
                    })}
                </div>
            ) : (
                <Card>
                    <div className="text-center py-12">
                        <Tag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
                        <p className="text-gray-600 mb-4">
                            {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all'
                                ? 'Try adjusting your filters'
                                : 'Get started by adding your first task'}
                        </p>
                        {!searchTerm && statusFilter === 'all' && categoryFilter === 'all' && (
                            <Button icon={Plus} onClick={() => handleOpenModal()}>
                                Add Task
                            </Button>
                        )}
                    </div>
                </Card>
            )}

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingTask ? 'Edit Task' : 'Add New Task'}
                size="md"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="input"
                            required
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
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Status *</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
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
                                {TASK_CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                value={formData.dueDate}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Link to Event</label>
                            <select
                                name="eventId"
                                value={formData.eventId}
                                onChange={handleChange}
                                className="input"
                            >
                                <option value="">No event</option>
                                {events.map(event => (
                                    <option key={event.id} value={event.id}>{event.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            {editingTask ? 'Update Task' : 'Add Task'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
