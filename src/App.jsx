import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Login } from './pages/Login';
import { Profile } from './pages/Profile';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const [currentView, setCurrentView] = useState('home');
  const [activeProductId, setActiveProductId] = useState(null);

  const handleNavigate = (view, id = null) => {
    setCurrentView(view);
    setActiveProductId(id);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;
      case 'detail':
        return (
          <ProductDetail
            productId={activeProductId}
            onBack={() => handleNavigate('home')}
            onNavigate={(id) => handleNavigate('detail', id)}
          />
        );
      case 'home':
      default:
        return (
          <Home
            searchTerm={searchTerm}
            onProductClick={(id) => handleNavigate('detail', id)}
          />
        );
    }
  };

  return (
    <div className="app-layout">
      <Header onSearch={setSearchTerm} onNavigate={handleNavigate} />
      <main className="main-content">{renderView()}</main>
      <Footer />
    </div>
  );
}

export default App;
