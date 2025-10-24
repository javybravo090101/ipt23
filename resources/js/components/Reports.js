import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Reports() {
  const [schoolYear, setSchoolYear] = useState('');
  const [semester, setSemester] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const params = {};
      if (schoolYear) params.school_year = schoolYear;
      if (semester) params.semester = semester;
      const res = await axios.get('/api/reports/summary', { params });
      setData(res.data);
    } catch (e) {
      console.error(e);
      alert('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSummary(); }, []);

  return (
    <div className="reports">
      <div className="container">
        <h2 className="reports__title">Reports</h2>

        <div className="reports__filters">
          <input placeholder="School Year (e.g., 2024-2025)" value={schoolYear} onChange={(e) => setSchoolYear(e.target.value)} />
          <select value={semester} onChange={(e) => setSemester(e.target.value)}>
            <option value="">Semester</option>
            <option value="1">1st</option>
            <option value="2">2nd</option>
          </select>
          <button className="btn btn--primary" onClick={fetchSummary}>Apply</button>
        </div>

        {loading && <div>Loading...</div>}

        {!loading && data && (
          <div className="reports__content">
            <div className="reports__cards">
              <div className="card card--indigo">
                <div className="card__label">Students Total</div>
                <div className="card__value">{data.students.total}</div>
              </div>
              <div className="card card--sky">
                <div className="card__label">Students Archived</div>
                <div className="card__value">{data.students.archived}</div>
              </div>
              <div className="card card--green">
                <div className="card__label">Faculty Total</div>
                <div className="card__value">{data.faculties.total}</div>
              </div>
              <div className="card card--amber">
                <div className="card__label">Faculty Archived</div>
                <div className="card__value">{data.faculties.archived}</div>
              </div>
            </div>

            <div className="reports__grids">
              <div className="panel">
                <div className="panel__title">Students by Department</div>
                <table className="table">
                  <thead>
                    <tr><th>Department</th><th>Count</th></tr>
                  </thead>
                  <tbody>
                    {(data.students.by_department || []).map(r => (
                      <tr key={r.department}><td>{r.department}</td><td>{r.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="panel">
                <div className="panel__title">Students by Year Level</div>
                <table className="table">
                  <thead>
                    <tr><th>Year Level</th><th>Count</th></tr>
                  </thead>
                  <tbody>
                    {(data.students.by_year_level || []).map(r => (
                      <tr key={r.year_level}><td>{r.year_level}</td><td>{r.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="panel">
                <div className="panel__title">Faculty by Department</div>
                <table className="table">
                  <thead>
                    <tr><th>Department</th><th>Count</th></tr>
                  </thead>
                  <tbody>
                    {(data.faculties.by_department || []).map(r => (
                      <tr key={r.department}><td>{r.department}</td><td>{r.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
