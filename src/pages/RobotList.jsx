import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { getErrorMessage } from '../services/api';

export default function RobotList() {
  const [robots, setRobots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    async function fetchRobots() {
      try {
        const res = await api.get('/robots');
        setRobots(res.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchRobots();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <header className="row">
        <h1>Robots</h1>
        {user.role === 'admin' && <Link to="/robots/new" className="button">New robot</Link>}
      </header>
      {robots.length === 0 && <p className="empty">There is no robot yet.</p>}
      <div className="chips">
        {robots.map((robot) => (
          <Link key={robot._id} to={`/robots/${robot._id}`} className="chip">
            <h2>{robot.name}</h2>
            <p>{robot.description}</p>
            <div className="row">
              <span className={`led ${robot.status}`}>{robot.status}</span>
              <span>Builders: {robot.builders.length}</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
