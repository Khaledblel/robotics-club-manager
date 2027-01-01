import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../services/api';
import Field from '../components/Field';

export default function Profile() {
  const [account, setAccount] = useState(null);
  const [speciality, setSpeciality] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await api.get('/profile');
        setAccount(res.data.user);
        setSpeciality(res.data.speciality);
        setPhone(res.data.phone);
        setBio(res.data.bio);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionError('');
    setMessage('');
    setSaving(true);
    try {
      await api.put('/profile', { speciality, phone, bio });
      setMessage('Profile saved');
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
      <h1>Profile</h1>
      <p>
        Name: {account.name}
        <br />
        Email: {account.email}
        <br />
        Role: {account.role}
      </p>
      <Field label="Speciality" value={speciality} onChange={setSpeciality} />
      <Field label="Phone" value={phone} onChange={setPhone} />
      <Field label="Bio" value={bio} onChange={setBio} />
      {actionError && <p className="error">{actionError}</p>}
      {message && <p className="success">{message}</p>}
      <button disabled={saving}>Save</button>
    </form>
  );
}
