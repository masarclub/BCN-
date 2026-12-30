import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import CategoryPage from './pages/CategoryPage';
import Favorites from './pages/Favorites';
import Account from './pages/Account';
import About from './pages/About';
import Privacy from './pages/Privacy';
import PrivacyAndSecurity from './pages/PrivacyAndSecurity';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import WatchHistory from './pages/WatchHistory';
import Login from './pages/Login';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAppContext();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <AuthGuard>
              <Layout />
            </AuthGuard>
          }>
            <Route index element={<Home />} />
            <Route path="movie/:id" element={<MovieDetails />} />
            <Route path="category/:categoryId" element={<CategoryPage />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="history" element={<WatchHistory />} />
            <Route path="account" element={<Account />} />
            <Route path="about" element={<About />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="privacy-and-security" element={<PrivacyAndSecurity />} />
            <Route path="terms" element={<Terms />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<div className="min-h-screen pt-32 text-center text-white">الصفحة غير موجودة</div>} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}
