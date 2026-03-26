import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import VirtualMarkets from './components/VirtualMarkets';
import PopularProducts from './components/PopularProducts';
import ProducerCTA from './components/ProducerCTA';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ProductDetail from './pages/ProductDetail';
import DeliveryDetails from './pages/DeliveryDetails';
import Payment from './pages/Payment';
import Notifications from './pages/Notifications';
import OrderDetails from './pages/OrderDetails';
import OrdersList from './pages/OrdersList';
import UserProfile from './pages/UserProfile';
import VirtualMarketsPage from './pages/VirtualMarketsPage';
import LoginModal from './components/LoginModal';

const Home = ({ onAddToCart, onOpenRegister }) => (
  <>
    <Hero />
    <Features />
    <VirtualMarkets />
    <PopularProducts onAddToCart={onAddToCart} />
    <ProducerCTA onOpenRegister={onOpenRegister} />
    <Newsletter />
  </>
);

function App() {
  const navigate = useNavigate();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginModalView, setLoginModalView] = useState('login');

  const handleAddToCart = () => {
    navigate('/delivery');
  };

  const handleOpenLogin = () => {
    setLoginModalView('login');
    setIsLoginModalOpen(true);
  };

  const handleOpenRegister = () => {
    setLoginModalView('register');
    setIsLoginModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar onOpenLogin={handleOpenLogin} />
      <main>
        <Routes>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} onOpenRegister={handleOpenRegister} />} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
          <Route path="/delivery" element={<DeliveryDetails />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/order/:id" element={<OrderDetails />} />
          <Route path="/orders" element={<OrdersList />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/markets" element={<VirtualMarketsPage />} />
        </Routes>
      </main>
      <Footer />

      {/* Global Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        initialView={loginModalView}
      />
    </div>
  );
}

export default App;
