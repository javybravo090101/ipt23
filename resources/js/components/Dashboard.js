import React from 'react';

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="container">
        <h2 className="dashboard__title">Dashboard</h2>
        <div className="dashboard__cards">
          <div className="card card--indigo">
            <div className="card__label">Students</div>
            <div className="card__value">—</div>
          </div>
          <div className="card card--sky">
            <div className="card__label">Faculty</div>
            <div className="card__value">—</div>
          </div>
        </div>
      </div>
    </div>
  );
}
