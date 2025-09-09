import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import ViewEmployee from './components/ViewEmployee';
import EditEmployee from './components/EditEmployee';
import { FiSettings } from 'react-icons/fi';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { FaUserCircle } from 'react-icons/fa';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <Sidebar />

        {/* Main content */}
        <main style={{ marginLeft: '300px', flex: 1, minHeight: '100vh', background: '#fff', position: 'relative' }}>
          
          {/* Top-right icons - always visible */}
          <div style={{
            position: 'fixed',
            top: 16,
            right: 16,
            display: 'flex',
            gap: 16,
            zIndex: 1000
          }}>
            <IoMdNotificationsOutline
              size={24}
              style={{ cursor: 'pointer' }}
              onClick={() => alert('Notifications clicked')}
            />
            <FiSettings
              size={24}
              style={{ cursor: 'pointer' }}
              onClick={() => alert('Settings clicked')}
            />
            <FaUserCircle
              size={28}
              style={{ cursor: 'pointer' }}
              onClick={() => alert('Profile clicked')}
            />
          </div>

          <div style={{ padding: 24 }}>
            <Routes>
              <Route path="/" element={<h2 style={{ margin: 0}}>Welcome to Dashboard</h2>} />
              <Route path="/employees" element={<EmployeeList />} />
              <Route path="/employees/add" element={<AddEmployee />} />
              <Route path="/employees/view/:id" element={<ViewEmployee />} />
              <Route path="/employees/edit/:id" element={<EditEmployee />} />
              <Route path="*" element={<Navigate to="/employees" replace />} />
            </Routes>
          </div>

        </main>
      </div>
    </Router>
  );
}

export default App;
