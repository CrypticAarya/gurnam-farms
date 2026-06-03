import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-cream px-4 text-center">
      <Leaf className="w-24 h-24 text-light-green/30 mb-6" />
      <h1 className="text-6xl font-extrabold text-dark-green mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Page Not Found</h2>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Oops! It looks like you've wandered out of our fields. The page you are looking for does not exist.
      </p>
      <Link to="/" className="px-8 py-3 bg-yellow-primary text-dark-green font-bold rounded-full hover:bg-yellow-400 transition-colors shadow-md">
        Return to Home
      </Link>
    </div>
  );
};

export default NotFound;
