
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import RoleSelection from './pages/RoleSelection'
import Register from './pages/Register'
import Login from './pages/Login'

import DonorDashboard from './pages/DonorDashboard'
import RecipientDashboard from './pages/RecipientDashboard'
import VolunteerDashboard from './pages/VolunteerDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import CreateDonation from './pages/CreateDonation'
import EditDonation from './pages/EditDonation'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/roles" element={<RoleSelection />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Donor Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['donor']} />}>
          <Route path="/donor" element={<DonorDashboard />} />
          <Route path="/donor/create-donation" element={<CreateDonation />} />
          <Route path="/donor/edit-donation/:id" element={<EditDonation />} />
        </Route>

        {/* Recipient Protected Route */}
        <Route element={<ProtectedRoute allowedRoles={['recipient']} />}>
          <Route path="/recipient" element={<RecipientDashboard />} />
        </Route>

        {/* Volunteer Protected Route */}
        <Route element={<ProtectedRoute allowedRoles={['volunteer']} />}>
          <Route path="/volunteer" element={<VolunteerDashboard />} />
        </Route>

        {/* Admin Protected Route */}
<Route element={<ProtectedRoute allowedRoles={['admin']} />}>
  <Route path="/admin" element={<AdminDashboard />} />
</Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
