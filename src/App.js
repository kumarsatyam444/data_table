import React, { useState, useEffect } from 'react';
import DataTable from './components/DataTable';
import { generateSimpleData } from './utils/dataGenerator';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time and generate data
    const timer = setTimeout(() => {
      const generatedData = generateSimpleData(10000);
      setData(generatedData);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            Generating 10,000 records...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Large Data Table</h1>
          <p className="subtitle">
            High-performance table with 10,000 rows • Sortable & Filterable
          </p>
        </header>
        
        <DataTable data={data} />
      </div>
    </div>
  );
}

export default App;
