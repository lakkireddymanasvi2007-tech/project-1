import { useState, useEffect } from 'react';
import './App.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function App() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterGroup, setFilterGroup] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        const formattedDonors = data.map((user) => ({
          id: user.id,
          name: user.name,
          city: user.address.city,
          phone: user.phone,
          email: user.email,
          bloodGroup: BLOOD_GROUPS[Math.floor(Math.random() * BLOOD_GROUPS.length)],
          isAvailable: Math.random() > 0.3,
          requestSent: false,
        }));
        setDonors(formattedDonors);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching donors:', err);
        setLoading(false);
      });
  }, []);

  const handleRequest = (id) => {
    setDonors((prev) =>
      prev.map((d) => (d.id === id ? { ...d, requestSent: true } : d))
    );
  };

  const filteredDonors = donors.filter((donor) => {
    const matchesGroup = filterGroup === '' || donor.bloodGroup === filterGroup;
    const matchesCity = donor.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGroup && matchesCity;
  });

  const availableCount = filteredDonors.filter((d) => d.isAvailable).length;
  const totalCount = filteredDonors.length;

  if (loading) {
    return (
      <div className="loader-wrapper">
        <div className="loader-content">
          <div className="pulse-ring"></div>
          <div className="loader-icon">🩸</div>
          <p className="loader-text">Finding Heroes Near You...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Decorative background blobs */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🩸</span>
            <div>
              <h1>Community Blood Donor Finder</h1>
              <p className="tagline">Connecting lives, one donation at a time</p>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-number">{totalCount}</span>
            <span className="stat-label">Total Donors</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item highlight">
            <span className="stat-number">{availableCount}</span>
            <span className="stat-label">Available Now</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">{totalCount - availableCount}</span>
            <span className="stat-label">Currently Busy</span>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <div className="search-wrapper">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="city-search"
              type="text"
              placeholder="Search by city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-btn" onClick={() => setSearchTerm('')} aria-label="Clear search">
                ✕
              </button>
            )}
          </div>
          <div className="select-wrapper">
            <select
              id="blood-group-filter"
              value={filterGroup}
              onChange={(e) => setFilterGroup(e.target.value)}
            >
              <option value="">All Blood Groups</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            <svg className="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        {/* Donor Grid */}
        <div className="donor-grid">
          {filteredDonors.length > 0 ? (
            filteredDonors.map((donor) => (
              <div
                key={donor.id}
                className={`card ${!donor.isAvailable ? 'unavailable' : ''} ${donor.requestSent ? 'request-sent' : ''}`}
              >
                <div className="card-header">
                  <div className={`blood-badge ${donor.bloodGroup.replace('+', 'pos').replace('-', 'neg')}`}>
                    {donor.bloodGroup}
                  </div>
                  <div className={`status-dot ${donor.isAvailable ? 'available' : 'busy'}`}>
                    <span className="status-pulse"></span>
                  </div>
                </div>

                <div className="card-body">
                  <div className="avatar">
                    {donor.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <h3 className="donor-name">{donor.name}</h3>
                  <div className="donor-info">
                    <span className="info-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {donor.city}
                    </span>
                    <span className="info-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      {donor.phone.split(' ')[0]}
                    </span>
                  </div>
                  <span className={`availability-tag ${donor.isAvailable ? 'tag-available' : 'tag-busy'}`}>
                    {donor.isAvailable ? '● Available' : '● Currently Busy'}
                  </span>
                </div>

                <div className="card-footer">
                  <button
                    id={`request-btn-${donor.id}`}
                    disabled={!donor.isAvailable || donor.requestSent}
                    onClick={() => handleRequest(donor.id)}
                    className={`request-btn ${donor.requestSent ? 'sent' : ''}`}
                  >
                    {donor.requestSent ? (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        Request Sent ✅
                      </>
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        Request Help
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-data">
              <div className="no-data-icon">🔍</div>
              <h3>No Donors Found</h3>
              <p>No donors match your current search criteria. Try adjusting your filters.</p>
              <button
                className="reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setFilterGroup('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>Community Blood Donor Finder &mdash; Save Lives, Donate Blood</p>
      </footer>
    </div>
  );
}

export default App;
