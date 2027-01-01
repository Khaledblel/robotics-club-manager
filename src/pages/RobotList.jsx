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
      <h1>Robots</h1>
      {user.role === 'admin' && <Link to="/robots/new">New robot</Link>}
      {robots.length === 0 && <p>There is no robot yet.</p>}
      <div className="cards">
        {robots.map((robot) => (
          <article key={robot._id} className="card">
            <h2>
              <Link to={`/robots/${robot._id}`}>{robot.name}</Link>
            </h2>
            <p>{robot.status}</p>
            <p>{robot.description}</p>
            <p>Builders: {robot.builders.length}</p>
          </article>
        ))}
      </div>
    </>
  );
}
