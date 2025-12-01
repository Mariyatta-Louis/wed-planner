export default function StatusBadge({ status, type = 'task' }) {
    const getStatusConfig = () => {
        if (type === 'task') {
            const configs = {
                pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800' },
                'in-progress': { label: 'In Progress', className: 'bg-blue-100 text-blue-800' },
                completed: { label: 'Completed', className: 'bg-green-100 text-green-800' },
            }
            return configs[status] || configs.pending
        }

        if (type === 'payment') {
            const configs = {
                pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800' },
                partial: { label: 'Partial', className: 'bg-orange-100 text-orange-800' },
                paid: { label: 'Paid', className: 'bg-green-100 text-green-800' },
            }
            return configs[status] || configs.pending
        }

        if (type === 'rsvp') {
            const configs = {
                pending: { label: 'Pending', className: 'bg-gray-100 text-gray-800' },
                accepted: { label: 'Accepted', className: 'bg-green-100 text-green-800' },
                declined: { label: 'Declined', className: 'bg-red-100 text-red-800' },
            }
            return configs[status] || configs.pending
        }

        if (type === 'invitation') {
            const configs = {
                'not-sent': { label: 'Not Sent', className: 'bg-gray-100 text-gray-800' },
                sent: { label: 'Sent', className: 'bg-blue-100 text-blue-800' },
                delivered: { label: 'Delivered', className: 'bg-green-100 text-green-800' },
            }
            return configs[status] || configs['not-sent']
        }

        return { label: status, className: 'bg-gray-100 text-gray-800' }
    }

    const config = getStatusConfig()

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.className}`}>
            {config.label}
        </span>
    )
}
