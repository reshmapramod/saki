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
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header categories={categories} />
      <main className="w-full flex-1 overflow-x-hidden">
        <Outlet context={{ categories }} />
      </main>
      <Footer />
    </div>
  );
}
