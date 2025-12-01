import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Vendors from './pages/Vendors'
import Events from './pages/Events'
import Guests from './pages/Guests'
import Budget from './pages/Budget'

function App() {
    return (
        <Router basename="/wed-planner">
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/vendors" element={<Vendors />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/guests" element={<Guests />} />
                    <Route path="/budget" element={<Budget />} />
                </Routes>
            </Layout>
        </Router>
    )
}

export default App
