import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ContentProvider } from './content/ContentContext';
import { Admin2Route } from './admin/Admin2Route';
import { PhotoPanel } from './admin/PhotoPanel';
import { HomePage } from './pages/HomePage';
import { BudgetPage } from './pages/BudgetPage';

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ContentProvider><HomePage /></ContentProvider>} />
        <Route path="/presupuesto" element={<ContentProvider><BudgetPage /></ContentProvider>} />
        <Route path="/gatos" element={<ContentProvider><HomePage /></ContentProvider>} />
        <Route path="/zonas" element={<ContentProvider><HomePage /></ContentProvider>} />
        <Route path="/admin/*" element={<Admin2Route />} />
        <Route path="/fotos/*" element={<PhotoPanel />} />
        <Route path="/admin2" element={<Admin2Route />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
