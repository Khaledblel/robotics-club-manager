import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../services/api';
import Field from './Field';

export default function TestLogList({ robotId, canEdit }) {
  const [testLogs, setTestLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState('pass');
  const [note, setNote] = useState('');
  const [editedId, setEditedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const url = `/robots/${robotId}/tests`;

  async function fetchTestLogs() {
    try {
      const res = await api.get(url);
      setTestLogs(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTestLogs();
  }, [robotId]);

  const fillForm = (testLog) => {
    setEditedId(testLog._id);
    setResult(testLog.result);
    setNote(testLog.note);
  };

  const resetForm = () => {
    setEditedId(null);
    setResult('pass');
    setNote('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionError('');
    setSaving(true);
    try {
      if (editedId) {
        await api.put(`${url}/${editedId}`, { result, note });
      } else {
        await api.post(url, { result, note });
      }
      resetForm();
      await fetchTestLogs();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (testId) => {
    setActionError('');
    try {
      await api.delete(`${url}/${testId}`);
      if (testId === editedId) resetForm();
      await fetchTestLogs();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="paper">
      <h2>Tests</h2>
      {testLogs.length === 0 && <p className="muted">No test yet.</p>}
      <ul>
        {testLogs.map((testLog) => (
          <li key={testLog._id}>
            <span className={`led ${testLog.result}`}>{testLog.result}</span>
            <div className="grow">
              <p>{testLog.note}</p>
              <p className="muted">
                {new Date(testLog.createdAt).toLocaleDateString('en-GB', { dateStyle: 'medium' })}, {testLog.author?.name}
              </p>
            </div>
            {canEdit && (
              <>
                <button className="quiet" onClick={() => fillForm(testLog)}>Edit</button>
                <button className="quiet" onClick={() => handleDelete(testLog._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {actionError && <p className="error">{actionError}</p>}
      {canEdit && (
        <form onSubmit={handleSubmit}>
          <label className="field">
            Result
            <select value={result} onChange={(e) => setResult(e.target.value)}>
              <option value="pass">Pass</option>
              <option value="fail">Fail</option>
            </select>
          </label>
          <Field label="Note" value={note} onChange={setNote} />
          <button disabled={saving}>{editedId ? 'Save test' : 'Add test'}</button>
        </form>
      )}
    </section>
  );
}
