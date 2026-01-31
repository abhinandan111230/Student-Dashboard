import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchStudentById } from '../services/api';

const LAST_VISITED_KEY = 'student-dashboard-last-visited';

/**
 * Student Details Page - Shows full student info and persists last visited ID in localStorage
 */
export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastVisitedId, setLastVisitedId] = useState(() =>
    localStorage.getItem(LAST_VISITED_KEY)
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const data = await fetchStudentById(id);
        if (!cancelled) {
          setStudent(data);
          localStorage.setItem(LAST_VISITED_KEY, String(id));
          setLastVisitedId(String(id));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load student.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-black dark:text-gray-300">Loading student...</div>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center bg-white dark:bg-gray-900 px-4">
        <p className="text-black dark:text-gray-300 text-lg mb-4">{error || 'Student not found.'}</p>
        <button
          onClick={() => navigate('/students')}
          className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white"
        >
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-gray-900 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Last Visited Student info */}
        {lastVisitedId && lastVisitedId !== id && (
          <div className="mb-4 p-3 border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800">
            <p className="text-sm text-black dark:text-gray-300">
              Last Visited Student: ID {lastVisitedId}
            </p>
            <button
              onClick={() => navigate(`/students/${lastVisitedId}`)}
              className="mt-2 text-sm text-black dark:text-white underline hover:no-underline"
            >
              Go to last visited
            </button>
          </div>
        )}

        <h1 className="text-2xl font-bold text-black dark:text-white mb-4">Student Details</h1>
        <div className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
          <div className="p-4 space-y-3">
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Name</span>
              <p className="text-black dark:text-white">{student.name}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Username</span>
              <p className="text-black dark:text-white">{student.username}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Email</span>
              <p className="text-black dark:text-white">{student.email}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Phone</span>
              <p className="text-black dark:text-white">{student.phone}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Website</span>
              <p className="text-black dark:text-white">
                <a
                  href={`https://${student.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline text-black dark:text-white"
                >
                  {student.website}
                </a>
              </p>
            </div>
            {student.company && (
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Company</span>
                <p className="text-black dark:text-white">
                  {student.company.name}
                  {student.company.catchPhrase && (
                    <span className="block text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {student.company.catchPhrase}
                    </span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
        <button
          onClick={() => navigate('/students')}
          className="mt-4 px-4 py-2 border border-gray-400 dark:border-gray-500 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Back to Students
        </button>
      </div>
    </div>
  );
}
