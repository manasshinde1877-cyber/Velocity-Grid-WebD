import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Home from './pages/Home';
import GlobalRanking from './pages/GlobalRanking';
import Schedule from './pages/Schedule';
import About from './pages/About';
import Registration from './pages/Registration';
import Explore from './pages/Explore';
import Shopping from './pages/Shopping';
import './App.css';

// Protected Route Guard
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('user') !== null;
  return isAuthenticated ? children : <Navigate to="/registration" replace />;
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="content">
          <Routes>
            {/* Registration is public */}
            <Route path="/registration" element={<Registration />} />

            {/* All other routes require registration */}
            <Route path="/" element={<ProtectedRoute><Landing /></ProtectedRoute>} />
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/global-ranking" element={<ProtectedRoute><GlobalRanking /></ProtectedRoute>} />
            <Route path="/schedule" element={<ProtectedRoute><Schedule /></ProtectedRoute>} />
            <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
            <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
            <Route path="/shopping" element={<ProtectedRoute><Shopping /></ProtectedRoute>} />

            {/* Fallback routing */}
            <Route path="*" element={<Navigate to="/registration" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
