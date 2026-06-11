import React, { useState, useEffect } from 'react';

const teamColors = {
  'McLaren': '#FF8000',
  'Red Bull': '#3671C6',
  'Mercedes': '#27F4D2',
  'Ferrari': '#E8002D',
  'Williams': '#64C4FF',
  'Aston Martin': '#229971',
  'Alpine': '#FF87BC',
  'Haas': '#B6BABD',
  'RB': '#6692FF',
  'Kick Sauber': '#52E252',
};

const fallbackStandings = [
  { rank: 1, driver: 'L. Norris',     team: 'McLaren',      points: 390, wins: 7 },
  { rank: 2, driver: 'O. Piastri',    team: 'McLaren',      points: 366, wins: 7 },
  { rank: 3, driver: 'M. Verstappen', team: 'Red Bull',     points: 341, wins: 5 },
  { rank: 4, driver: 'G. Russell',    team: 'Mercedes',     points: 276, wins: 2 },
  { rank: 5, driver: 'C. Leclerc',    team: 'Ferrari',      points: 214, wins: 0 },
  { rank: 6, driver: 'L. Hamilton',   team: 'Ferrari',      points: 148, wins: 0 },
  { rank: 7, driver: 'A. Antonelli',  team: 'Mercedes',     points: 127, wins: 0 },
  { rank: 8, driver: 'A. Albon',      team: 'Williams',     points: 70,  wins: 0 },
  { rank: 9, driver: 'N. Hülkenberg', team: 'Kick Sauber',  points: 43,  wins: 0 },
  { rank: 10, driver: 'I. Hadjar',    team: 'RB',           points: 31,  wins: 0 },
];

const GlobalRanking = () => {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [season, setSeason] = useState('2025');
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    setLoading(true);
    setIsLive(false);

    fetch(`https://api.jolpi.ca/ergast/f1/${season}/driverstandings/`)
      .then((res) => res.json())
      .then((data) => {
        const list = data?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings;
        if (list && list.length > 0) {
          const mapped = list.map((entry) => ({
            rank: parseInt(entry.position),
            driver: `${entry.Driver.givenName[0]}. ${entry.Driver.familyName}`,
            team: entry.Constructors[0]?.name || 'N/A',
            points: parseFloat(entry.points),
            wins: parseInt(entry.wins),
          }));
          setStandings(mapped);
          setIsLive(true);
        } else {
          setStandings(fallbackStandings);
        }
        setLoading(false);
      })
      .catch(() => {
        setStandings(fallbackStandings);
        setLoading(false);
      });
  }, [season]);

  return (
    <div className="ranking-page fade-in-up">
      <h1 className="page-title">{season} Formula 1 Driver Standings</h1>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
        {/* Season Selector */}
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
          {[2025, 2024, 2023, 2022, 2021].map((y) => (
            <option key={y} value={y}>{y} Season</option>
          ))}
        </select>

        {/* Live / Fallback badge */}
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

      <div className="table-responsive">
        {loading ? (
          <p style={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', fontStyle: 'italic' }}>
            Loading standings...
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Driver</th>
                <th>Team</th>
                <th>Points</th>
                <th>Wins</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((d) => (
                <tr key={d.rank}>
                  <td>
                    <span style={{
                      display: 'inline-block',
                      width: '28px',
                      height: '28px',
                      lineHeight: '28px',
                      textAlign: 'center',
                      borderRadius: '50%',
                      background: d.rank <= 3 ? '#e93939' : 'rgba(255,255,255,0.1)',
                      fontWeight: 'bold',
                      fontSize: '0.85rem',
                    }}>
                      {d.rank}
                    </span>
                  </td>
                  <td style={{ fontWeight: 'bold' }}>{d.driver}</td>
                  <td>
                    <span style={{
                      display: 'inline-block',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontWeight: 'bold',
                      background: `${teamColors[d.team] || '#888'}22`,
                      border: `1px solid ${teamColors[d.team] || '#888'}`,
                      color: teamColors[d.team] || '#ccc',
                    }}>
                      {d.team}
                    </span>
                  </td>
                  <td style={{ fontWeight: 'bold', color: '#e93939' }}>{d.points}</td>
                  <td>{d.wins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default GlobalRanking;
