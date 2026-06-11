import React, { useState, useEffect } from 'react';
import './Schedule.css';

const countryFlags = {
  'Australia':       '🇦🇺',
  'China':           '🇨🇳',
  'Japan':           '🇯🇵',
  'Bahrain':         '🇧🇭',
  'Saudi Arabia':    '🇸🇦',
  'United States':   '🇺🇸',
  'Italy':           '🇮🇹',
  'Monaco':          '🇲🇨',
  'Spain':           '🇪🇸',
  'Canada':          '🇨🇦',
  'Austria':         '🇦🇹',
  'United Kingdom':  '🇬🇧',
  'Hungary':         '🇭🇺',
  'Belgium':         '🇧🇪',
  'Netherlands':     '🇳🇱',
  'Singapore':       '🇸🇬',
  'Azerbaijan':      '🇦🇿',
  'Mexico':          '🇲🇽',
  'Brazil':          '🇧🇷',
  'Qatar':           '🇶🇦',
  'UAE':             '🇦🇪',
  'Abu Dhabi':       '🇦🇪',
};

const fallbackRaces = [
  { round: 1,  raceName: 'Australian Grand Prix',       country: 'Australia',    circuit: 'Albert Park',           date: '2025-03-16' },
  { round: 2,  raceName: 'Chinese Grand Prix',          country: 'China',        circuit: 'Shanghai International', date: '2025-03-23' },
  { round: 3,  raceName: 'Japanese Grand Prix',         country: 'Japan',        circuit: 'Suzuka Circuit',         date: '2025-04-06' },
  { round: 4,  raceName: 'Bahrain Grand Prix',          country: 'Bahrain',      circuit: 'Bahrain International',  date: '2025-04-13' },
  { round: 5,  raceName: 'Saudi Arabian Grand Prix',    country: 'Saudi Arabia', circuit: 'Jeddah Corniche',        date: '2025-04-20' },
  { round: 6,  raceName: 'Miami Grand Prix',            country: 'United States',circuit: 'Miami International',    date: '2025-05-04' },
  { round: 7,  raceName: 'Emilia Romagna Grand Prix',   country: 'Italy',        circuit: 'Autodromo Enzo e Dino',  date: '2025-05-18' },
  { round: 8,  raceName: 'Monaco Grand Prix',           country: 'Monaco',       circuit: 'Circuit de Monaco',      date: '2025-05-25' },
  { round: 9,  raceName: 'Spanish Grand Prix',          country: 'Spain',        circuit: 'Circuit de Barcelona',   date: '2025-06-01' },
  { round: 10, raceName: 'Canadian Grand Prix',         country: 'Canada',       circuit: 'Circuit Gilles Villeneuve',date: '2025-06-15'},
];

const Schedule = () => {
  const [races, setRaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [season, setSeason] = useState('2025');
  const today = new Date();

  useEffect(() => {
    setLoading(true);
    setIsLive(false);

    fetch(`https://api.jolpi.ca/ergast/f1/${season}/races/`)
      .then((res) => res.json())
      .then((data) => {
        const list = data?.MRData?.RaceTable?.Races;
        if (list && list.length > 0) {
          const mapped = list.map((r) => ({
            round: parseInt(r.round),
            raceName: r.raceName,
            country: r.Circuit?.Location?.country || '',
            circuit: r.Circuit?.circuitName || '',
            date: r.date,
          }));
          setRaces(mapped);
          setIsLive(true);
        } else {
          setRaces(fallbackRaces);
        }
        setLoading(false);
      })
      .catch(() => {
        setRaces(fallbackRaces);
        setLoading(false);
      });
  }, [season]);

  const getStatus = (dateStr) => {
    const raceDate = new Date(dateStr);
    const diff = (raceDate - today) / (1000 * 60 * 60 * 24);
    if (diff < -1)  return 'past';
    if (diff <= 7)  return 'next';
    return 'upcoming';
  };

  const statusStyle = {
    past:     { label: 'Completed', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.4)' },
    next:     { label: 'Next Race 🔥', bg: 'rgba(233,57,57,0.12)', border: '#e93939', color: '#e93939' },
    upcoming: { label: 'Upcoming', bg: 'rgba(39,200,90,0.08)', border: '#27c85a', color: '#27c85a' },
  };

  return (
    <div className="schedule-page fade-in-up">
      <h1 className="page-title">{season} F1 Race Calendar</h1>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          style={{
            background: 'rgba(28,28,28,0.9)',
            border: '1px solid #e93939',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          {[2025, 2024, 2023, 2022].map((y) => (
            <option key={y} value={y}>{y} Season</option>
          ))}
        </select>

        <span style={{
          padding: '5px 14px',
          borderRadius: '20px',
          fontSize: '0.85rem',
          fontWeight: 'bold',
          background: isLive ? 'rgba(39,200,90,0.15)' : 'rgba(233,57,57,0.15)',
          border: `1px solid ${isLive ? '#27c85a' : '#e93939'}`,
          color: isLive ? '#27c85a' : '#e93939',
        }}>
          {isLive ? '● Live Data' : '● Fallback Data'}
        </span>
      </div>

      {loading ? (
        <p style={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', fontStyle: 'italic' }}>
          Loading race calendar...
        </p>
      ) : (
        <div className="race-grid">
          {races.map((race) => {
            const status = getStatus(race.date);
            const s = statusStyle[status];
            const flag = countryFlags[race.country] || '🏁';
            const dateFormatted = new Date(race.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

            return (
              <div key={race.round} className="race-card" style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
                borderRadius: '14px',
                padding: '20px 25px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '15px',
                opacity: status === 'past' ? 0.6 : 1,
                transition: 'transform 0.2s ease',
              }}>
                {/* Round + Flag */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: '60px' }}>
                  <span style={{ fontSize: '1.8rem' }}>{flag}</span>
                  <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    R{race.round}
                  </span>
                </div>

                {/* Race Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'white', fontWeight: 'bold', fontSize: '1.05rem' }}>{race.raceName}</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '4px' }}>{race.circuit}</div>
                </div>

                {/* Date */}
                <div style={{ textAlign: 'right', minWidth: '100px' }}>
                  <div style={{ color: 'white', fontWeight: 'bold' }}>{dateFormatted}</div>
                  <div style={{
                    marginTop: '5px',
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: '12px',
                    fontSize: '0.78rem',
                    fontWeight: 'bold',
                    background: `${s.border}22`,
                    border: `1px solid ${s.border}`,
                    color: s.color,
                  }}>
                    {s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Schedule;
