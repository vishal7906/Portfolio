import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import App from './App.tsx'
import AppsLayout from './components/apps/AppsLayout.tsx'
import YourGPT from './pages/apps/YourGPT.tsx'
import Oddlert from './pages/apps/Oddlert.tsx'
import WarrantyApp from './pages/apps/WarrantyApp.tsx'
import "./global.css"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/apps" element={<AppsLayout />}>
          <Route index element={<Navigate to="/apps/YourGPT" replace />} />
          <Route path="YourGPT" element={<YourGPT />} />
          <Route path="Oddlert" element={<Oddlert />} />
          <Route path="Keeper" element={<WarrantyApp />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
