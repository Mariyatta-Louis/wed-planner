import { Download, Upload } from 'lucide-react'
import Button from './Button'
import { exportAllData, importAllData, downloadJSON } from '../utils/storage'

export default function DataExport() {
    const handleExport = () => {
        const data = exportAllData()
        const filename = `wedding-planner-backup-${new Date().toISOString().split('T')[0]}.json`
        downloadJSON(data, filename)
    }

    const handleImport = (event) => {
        const file = event.target.files[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result)
                const success = importAllData(data)
                if (success) {
                    alert('Data imported successfully! Please refresh the page.')
                    window.location.reload()
                } else {
                    alert('Failed to import data. Please check the file format.')
                }
            } catch (error) {
                alert('Invalid JSON file. Please select a valid backup file.')
            }
        }
        reader.readAsText(file)
    }

    return (
        <div className="flex flex-wrap gap-3">
            <Button variant="secondary" icon={Download} onClick={handleExport}>
                Export Data
            </Button>
            <label>
                <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                />
                <Button variant="outline" icon={Upload} onClick={() => { }}>
                    Import Data
                </Button>
            </label>
        </div>
    )
}
