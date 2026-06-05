import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

import UploadNotes from "./pages/UploadNotes";
import ViewNotes from "./pages/ViewNotes";

import Bookmarks from "./pages/Bookmarks";

import QuestionBank from "./pages/QuestionBank";

import CreateQuiz from "./pages/CreateQuiz";
import ViewQuizzes from "./pages/ViewQuizzes";
import AttemptQuiz from "./pages/AttemptQuiz";
import QuizResult from "./pages/QuizResult";
import TeacherAttempts from "./pages/TeacherAttempts";
import Analytics from "./pages/Analytics";

import Leaderboard from "./pages/Leaderboard";
import StudentProgress from "./pages/StudentProgress";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/upload-notes"
          element={<UploadNotes />}
        />

        <Route
          path="/notes"
          element={<ViewNotes />}
        />

        <Route
          path="/bookmarks"
          element={<Bookmarks />}
        />

        <Route
          path="/question-bank"
          element={<QuestionBank />}
        />

        <Route
          path="/create-quiz"
          element={<CreateQuiz />}
        />

        <Route
          path="/quizzes"
          element={<ViewQuizzes />}
        />

        <Route
          path="/attempt-quiz"
          element={<AttemptQuiz />}
        />

        <Route
          path="/quiz-results"
          element={<QuizResult />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />

        <Route
          path="/leaderboard"
          element={<Leaderboard />}
        />

        <Route
          path="/student-progress"
          element={<StudentProgress />}
        />
        <Route
          path="/teacher-attempts"
          element={<TeacherAttempts />}
        />
      </Routes>

    </BrowserRouter>

  );
}

export default App;