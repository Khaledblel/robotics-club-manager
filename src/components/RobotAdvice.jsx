import { useState } from 'react';
import api, { getErrorMessage } from '../services/api';

export default function RobotAdvice({ robotId }) {
  const [advice, setAdvice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await api.post(`/robots/${robotId}/advice`);
      setAdvice(res.data.advice);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="paper wide">
      <h2>What next?</h2>
      {advice && <p>{advice}</p>}
      {error && <p className="error">{error}</p>}
      <button onClick={handleClick} disabled={loading}>{loading ? 'Please wait...' : 'Ask Gemini'}</button>
    </section>
  );
}
