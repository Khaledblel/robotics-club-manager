import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import Field from '../components/Field';

export default function RobotForm() {
  const { id } = useParams();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('planned');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchRobot() {
      try {
        if (id) {
          const res = await api.get(`/robots/${id}`);
          setName(res.data.name);
          setDescription(res.data.description);
          setStatus(res.data.status);
        }
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchRobot();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionError('');
    setSaving(true);
    try {
      const robot = { name, description, status };
      const res = id ? await api.put(`/robots/${id}`, robot) : await api.post('/robots', robot);
      navigate(`/robots/${res.data._id}`);
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <form className="paper" onSubmit={handleSubmit}>
      <h1>{id ? 'Edit robot' : 'New robot'}</h1>
      <Field label="Name" value={name} onChange={setName} required />
      <Field label="Description" value={description} onChange={setDescription} />
      <label className="field">
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="planned">Planned</option>
          <option value="building">Building</option>
          <option value="finished">Finished</option>
        </select>
      </label>
      {actionError && <p className="error">{actionError}</p>}
      <button disabled={saving}>Save</button>
    </form>
  );
}
