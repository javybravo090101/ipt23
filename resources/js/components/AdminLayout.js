import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';

export default function AdminLayout() {
  return (
    <div className="layout">
      <NavBar />
      <div className="layout__content">
        <Outlet />
      </div>
    </div>
  );
}
