import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

const BrochurePage = lazy(() => import('./pages/BrochurePage').then((m) => ({ default: m.BrochurePage })));

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu/:slug" element={<MenuPage />} />
        <Route
          path="/brochure"
          element={
            <Suspense fallback={null}>
              <BrochurePage />
            </Suspense>
          }
        />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
