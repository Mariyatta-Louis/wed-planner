import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
    LayoutDashboard,
    CheckSquare,
    Users,
    Calendar,
    UserCheck,
    Wallet,
    Menu,
    X,
    Heart
} from 'lucide-react'
import { initializeStorage } from '../utils/storage'

const navigation = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Vendors', path: '/vendors', icon: Users },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Guests', path: '/guests', icon: UserCheck },
    { name: 'Budget', path: '/budget', icon: Wallet },
]

export default function Layout({ children }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        initializeStorage()
    }, [])

    useEffect(() => {
        setMobileMenuOpen(false)
    }, [location])

    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white shadow-xl">
                <div className="flex items-center justify-center h-20 border-b border-gray-200">
                    <Heart className="w-8 h-8 text-wedding-rose-500 mr-2" />
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-wedding-rose-500 to-wedding-purple-500 bg-clip-text text-transparent">
                        Wedding Planner
                    </h1>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-2">
                    {navigation.map((item) => {
                        const Icon = item.icon
                        const isActive = location.pathname === item.path
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                        ? 'bg-gradient-to-r from-wedding-rose-500 to-wedding-purple-500 text-white shadow-lg'
                                        : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                <Icon className="w-5 h-5 mr-3" />
                                <span className="font-medium">{item.name}</span>
                            </Link>
                        )
                    })}
                </nav>
                <div className="p-4 border-t border-gray-200">
                    <div className="text-xs text-gray-500 text-center">
                        Made with <Heart className="w-3 h-3 inline text-wedding-rose-500" /> for your special day
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden bg-white shadow-md">
                <div className="flex items-center justify-between h-16 px-4">
                    <div className="flex items-center">
                        <Heart className="w-6 h-6 text-wedding-rose-500 mr-2" />
                        <h1 className="text-xl font-bold bg-gradient-to-r from-wedding-rose-500 to-wedding-purple-500 bg-clip-text text-transparent">
                            Wedding Planner
                        </h1>
                    </div>
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-2 rounded-lg hover:bg-gray-100"
                    >
                        {mobileMenuOpen ? (
                            <X className="w-6 h-6 text-gray-700" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-700" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <nav className="px-4 py-4 space-y-2 border-t border-gray-200 animate-slide-down">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            const isActive = location.pathname === item.path
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                            ? 'bg-gradient-to-r from-wedding-rose-500 to-wedding-purple-500 text-white shadow-lg'
                                            : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <Icon className="w-5 h-5 mr-3" />
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            )
                        })}
                    </nav>
                )}
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
