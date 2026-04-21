import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './ThemeProvider.jsx'
import Footer from './Footer.jsx'
import Chatbot from './Chatbot.jsx'
import HomePage from './HomePage.jsx'
import DoctorsPage from './DoctorsPage.jsx'
import DoctorDetailPage from './DoctorDetailPage.jsx'
import AdminPage from './AdminPage.jsx'
import ContactPage from './ContactPage.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/:id" element={<DoctorDetailPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <Chatbot />
      </BrowserRouter>
    </ThemeProvider>
  )
}
