import { useState, useMemo } from 'react'
import { Plus, Edit2, Trash2, Phone, Mail, Globe, DollarSign, FileText } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'
import SearchFilter from '../components/SearchFilter'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'
import { format } from 'date-fns'

const VENDOR_TYPES = [
    'Photographer', 'Videographer', 'Caterer', 'Decorator', 'Venue',
    'DJ/Music', 'Makeup Artist', 'Mehendi Artist', 'Florist', 'Baker',
    'Transportation', 'Invitation Designer', 'Choreographer', 'Other'
]

export default function Vendors() {
    const [vendors, setVendors] = useLocalStorage(STORAGE_KEYS.VENDORS, [])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingVendor, setEditingVendor] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [paymentFilter, setPaymentFilter] = useState('all')
    const [typeFilter, setTypeFilter] = useState('all')

    const [formData, setFormData] = useState({
        name: '',
        type: 'Other',
        contact: { phone: '', email: '', website: '' },
        bookingDate: '',
        paymentStatus: 'pending',
        paymentAmount: '',
        notes: '',
        documents: '',
    })

    // Filter vendors
    const filteredVendors = useMemo(() => {
        return vendors.filter(vendor => {
            const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vendor.type.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesPayment = paymentFilter === 'all' || vendor.paymentStatus === paymentFilter
            const matchesType = typeFilter === 'all' || vendor.type === typeFilter
            return matchesSearch && matchesPayment && matchesType
        })
    }, [vendors, searchTerm, paymentFilter, typeFilter])

    const handleOpenModal = (vendor = null) => {
        if (vendor) {
            setEditingVendor(vendor)
            setFormData(vendor)
        } else {
            setEditingVendor(null)
            setFormData({
                name: '',
                type: 'Other',
                contact: { phone: '', email: '', website: '' },
                bookingDate: '',
                paymentStatus: 'pending',
                paymentAmount: '',
                notes: '',
                documents: '',
            })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingVendor(null)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingVendor) {
            setVendors(vendors.map(v => v.id === editingVendor.id ? { ...formData, id: v.id } : v))
        } else {
            const newVendor = {
                ...formData,
                id: crypto.randomUUID(),
                paymentAmount: parseFloat(formData.paymentAmount) || 0,
            }
            setVendors([...vendors, newVendor])
        }
        handleCloseModal()
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this vendor?')) {
            setVendors(vendors.filter(v => v.id !== id))
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        if (name.startsWith('contact.')) {
            const contactField = name.split('.')[1]
            setFormData(prev => ({
                ...prev,
                contact: { ...prev.contact, [contactField]: value }
            }))
        } else {
            setFormData(prev => ({ ...prev, [name]: value }))
        }
    }

    const paymentFilters = [
        { label: 'All', value: 'all', active: paymentFilter === 'all' },
        { label: 'Pending', value: 'pending', active: paymentFilter === 'pending' },
        { label: 'Partial', value: 'partial', active: paymentFilter === 'partial' },
        { label: 'Paid', value: 'paid', active: paymentFilter === 'paid' },
    ]

    const totalPaid = vendors.reduce((sum, v) =>
        v.paymentStatus === 'paid' ? sum + (v.paymentAmount || 0) : sum, 0
    )
    const totalPartial = vendors.reduce((sum, v) =>
        v.paymentStatus === 'partial' ? sum + (v.paymentAmount || 0) : sum, 0
    )

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Vendors</h1>
                    <p className="text-gray-600 mt-1">Manage your wedding vendors and bookings</p>
                </div>
                <Button icon={Plus} onClick={() => handleOpenModal()}>
                    Add Vendor
                </Button>
            </div>

            {/* Search and Filters */}
            <Card>
                <SearchFilter
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    placeholder="Search vendors..."
                    filters={paymentFilters}
                    onFilterChange={setPaymentFilter}
                />
                <div className="mt-3">
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="input max-w-xs"
                    >
                        <option value="all">All Types</option>
                        {VENDOR_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Total Vendors</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{vendors.length}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Fully Paid</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">₹{totalPaid.toLocaleString()}</p>
                </Card>
                <Card className="text-center">
                    <p className="text-sm text-gray-600">Partial Paid</p>
                    <p className="text-3xl font-bold text-orange-600 mt-1">₹{totalPartial.toLocaleString()}</p>
                </Card>
            </div>

            {/* Vendors List */}
            {filteredVendors.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredVendors.map(vendor => (
                        <Card key={vendor.id}>
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900">{vendor.name}</h3>
                                    <p className="text-wedding-rose-500 font-medium">{vendor.type}</p>
                                </div>
                                <StatusBadge status={vendor.paymentStatus} type="payment" />
                            </div>

                            <div className="space-y-2 mb-4">
                                {vendor.contact.phone && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                        {vendor.contact.phone}
                                    </div>
                                )}
                                {vendor.contact.email && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                        {vendor.contact.email}
                                    </div>
                                )}
                                {vendor.contact.website && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Globe className="w-4 h-4 mr-2 text-gray-400" />
                                        <a href={vendor.contact.website} target="_blank" rel="noopener noreferrer"
                                            className="text-wedding-rose-500 hover:underline">
                                            {vendor.contact.website}
                                        </a>
                                    </div>
                                )}
                                {vendor.bookingDate && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                                        Booking: {format(new Date(vendor.bookingDate), 'MMM dd, yyyy')}
                                    </div>
                                )}
                                {vendor.paymentAmount > 0 && (
                                    <div className="flex items-center text-sm font-medium text-gray-900">
                                        <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                                        Amount: ₹{vendor.paymentAmount.toLocaleString()}
                                    </div>
                                )}
                                {vendor.notes && (
                                    <div className="flex items-start text-sm text-gray-600">
                                        <FileText className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                                        <span className="flex-1">{vendor.notes}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={Edit2}
                                    onClick={() => handleOpenModal(vendor)}
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="danger"
                                    size="sm"
                                    icon={Trash2}
                                    onClick={() => handleDelete(vendor.id)}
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
                        <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No vendors found</h3>
                        <p className="text-gray-600 mb-4">
                            {searchTerm || paymentFilter !== 'all' || typeFilter !== 'all'
                                ? 'Try adjusting your filters'
                                : 'Get started by adding your first vendor'}
                        </p>
                        {!searchTerm && paymentFilter === 'all' && typeFilter === 'all' && (
                            <Button icon={Plus} onClick={() => handleOpenModal()}>
                                Add Vendor
                            </Button>
                        )}
                    </div>
                </Card>
            )}

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingVendor ? 'Edit Vendor' : 'Add New Vendor'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Vendor Name *</label>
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
                            <label className="label">Type *</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="input"
                                required
                            >
                                {VENDOR_TYPES.map(type => (
                                    <option key={type} value={type}>{type}</option>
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

                    <div>
                        <label className="label">Website</label>
                        <input
                            type="url"
                            name="contact.website"
                            value={formData.contact.website}
                            onChange={handleChange}
                            className="input"
                            placeholder="https://"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="label">Booking Date</label>
                            <input
                                type="date"
                                name="bookingDate"
                                value={formData.bookingDate}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Payment Amount (₹)</label>
                            <input
                                type="number"
                                name="paymentAmount"
                                value={formData.paymentAmount}
                                onChange={handleChange}
                                className="input"
                                min="0"
                                step="1"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label">Payment Status *</label>
                        <select
                            name="paymentStatus"
                            value={formData.paymentStatus}
                            onChange={handleChange}
                            className="input"
                            required
                        >
                            <option value="pending">Pending</option>
                            <option value="partial">Partial</option>
                            <option value="paid">Paid</option>
                        </select>
                    </div>

                    <div>
                        <label className="label">Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="input"
                            rows="3"
                            placeholder="Any additional notes or requirements..."
                        />
                    </div>

                    <div>
                        <label className="label">Documents Reference</label>
                        <input
                            type="text"
                            name="documents"
                            value={formData.documents}
                            onChange={handleChange}
                            className="input"
                            placeholder="e.g., contract.pdf, invoice.pdf"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Enter file names or references for documents (actual files not stored)
                        </p>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            {editingVendor ? 'Update Vendor' : 'Add Vendor'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
