# Student Dashboard

A React app to browse and view student information with light/dark theme support.

## Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **React Router DOM**
- **Axios**
- **Context API**
- **LocalStorage** (theme + last visited student)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview production build**

   ```bash
   npm run preview
   ```

## Routes

| Route              | Description                    |
|--------------------|--------------------------------|
| `/`                | Home – title and CTA button   |
| `/students`        | List of students (name + email) |
| `/students/:id`    | Student details + last visited |
| `/about`           | About the app                 |

## API

Student data is loaded from:

- **All students:** `https://jsonplaceholder.typicode.com/users`
- **Single student:** `https://jsonplaceholder.typicode.com/users/:id`

## Features

- **Theme:** Light/Dark mode via Context API; preference stored in `localStorage`.
- **Last visited:** Student Details page saves the last viewed student ID in `localStorage` and shows a “Last Visited Student” hint when relevant.
- **Loading & errors:** Loading and error states are handled on Students and Student Details pages.
- **Responsive layout:** Navbar and pages are responsive with Tailwind CSS.

## Project Structure

```
src/
  components/     # Navbar, etc.
  context/        # ThemeContext.jsx
  pages/          # Home, Students, StudentDetails, About
  services/       # api.js
  App.jsx
  main.jsx
  index.css
```

## License

MIT
