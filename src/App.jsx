import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import RobotList from './pages/RobotList';
import RobotForm from './pages/RobotForm';
import RobotDetail from './pages/RobotDetail';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<ProtectedRoute><RobotList /></ProtectedRoute>} />
        <Route path="robots/new" element={<ProtectedRoute adminOnly><RobotForm /></ProtectedRoute>} />
        <Route path="robots/:id" element={<ProtectedRoute><RobotDetail /></ProtectedRoute>} />
        <Route path="robots/:id/edit" element={<ProtectedRoute adminOnly><RobotForm /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
