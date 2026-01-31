/**
 * About Page - Explains the purpose of the Student Dashboard app
 */
export default function About() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-gray-900 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-black dark:text-white mb-4">About</h1>
        <div className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-4 space-y-3 text-black dark:text-gray-300">
          <p>
            <strong className="text-black dark:text-white">Student Dashboard</strong> is a simple
            web app to browse and view student information. It fetches sample user data from an
            external API and displays it in a clean, responsive layout.
          </p>
          <p>
            You can view the list of students, open each student’s profile to see details such as
            name, username, email, phone, website, and company. The app remembers the last student
            you visited and supports light and dark themes, with your theme choice saved for your
            next visit.
          </p>
          <p>
            This app is built with React (Vite), Tailwind CSS, React Router DOM, Axios, and
            Context API for a modern, maintainable front-end experience.
          </p>
        </div>
      </div>
    </div>
  );
}
