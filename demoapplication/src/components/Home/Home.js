import React from 'react';
const styles = {
  body: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f4f4',
    margin: 0,
    padding: 0,
  },
  header: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '20px',
    textAlign: 'center',
  },
  nav: {
    backgroundColor: '#333',
    overflow: 'hidden',
    display: 'flex',
  },
  navLink: {
    color: 'white',
    padding: '14px 20px',
    textDecoration: 'none',
    display: 'block',
  },
  navLinkHover: {
    backgroundColor: '#ddd',
    color: 'black',
  },
  main: {
    padding: '20px',
    backgroundColor: 'white',
    margin: '20px',
    borderRadius: '8px',
  },
  footer: {
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
    padding: '10px',
    position: 'relative',
    bottom: 0,
    width: '100%',
  },
};

const Home = () => {
  return (
    <div style={styles.body}>
      <header style={styles.header}>
        <h1>Welcome to My Home Page</h1>
      </header>

      <nav style={styles.nav}>
        <a href="#" style={styles.navLink}>Home</a>
        <a href="#" style={styles.navLink}>About</a>
        <a href="#" style={styles.navLink}>Contact</a>
      </nav>

      <main style={styles.main}>
        <p>This is the main content of your home page.</p>
      </main>

      <footer style={styles.footer}>
        <p>&copy; 2025 Your Name</p>
      </footer>
    </div>
  );
};

export default Home;
