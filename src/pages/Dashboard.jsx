import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    CheckSquare,
    Users,
    Calendar,
    UserCheck,
    TrendingUp,
    AlertCircle,
    Plus,
    ArrowRight
} from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Countdown from '../components/Countdown'
import DataExport from '../components/DataExport'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'
import { format, isPast, isToday, isTomorrow, parseISO } from 'date-fns'

export default function Dashboard() {
    const [tasks] = useLocalStorage(STORAGE_KEYS.TASKS, [])
    const [vendors] = useLocalStorage(STORAGE_KEYS.VENDORS, [])
    const [events] = useLocalStorage(STORAGE_KEYS.EVENTS, [])
    const [guests] = useLocalStorage(STORAGE_KEYS.GUESTS, [])
    const [budget] = useLocalStorage(STORAGE_KEYS.BUDGET, { totalBudget: 0, expenses: [] })

    // Calculate statistics
    const stats = {
        totalTasks: tasks.length,
        completedTasks: tasks.filter(t => t.status === 'completed').length,
        pendingTasks: tasks.filter(t => t.status === 'pending').length,
        totalVendors: vendors.length,
        paidVendors: vendors.filter(v => v.paymentStatus === 'paid').length,
        totalGuests: guests.length,
        acceptedGuests: guests.filter(g => g.rsvpStatus === 'accepted').length,
        totalEvents: events.filter(e => e.date).length,
    }

    // Get upcoming events
    const upcomingEvents = events
        .filter(e => e.date && !isPast(new Date(e.date)))
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3)

    // Get main wedding event for countdown
    const weddingEvent = events.find(e => e.type === 'wedding' && e.date)

    // Get overdue tasks
    const overdueTasks = tasks.filter(
        t => t.dueDate && isPast(new Date(t.dueDate)) && t.status !== 'completed'
    )

    // Get recent activity
    const recentTasks = tasks
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)

    // Calculate budget stats
    const totalExpenses = budget.expenses.reduce((sum, exp) => sum + (exp.actualAmount || 0), 0)
    const budgetPercentage = budget.totalBudget > 0
        ? Math.round((totalExpenses / budget.totalBudget) * 100)
        : 0

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600 mt-1">Welcome to your wedding planning hub</p>
                </div>
                <DataExport />
            </div>

            {/* Countdown */}
            {weddingEvent && weddingEvent.date && (
                <Countdown targetDate={weddingEvent.date} eventName={weddingEvent.name} />
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-l-4 border-wedding-rose-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Tasks</p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalTasks}</p>
                            <p className="text-sm text-gray-500 mt-1">
                                {stats.completedTasks} completed
                            </p>
                        </div>
                        <CheckSquare className="w-12 h-12 text-wedding-rose-500 opacity-80" />
                    </div>
                    <Link to="/tasks" className="mt-4 text-sm text-wedding-rose-500 hover:text-wedding-rose-600 flex items-center">
                        View all <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </Card>

                <Card className="border-l-4 border-wedding-purple-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Vendors</p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalVendors}</p>
                            <p className="text-sm text-gray-500 mt-1">
                                {stats.paidVendors} paid
                            </p>
                        </div>
                        <Users className="w-12 h-12 text-wedding-purple-500 opacity-80" />
                    </div>
                    <Link to="/vendors" className="mt-4 text-sm text-wedding-purple-500 hover:text-wedding-purple-600 flex items-center">
                        View all <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </Card>

                <Card className="border-l-4 border-wedding-gold-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Events</p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalEvents}</p>
                            <p className="text-sm text-gray-500 mt-1">
                                {upcomingEvents.length} upcoming
                            </p>
                        </div>
                        <Calendar className="w-12 h-12 text-wedding-gold-500 opacity-80" />
                    </div>
                    <Link to="/events" className="mt-4 text-sm text-wedding-gold-500 hover:text-wedding-gold-600 flex items-center">
                        View all <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </Card>

                <Card className="border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Guests</p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalGuests}</p>
                            <p className="text-sm text-gray-500 mt-1">
                                {stats.acceptedGuests} accepted
                            </p>
                        </div>
                        <UserCheck className="w-12 h-12 text-blue-500 opacity-80" />
                    </div>
                    <Link to="/guests" className="mt-4 text-sm text-blue-500 hover:text-blue-600 flex items-center">
                        View all <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </Card>
            </div>

            {/* Budget Overview */}
            {budget.totalBudget > 0 && (
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-900">Budget Overview</h2>
                        <Link to="/budget">
                            <Button variant="ghost" size="sm">View Details</Button>
                        </Link>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Total Budget</span>
                            <span className="font-semibold">₹{budget.totalBudget.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Total Expenses</span>
                            <span className="font-semibold">₹{totalExpenses.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                                className={`h-3 rounded-full transition-all ${budgetPercentage > 100 ? 'bg-red-500' : 'bg-wedding-rose-500'
                                    }`}
                                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Used</span>
                            <span className={`font-semibold ${budgetPercentage > 100 ? 'text-red-500' : 'text-gray-900'}`}>
                                {budgetPercentage}%
                            </span>
                        </div>
                    </div>
                </Card>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upcoming Events */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
                        <Link to="/events">
                            <Button variant="ghost" size="sm">View All</Button>
                        </Link>
                    </div>
                    {upcomingEvents.length > 0 ? (
                        <div className="space-y-3">
                            {upcomingEvents.map(event => (
                                <div key={event.id} className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <Calendar className="w-5 h-5 text-wedding-rose-500 mt-0.5 mr-3 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900">{event.name}</p>
                                        <p className="text-sm text-gray-600">
                                            {event.date && format(new Date(event.date), 'MMM dd, yyyy')}
                                            {event.time && ` at ${event.time}`}
                                        </p>
                                        {event.venue && (
                                            <p className="text-sm text-gray-500">{event.venue}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p>No upcoming events scheduled</p>
                            <Link to="/events" className="mt-2 inline-block">
                                <Button variant="outline" size="sm" icon={Plus}>
                                    Add Event
                                </Button>
                            </Link>
                        </div>
                    )}
                </Card>

                {/* Alerts & Overdue Tasks */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-900">Alerts</h2>
                    </div>
                    {overdueTasks.length > 0 ? (
                        <div className="space-y-3">
                            {overdueTasks.slice(0, 5).map(task => (
                                <div key={task.id} className="flex items-start p-3 bg-red-50 rounded-lg">
                                    <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900">{task.title}</p>
                                        <p className="text-sm text-red-600">
                                            Overdue: {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {overdueTasks.length > 5 && (
                                <Link to="/tasks" className="text-sm text-wedding-rose-500 hover:text-wedding-rose-600 flex items-center justify-center">
                                    View all {overdueTasks.length} overdue tasks <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <CheckSquare className="w-12 h-12 mx-auto mb-2 opacity-50 text-green-500" />
                            <p className="text-green-600 font-medium">All tasks are on track!</p>
                            <p className="text-sm mt-1">No overdue tasks</p>
                        </div>
                    )}
                </Card>
            </div>

            {/* Recent Activity */}
            <Card>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Tasks</h2>
                    <Link to="/tasks">
                        <Button variant="ghost" size="sm">View All</Button>
                    </Link>
                </div>
                {recentTasks.length > 0 ? (
                    <div className="space-y-2">
                        {recentTasks.map(task => (
                            <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                <div className="flex items-center flex-1 min-w-0">
                                    <CheckSquare className={`w-5 h-5 mr-3 flex-shrink-0 ${task.status === 'completed' ? 'text-green-500' : 'text-gray-400'
                                        }`} />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 truncate">{task.title}</p>
                                        <p className="text-sm text-gray-500">{task.category}</p>
                                    </div>
                                </div>
                                <span className={`ml-3 px-3 py-1 rounded-full text-xs font-medium flex-shrink-0 ${task.status === 'completed' ? 'bg-green-100 text-green-800' :
                                        task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                            'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {task.status === 'in-progress' ? 'In Progress' :
                                        task.status === 'completed' ? 'Completed' : 'Pending'}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <CheckSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>No tasks yet</p>
                        <Link to="/tasks" className="mt-2 inline-block">
                            <Button variant="outline" size="sm" icon={Plus}>
                                Add Task
                            </Button>
                        </Link>
                    </div>
                )}
            </Card>
        </div>
    )
}
