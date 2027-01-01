import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { getErrorMessage } from '../services/api';
import PartList from '../components/PartList';
import TestLogList from '../components/TestLogList';
import RobotAdvice from '../components/RobotAdvice';

export default function RobotDetail() {
  const { id } = useParams();
  const [robot, setRobot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  async function fetchRobot() {
    try {
      const res = await api.get(`/robots/${id}`);
      setRobot(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRobot();
  }, [id]);

  const handleMembership = async (action) => {
    setActionError('');
    setSaving(true);
    try {
      await api.post(`/robots/${id}/${action}`);
      await fetchRobot();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this robot with its parts and tests?')) return;
    setActionError('');
    setSaving(true);
    try {
      await api.delete(`/robots/${id}`);
      navigate('/');
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  const isAdmin = user.role === 'admin';
  const isBuilder = robot.builders.some((builder) => builder._id === user.id);

  return (
    <>
      <header className="chip">
        <div className="row">
          <h1>{robot.name}</h1>
          <span className={`led ${robot.status}`}>{robot.status}</span>
        </div>
        <p>{robot.description}</p>
        <p>Builders: {robot.builders.map((builder) => builder.name).join(', ') || 'nobody yet'}</p>
        <div className="actions">
          {isBuilder ? (
            <button className="quiet" onClick={() => handleMembership('leave')} disabled={saving}>Leave</button>
          ) : (
            <button onClick={() => handleMembership('join')} disabled={saving}>Join</button>
          )}
          {isAdmin && (
            <>
              <Link to={`/robots/${id}/edit`} className="button quiet">Edit</Link>
              <button className="quiet" onClick={handleDelete} disabled={saving}>Delete</button>
            </>
          )}
        </div>
        {actionError && <p className="error">{actionError}</p>}
      </header>
      <div className="sheets">
        <PartList robotId={id} canEdit={isBuilder || isAdmin} />
        <TestLogList robotId={id} canEdit={isBuilder || isAdmin} />
        {(isBuilder || isAdmin) && <RobotAdvice robotId={id} />}
      </div>
    </>
  );
}
