import { Link } from 'react-router-dom';
import './NotFound.css';

// NotFound (404) page - must be the LAST route in <Routes>
// Uses <Link> (not <a>) to navigate back to Home without page reload
function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>
          Oops! The page you're looking for doesn't exist. 
          It might have been moved or deleted.
        </p>
        <Link to="/" className="home-button">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
