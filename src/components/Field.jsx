export default function Field({ label, onChange, ...rest }) {
  return (
    <label className="field">
      {label}
      <input onChange={(e) => onChange(e.target.value)} {...rest} />
    </label>
  );
}
