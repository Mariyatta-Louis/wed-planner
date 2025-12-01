import { useState, useMemo } from 'react'
import { Plus, Edit2, Trash2, DollarSign, TrendingUp, AlertCircle } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'
import { format } from 'date-fns'

const EXPENSE_CATEGORIES = [
    'Venue', 'Catering', 'Decoration', 'Photography', 'Videography',
    'Attire', 'Jewelry', 'Makeup', 'Mehendi', 'Music/DJ',
    'Invitations', 'Transportation', 'Accommodation', 'Gifts', 'Other'
]

export default function Budget() {
    const [budget, setBudget] = useLocalStorage(STORAGE_KEYS.BUDGET, { totalBudget: 0, expenses: [] })
    const [vendors] = useLocalStorage(STORAGE_KEYS.VENDORS, [])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false)
    const [editingExpense, setEditingExpense] = useState(null)
    const [totalBudgetInput, setTotalBudgetInput] = useState(budget.totalBudget.toString())

    const [formData, setFormData] = useState({
        category: 'Other',
        description: '',
        plannedAmount: '',
        actualAmount: '',
        vendorId: '',
        date: '',
    })

    const handleOpenModal = (expense = null) => {
        if (expense) {
            setEditingExpense(expense)
            setFormData(expense)
        } else {
            setEditingExpense(null)
            setFormData({
                category: 'Other',
                description: '',
                plannedAmount: '',
                actualAmount: '',
                vendorId: '',
                date: '',
            })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingExpense(null)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const expenseData = {
            ...formData,
            plannedAmount: parseFloat(formData.plannedAmount) || 0,
            actualAmount: parseFloat(formData.actualAmount) || 0,
        }

        if (editingExpense) {
            setBudget({
                ...budget,
                expenses: budget.expenses.map(exp =>
                    exp.id === editingExpense.id ? { ...expenseData, id: exp.id } : exp
                )
            })
        } else {
            const newExpense = {
                ...expenseData,
                id: crypto.randomUUID(),
            }
            setBudget({
                ...budget,
                expenses: [...budget.expenses, newExpense]
            })
        }
        handleCloseModal()
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            setBudget({
                ...budget,
                expenses: budget.expenses.filter(exp => exp.id !== id)
            })
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleBudgetUpdate = (e) => {
        e.preventDefault()
        setBudget({
            ...budget,
            totalBudget: parseFloat(totalBudgetInput) || 0
        })
        setIsBudgetModalOpen(false)
    }

    const getVendorName = (vendorId) => {
        const vendor = vendors.find(v => v.id === vendorId)
        return vendor ? vendor.name : ''
    }

    // Calculate statistics
    const stats = useMemo(() => {
        const totalPlanned = budget.expenses.reduce((sum, exp) => sum + (exp.plannedAmount || 0), 0)
        const totalActual = budget.expenses.reduce((sum, exp) => sum + (exp.actualAmount || 0), 0)
        const remaining = budget.totalBudget - totalActual
        const percentageUsed = budget.totalBudget > 0 ? (totalActual / budget.totalBudget) * 100 : 0

        // Category breakdown
        const categoryBreakdown = EXPENSE_CATEGORIES.map(category => {
            const categoryExpenses = budget.expenses.filter(exp => exp.category === category)
            const planned = categoryExpenses.reduce((sum, exp) => sum + (exp.plannedAmount || 0), 0)
            const actual = categoryExpenses.reduce((sum, exp) => sum + (exp.actualAmount || 0), 0)
            return { category, planned, actual, count: categoryExpenses.length }
        }).filter(item => item.count > 0)

        return {
            totalPlanned,
            totalActual,
            remaining,
            percentageUsed,
            categoryBreakdown,
            isOverBudget: totalActual > budget.totalBudget,
        }
    }, [budget])

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Budget</h1>
                    <p className="text-gray-600 mt-1">Track your wedding expenses and budget</p>
                </div>
                <Button icon={Plus} onClick={() => handleOpenModal()}>
                    Add Expense
                </Button>
            </div>

            {/* Budget Overview */}
            <Card className="bg-gradient-to-r from-wedding-rose-500 to-wedding-purple-500 text-white">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-semibold">Total Budget</h2>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            setTotalBudgetInput(budget.totalBudget.toString())
                            setIsBudgetModalOpen(true)
                        }}
                        className="text-white hover:bg-white/20"
                    >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit
                    </Button>
                </div>
                <div className="text-5xl font-bold mb-6">₹{budget.totalBudget.toLocaleString()}</div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                        <p className="text-sm opacity-90">Planned</p>
                        <p className="text-2xl font-semibold">₹{stats.totalPlanned.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-sm opacity-90">Spent</p>
                        <p className="text-2xl font-semibold">₹{stats.totalActual.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-sm opacity-90">Remaining</p>
                        <p className={`text-2xl font-semibold ${stats.isOverBudget ? 'text-red-200' : ''}`}>
                            ₹{stats.remaining.toLocaleString()}
                        </p>
                    </div>
                </div>

                <div className="w-full bg-white/30 rounded-full h-4 mb-2">
                    <div
                        className={`h-4 rounded-full transition-all ${stats.isOverBudget ? 'bg-red-300' : 'bg-white'
                            }`}
                        style={{ width: `${Math.min(stats.percentageUsed, 100)}%` }}
                    />
                </div>
                <div className="flex justify-between text-sm">
                    <span>{stats.percentageUsed.toFixed(1)}% used</span>
                    {stats.isOverBudget && (
                        <span className="flex items-center text-red-200">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            Over budget!
                        </span>
                    )}
                </div>
            </Card>

            {/* Category Breakdown */}
            {stats.categoryBreakdown.length > 0 && (
                <Card>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Category Breakdown</h2>
                    <div className="space-y-3">
                        {stats.categoryBreakdown.map(item => {
                            const percentage = budget.totalBudget > 0
                                ? (item.actual / budget.totalBudget) * 100
                                : 0
                            return (
                                <div key={item.category}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-700">{item.category}</span>
                                        <span className="text-gray-600">
                                            ₹{item.actual.toLocaleString()} / ₹{item.planned.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-wedding-rose-500 h-2 rounded-full transition-all"
                                            style={{ width: `${Math.min(percentage, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </Card>
            )}

            {/* Expenses List */}
            {budget.expenses.length > 0 ? (
                <Card>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Expenses</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Category</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Description</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Planned</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Actual</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {budget.expenses.map(expense => (
                                    <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-1 rounded text-xs font-medium bg-wedding-purple-100 text-wedding-purple-800">
                                                {expense.category}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="text-sm font-medium text-gray-900">{expense.description}</div>
                                            {expense.vendorId && (
                                                <div className="text-xs text-gray-500">{getVendorName(expense.vendorId)}</div>
                                            )}
                                        </td>
                                        <td className="py-3 px-4 text-right text-sm text-gray-700">
                                            ₹{expense.plannedAmount.toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4 text-right text-sm font-medium text-gray-900">
                                            ₹{expense.actualAmount.toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600">
                                            {expense.date ? format(new Date(expense.date), 'MMM dd, yyyy') : '-'}
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleOpenModal(expense)}
                                                    className="text-wedding-rose-500 hover:text-wedding-rose-600"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(expense.id)}
                                                    className="text-red-500 hover:text-red-600"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            ) : (
                <Card>
                    <div className="text-center py-12">
                        <DollarSign className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No expenses yet</h3>
                        <p className="text-gray-600 mb-4">Start tracking your wedding expenses</p>
                        <Button icon={Plus} onClick={() => handleOpenModal()}>
                            Add Expense
                        </Button>
                    </div>
                </Card>
            )}

            {/* Budget Modal */}
            <Modal
                isOpen={isBudgetModalOpen}
                onClose={() => setIsBudgetModalOpen(false)}
                title="Set Total Budget"
                size="sm"
            >
                <form onSubmit={handleBudgetUpdate} className="space-y-4">
                    <div>
                        <label className="label">Total Budget (₹) *</label>
                        <input
                            type="number"
                            value={totalBudgetInput}
                            onChange={(e) => setTotalBudgetInput(e.target.value)}
                            className="input"
                            min="0"
                            step="1000"
                            required
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsBudgetModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            Update Budget
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Add/Edit Expense Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingExpense ? 'Edit Expense' : 'Add New Expense'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Category *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                {EXPENSE_CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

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
                    </div>

                    <div>
                        <label className="label">Description *</label>
                        <input
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="input"
                            required
                            placeholder="e.g., Venue booking, Photographer advance"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Planned Amount (₹) *</label>
                            <input
                                type="number"
                                name="plannedAmount"
                                value={formData.plannedAmount}
                                onChange={handleChange}
                                className="input"
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div>
                            <label className="label">Actual Amount (₹)</label>
                            <input
                                type="number"
                                name="actualAmount"
                                value={formData.actualAmount}
                                onChange={handleChange}
                                className="input"
                                min="0"
                                step="1"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label">Link to Vendor</label>
                        <select
                            name="vendorId"
                            value={formData.vendorId}
                            onChange={handleChange}
                            className="input"
                        >
                            <option value="">No vendor</option>
                            {vendors.map(vendor => (
                                <option key={vendor.id} value={vendor.id}>
                                    {vendor.name} - {vendor.type}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            {editingExpense ? 'Update Expense' : 'Add Expense'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
