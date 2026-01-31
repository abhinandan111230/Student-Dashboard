import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchStudents } from '../services/api';

/**
 * Students Page - Fetches and lists all students (name + email) with links to details
 */
export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchStudents();
        if (!cancelled) setStudents(data);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load students.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-black dark:text-gray-300">Loading students...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center bg-white dark:bg-gray-900 px-4">
        <p className="text-black dark:text-gray-300 text-lg mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-gray-900 py-6 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-black dark:text-white mb-4">Students</h1>
        <ul className="space-y-2">
          {students.map((student) => (
            <li key={student.id}>
              <Link
                to={`/students/${student.id}`}
                className="block p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <span className="font-medium">{student.name}</span>
                <span className="block text-sm text-gray-600 dark:text-gray-400 mt-0.5">{student.email}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
