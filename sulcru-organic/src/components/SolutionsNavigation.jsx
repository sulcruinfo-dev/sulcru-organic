
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

export default function SolutionsNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Only display this navigation on Solutions pages
  if (!location.pathname.startsWith('/solutions')) {
    return null;
  }

  function navigateTo(pageName) {
    const routes = {
      home: '/',
      about: '/about',
      solutions: '/solutions',
      products: '/products',
      ingredients: '/ingredients',
      benefits: '/benefits',
      contact: '/contact',
    };

    navigate(routes[pageName] || '/');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <Navbar
        navigateTo={navigateTo}
        page="solutions"
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-black border-l border-yellow-500/20 z-50 p-8">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl text-yellow-400 mb-8"
            >
              ×
            </button>

            <div className="flex flex-col gap-6 text-lg uppercase font-semibold">
              <button onClick={() => navigateTo('home')}>Home</button>
              <button onClick={() => navigateTo('about')}>About Us</button>
              <button onClick={() => navigateTo('solutions')}>Solutions</button>
              <button onClick={() => navigateTo('products')}>Shop</button>
              <button onClick={() => navigateTo('ingredients')}>Ingredients</button>
              <button onClick={() => navigateTo('benefits')}>Benefits</button>
              <button onClick={() => navigateTo('contact')}>Contact</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
