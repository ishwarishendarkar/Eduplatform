import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ViewQuizzes() {

  const [quizzes, setQuizzes] = useState([]);

  const navigate = useNavigate();

  const role =
    localStorage.getItem("role");

  useEffect(() => {

    fetchQuizzes();

  }, []);

  const fetchQuizzes = async () => {

    try {

      const response = await api.get(
        "/quiz"
      );

      setQuizzes(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const startQuiz = (quizId) => {

    navigate(
      `/attempt-quiz?quizId=${quizId}`
    );

  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">

        {role === "teacher"
          ? "All Quizzes"
          : "Available Quizzes"}

      </h1>

      {quizzes.length === 0 ? (

        <p>
          No quizzes found.
        </p>

      ) : (

        quizzes.map((quiz) => (

          <div
            key={quiz.id}
            className="border p-4 rounded mb-4 shadow"
          >

            <h2 className="text-xl font-bold">
              {quiz.title}
            </h2>

            <p>
              Quiz ID: {quiz.id}
            </p>

            {role === "student" && (

              <button
                onClick={() =>
                  startQuiz(quiz.id)
                }
                className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
              >
                Start Quiz
              </button>

            )}

          </div>

        ))

      )}

    </div>
  );
}

export default ViewQuizzes;