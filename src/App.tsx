import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import Breadcrumb from './components/Breadcrumb'
import { Chatbot } from './components/Chatbot'
import HomePage from './pages/HomePage'
import ShowroomPage from './pages/ShowroomPage'
import ModelShowcasePage from './pages/ModelShowcasePage'
import ConfiguratorPage from './pages/ConfiguratorPage'
import ModelsPage from './pages/ModelsPage'
import AboutUsPage from './pages/AboutUsPage'
import AboutBrandPage from './pages/AboutBrandPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminModelsPage from './pages/AdminModelsPage'
import AdminCustomersPage from './pages/AdminCustomersPage'
import AdminCustomerDetailPage from './pages/AdminCustomerDetailPage'
import AdminRequestsPage from './pages/AdminRequestsPage'
import AdminRequestDetailPage from './pages/AdminRequestDetailPage'
import AdminShowroomPage from './pages/AdminShowroomPage'
import AdminShowroomDetailPage from './pages/AdminShowroomDetailPage'
import AdminStatisticsPage from './pages/AdminStatisticsPage'

function App() {
    const location = useLocation()
    const isConfigurator = location.pathname.startsWith('/configurator')

    if (location.pathname === '/admin/statistics') {
        return <AdminStatisticsPage />
    }

    if (location.pathname.startsWith('/admin/customers/')) {
        return <Routes><Route path="/admin/customers/:code" element={<AdminCustomerDetailPage />} /></Routes>
    }

    if (location.pathname === '/admin/requests/LH-1124') {
        return <AdminRequestDetailPage />
    }

    if (location.pathname === '/admin/requests') {
        return <AdminRequestsPage />
    }

    if (location.pathname === '/admin/showrooms') {
        return <AdminShowroomPage />
    }

    if (location.pathname.startsWith('/admin/showrooms/')) {
        return <Routes><Route path="/admin/showrooms/:code" element={<AdminShowroomDetailPage />} /></Routes>
    }

    if (location.pathname === '/login' || location.pathname === '/register') {
        return (
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Routes>
        )
    }

    if (isConfigurator) {
        return (
            <Routes>
                <Route path="/configurator/:maXe" element={<ConfiguratorPage />} />
                <Route path="/configurator" element={<Navigate to="/configurator/1" replace />} />
            </Routes>
        )
    }

    return (
        <div className="min-h-screen bg-lambo-bold-black text-[#e5e5e5]">
            <Navbar />
            <main className="pt-14">
                <Breadcrumb />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/admin/models" element={<AdminModelsPage />} />
                    <Route path="/admin/customers" element={<AdminCustomersPage />} />
                    <Route path="/models/:id" element={<ModelShowcasePage />} />
                    <Route path="/models" element={<ModelsPage />} />
                    <Route path="/showroom" element={<ShowroomPage />} />
                    <Route path="/about-us" element={<AboutUsPage />} />
                    <Route path="/about-brand" element={<AboutBrandPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                </Routes>
            </main>
            <Footer />
            <Chatbot />
        </div>
    )
}

export default App
