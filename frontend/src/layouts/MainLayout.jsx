import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { getCategories } from '../services/catalogService.js';

export default function MainLayout() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Header categories={categories} />
      <main className="flex-1">
        <Outlet context={{ categories }} />
      </main>
      <Footer />
    </div>
  );
}
