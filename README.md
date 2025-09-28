# Large Data Table

A high-performance React data table that can efficiently display and interact with 10,000+ rows using virtualization.

## Features

- ✅ **Virtual Rendering**: Handles 10,000+ rows smoothly using react-virtualized
- ✅ **Sortable Columns**: Click any column header to sort ascending/descending
- ✅ **Global Search**: Filter across all columns with debounced search
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile
- ✅ **Custom UI**: Modern design with Inter and JetBrains Mono fonts
- ✅ **Performance Optimized**: Debounced filtering and efficient rendering

## Tech Stack

- **React 18**: Modern React with hooks
- **react-virtualized**: Virtual scrolling for performance
- **Lodash**: Utilities for debouncing
- **CSS Variables**: Modern styling approach

## Getting Started

### Prerequisites

- Node.js 14+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd data_table
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the development server
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App

## Project Structure

```
src/
├── components/
│   └── DataTable.js          # Main table component
├── utils/
│   └── dataGenerator.js      # Sample data generation
├── App.js                    # Main application component
├── index.js                  # React entry point
└── index.css                 # Global styles
```

## Data Columns

The table displays the following columns:
- **ID**: Unique identifier
- **Name**: Employee full name
- **Email**: Email address
- **Department**: Work department
- **Status**: Active/Inactive/Pending
- **Salary**: Annual salary (formatted as currency)
- **Join Date**: Date joined company
- **Phone**: Contact number
- **City**: Location city
- **Country**: Location country

## Performance Features

- **Virtualization**: Only renders visible rows
- **Debounced Search**: Reduces filtering operations
- **Memoized Data**: Prevents unnecessary re-computations
- **Efficient Sorting**: In-place sorting algorithms

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.
