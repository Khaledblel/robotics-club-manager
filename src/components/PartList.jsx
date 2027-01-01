import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../services/api';
import Field from './Field';

export default function PartList({ robotId, canEdit }) {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [editedId, setEditedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const url = `/robots/${robotId}/parts`;

  async function fetchParts() {
    try {
      const res = await api.get(url);
      setParts(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchParts();
  }, [robotId]);

  const fillForm = (part) => {
    setEditedId(part._id);
    setName(part.name);
    setQuantity(part.quantity);
  };

  const resetForm = () => {
    setEditedId(null);
    setName('');
    setQuantity(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionError('');
    setSaving(true);
    try {
      if (editedId) {
        await api.put(`${url}/${editedId}`, { name, quantity });
      } else {
        await api.post(url, { name, quantity });
      }
      resetForm();
      await fetchParts();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (part) => {
    setActionError('');
    try {
      await api.put(`${url}/${part._id}`, { installed: !part.installed });
      await fetchParts();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  const handleDelete = async (partId) => {
    setActionError('');
    try {
      await api.delete(`${url}/${partId}`);
      if (partId === editedId) resetForm();
      await fetchParts();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="paper">
      <h2>Parts</h2>
      <p className="muted">{parts.length === 0 ? 'No part yet.' : 'A ticked part is installed.'}</p>
      <ul>
        {parts.map((part) => (
          <li key={part._id}>
            <label className="grow check">
              <input
                type="checkbox"
                checked={part.installed}
                onChange={() => handleToggle(part)}
                disabled={!canEdit}
              />
              {part.quantity} × {part.name}
            </label>
            {canEdit && (
              <>
                <button className="quiet" onClick={() => fillForm(part)}>Edit</button>
                <button className="quiet" onClick={() => handleDelete(part._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {actionError && <p className="error">{actionError}</p>}
      {canEdit && (
        <form onSubmit={handleSubmit}>
          <Field label="Part" value={name} onChange={setName} required />
          <Field label="Quantity" type="number" min="1" value={quantity} onChange={setQuantity} required />
          <button disabled={saving}>{editedId ? 'Save part' : 'Add part'}</button>
        </form>
      )}
    </section>
  );
}
