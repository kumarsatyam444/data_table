import React, { useState, useMemo, useCallback } from 'react';
import { AutoSizer, Column, Table } from 'react-virtualized';
import 'react-virtualized/styles.css';
import { debounce } from 'lodash';

const DataTable = ({ data }) => {
  const [sortBy, setSortBy] = useState('id');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [filter, setFilter] = useState('');

  // Debounced filter function
  const debouncedSetFilter = useCallback(
    debounce((value) => setFilter(value), 300),
    [setFilter]
  );

  const handleFilterChange = (e) => {
    debouncedSetFilter(e.target.value);
  };

  // Filtered and sorted data
  const processedData = useMemo(() => {
    let filteredData = data;

    // Apply filter
    if (filter) {
      const filterLower = filter.toLowerCase();
      filteredData = data.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(filterLower)
        )
      );
    }

    // Apply sort
    const sortedData = [...filteredData].sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];

      let comparison = 0;
      if (aValue < bValue) {
        comparison = -1;
      } else if (aValue > bValue) {
        comparison = 1;
      }

      return sortDirection === 'DESC' ? comparison * -1 : comparison;
    });

    return sortedData;
  }, [data, filter, sortBy, sortDirection]);

  const handleSort = ({ sortBy: newSortBy, sortDirection: newSortDirection }) => {
    setSortBy(newSortBy);
    setSortDirection(newSortDirection);
  };

  const getSortIcon = (columnKey) => {
    if (sortBy !== columnKey) return '↕️';
    return sortDirection === 'ASC' ? '↑' : '↓';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'inactive':
        return 'status-inactive';
      case 'pending':
        return 'status-pending';
      default:
        return '';
    }
  };

  const headerRenderer = ({ label, dataKey }) => (
    <div className="table-header-cell">
      <span>{label}</span>
      <span className="sort-icon">{getSortIcon(dataKey)}</span>
    </div>
  );

  const idCellRenderer = ({ cellData }) => (
    <div className="table-cell id-cell">#{cellData}</div>
  );

  const nameCellRenderer = ({ cellData }) => (
    <div className="table-cell name-cell">{cellData}</div>
  );

  const emailCellRenderer = ({ cellData }) => (
    <div className="table-cell email-cell">{cellData}</div>
  );

  const departmentCellRenderer = ({ cellData }) => (
    <div className="table-cell">{cellData}</div>
  );

  const statusCellRenderer = ({ cellData }) => (
    <div className={`table-cell status-cell ${getStatusClass(cellData)}`}>
      {cellData.charAt(0).toUpperCase() + cellData.slice(1)}
    </div>
  );

  const salaryCellRenderer = ({ cellData }) => (
    <div className="table-cell">{formatCurrency(cellData)}</div>
  );

  const dateCellRenderer = ({ cellData }) => (
    <div className="table-cell">{formatDate(cellData)}</div>
  );

  const phoneCellRenderer = ({ cellData }) => (
    <div className="table-cell">{cellData}</div>
  );

  const cityCellRenderer = ({ cellData }) => (
    <div className="table-cell">{cellData}</div>
  );

  const countryCellRenderer = ({ cellData }) => (
    <div className="table-cell">{cellData}</div>
  );

  if (!data || data.length === 0) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading data...
      </div>
    );
  }

  return (
    <div className="data-table-container">
      <div className="table-controls">
        <input
          type="text"
          placeholder="Search across all columns..."
          onChange={handleFilterChange}
          className="search-input"
        />
        <div className="stats">
          <div className="stat-item">
            Total: {data.length.toLocaleString()}
          </div>
          <div className="stat-item">
            Showing: {processedData.length.toLocaleString()}
          </div>
          <div className="stat-item">
            Sort: {sortBy} ({sortDirection})
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        {processedData.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No results found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        ) : (
          <AutoSizer>
            {({ height, width }) => (
              <Table
                width={width}
                height={height}
                headerHeight={60}
                rowHeight={50}
                rowCount={processedData.length}
                rowGetter={({ index }) => processedData[index]}
                sort={handleSort}
                sortBy={sortBy}
                sortDirection={sortDirection}
                className="data-table"
                headerClassName="table-header"
                rowClassName="table-row"
              >
                <Column
                  label="ID"
                  dataKey="id"
                  width={80}
                  headerRenderer={headerRenderer}
                  cellRenderer={idCellRenderer}
                />
                <Column
                  label="Name"
                  dataKey="name"
                  width={150}
                  headerRenderer={headerRenderer}
                  cellRenderer={nameCellRenderer}
                />
                <Column
                  label="Email"
                  dataKey="email"
                  width={200}
                  headerRenderer={headerRenderer}
                  cellRenderer={emailCellRenderer}
                />
                <Column
                  label="Department"
                  dataKey="department"
                  width={120}
                  headerRenderer={headerRenderer}
                  cellRenderer={departmentCellRenderer}
                />
                <Column
                  label="Status"
                  dataKey="status"
                  width={100}
                  headerRenderer={headerRenderer}
                  cellRenderer={statusCellRenderer}
                />
                <Column
                  label="Salary"
                  dataKey="salary"
                  width={120}
                  headerRenderer={headerRenderer}
                  cellRenderer={salaryCellRenderer}
                />
                <Column
                  label="Join Date"
                  dataKey="joinDate"
                  width={120}
                  headerRenderer={headerRenderer}
                  cellRenderer={dateCellRenderer}
                />
                <Column
                  label="Phone"
                  dataKey="phone"
                  width={140}
                  headerRenderer={headerRenderer}
                  cellRenderer={phoneCellRenderer}
                />
                <Column
                  label="City"
                  dataKey="city"
                  width={120}
                  headerRenderer={headerRenderer}
                  cellRenderer={cityCellRenderer}
                />
                <Column
                  label="Country"
                  dataKey="country"
                  width={100}
                  headerRenderer={headerRenderer}
                  cellRenderer={countryCellRenderer}
                />
              </Table>
            )}
          </AutoSizer>
        )}
      </div>
    </div>
  );
};

export default DataTable;
