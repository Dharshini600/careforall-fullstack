import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...');

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => {
        if (data.status === 'success') {
          setApiStatus('API Connected');
        }
      })
      .catch(() => {
        setApiStatus('API Disconnected');
      });
  }, []);

  return (
    <div>
      <nav>
        <h2>CareForAll</h2>
        <span>Home</span>
        <span>Products</span>
        <span>Cart</span>
      </nav>

      <main>
        <h1>Welcome to CareForAll</h1>
        <p>Your Healthcare Products Marketplace</p>

        <h3 style={{ color: apiStatus === 'API Connected' ? 'green' : 'red' }}>
          {apiStatus}
        </h3>
      </main>
    </div>
  );
}

export default App;