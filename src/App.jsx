import { Navigate, Route, Routes } from 'react-router-dom'
import EmailLogin from './pages/EmailLogin'
import OnboardingFlow from './pages/OnboardingFlow'
import VerifyEmail from './pages/VerifyEmail'
import AppLayout from './layouts/AppLayout.jsx'
import ServicesPage from './pages/services/ServicesPage.jsx'
import ServiceFormPage from './pages/services/ServiceFormPage.jsx'
import CustomersPage from './pages/customers/CustomersPage.jsx'
import BookingsPage from './pages/bookings/BookingsPage.jsx'
import WebsiteBuilderPage from './pages/website/WebsiteBuilderPage.jsx'
import PublicWebsite from './pages/website/PublicWebsite.jsx'
import PortfolioPage from './pages/portfolio/PortfolioPage.jsx'
import DashboardPage from './pages/dashboard/DashboardPage.jsx'
import ProfilePage from './pages/settings/ProfilePage.jsx'
import MarketingHome from './pages/marketing/MarketingHome.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<MarketingHome />} path="/" />
      <Route element={<EmailLogin />} path="/login" />
      <Route element={<VerifyEmail />} path="/verify-email" />
      <Route element={<OnboardingFlow />} path="/onboarding" />
      <Route element={<AppLayout />} path="/app">
        <Route element={<Navigate replace to="dashboard" />} index />
        <Route element={<DashboardPage />} path="dashboard" />
        <Route element={<BookingsPage />} path="bookings" />
        <Route element={<CustomersPage />} path="customers" />
        <Route element={<ServicesPage />} path="services" />
        <Route element={<ServiceFormPage />} path="services/new" />
        <Route element={<ServiceFormPage />} path="services/:serviceId/edit" />
        <Route element={<PortfolioPage />} path="portfolio" />
        <Route element={<WebsiteBuilderPage />} path="website" />
        <Route element={<Navigate replace to="settings/profile" />} path="settings" />
        <Route element={<ProfilePage />} path="settings/profile" />
        <Route element={<Navigate replace to="dashboard" />} path="*" />
      </Route>
      <Route element={<PublicWebsite />} path="/:handle" />
      <Route element={<Navigate replace to="/login" />} path="*" />
    </Routes>
  )
}

export default App
