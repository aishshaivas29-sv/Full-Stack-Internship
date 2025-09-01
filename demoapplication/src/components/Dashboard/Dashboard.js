import React from 'react';

const styles = {
  body: {
    margin: 0,
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#f0f2f5',
    display: 'flex',
  },
  sidebar: {
    width: '220px',
    height: '100vh',
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '20px',
    position: 'fixed',
    top: 0,
    left: 0,
  },
  sidebarLink: {
    display: 'block',
    color: 'white',
    textDecoration: 'none',
    margin: '10px 0',
    padding: '10px',
    borderRadius: '4px',
  },
  main: {
    marginLeft: '240px',
    padding: '20px',
    flexGrow: 1,
  },
  card: {
    backgroundColor: 'white',
    padding: '20px',
    marginBottom: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
};

const Dashboard = () => {
  return (
    <div style={styles.body}>
      <div style={styles.sidebar}>
        <h2>Dashboard</h2>
        <a href="#" style={styles.sidebarLink}>Home</a>
        <a href="#" style={styles.sidebarLink}>Analytics</a>
        <a href="#" style={styles.sidebarLink}>Settings</a>
      </div>

      <div style={styles.main}>
        <div style={styles.card}>
          <h3>Welcome</h3>
          <p>This is your dashboard overview.</p>
        </div>
        <div style={styles.card}>
          <h3>Stats</h3>
          <p>Here you can display key metrics.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
