import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import EmployeeEdit from './pages/EmployeeEdit';
import Departments from './pages/Departments';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="employees/new" element={<EmployeeEdit key="new" />} />
          <Route path="employees/:id/edit" element={<EmployeeEdit key="edit" />} />
          <Route path="departments" element={<Departments />} />
          <Route path="*" element={<><h1>Page not found</h1><Link to="/">Back to overview</Link></>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
