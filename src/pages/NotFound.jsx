import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="empty">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link to="/">Back to the robots</Link>
    </div>
  );
}
