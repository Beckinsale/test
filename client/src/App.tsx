import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import OverviewCards from './features/Dashboard/OverviewCards';

function App() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Header />

        <div
          style={{
            padding: '24px',
            overflowY: 'auto',
            backgroundColor: '#F9FAFB',
            flex: 1,
          }}
        >
          <OverviewCards />
          {Array.from({ length: 50 }).map((_, i) => (
            <p key={i}>Scroll me {i}</p>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
