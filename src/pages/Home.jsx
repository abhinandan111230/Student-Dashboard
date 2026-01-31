import { useNavigate } from 'react-router-dom';

/**
 * Home Page - Landing page with app title and CTA to Students page
 */
export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 bg-white dark:bg-gray-900">
      <h1 className="text-3xl font-bold text-black dark:text-white mb-4 text-center">
        Student Dashboard
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
        View and manage student information in one place.
      </p>
      <button
        onClick={() => navigate('/students')}
        className="px-5 py-2 bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white hover:bg-gray-800 dark:hover:bg-gray-200"
      >
        View Students
      </button>
    </div>
  );
}
