import { useEffect, useState } from "react";
import api from "../services/api";

function AttemptQuiz() {

  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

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

  const loadQuiz = async (quizId) => {

    try {

      const response = await api.get(
        `/quiz/${quizId}`
      );

      setSelectedQuiz(
        response.data.quiz
      );

      setQuestions(
        response.data.questions
      );

      setAnswers(
        new Array(
          response.data.questions.length
        ).fill("")
      );

      setResult(null);

    } catch (error) {

      console.log(error);

    }
  };

  const updateAnswer = (
    index,
    value
  ) => {

    const updated = [...answers];

    updated[index] = value;

    setAnswers(updated);

  };

  const submitQuiz = async () => {

    const studentId =
      localStorage.getItem("user_id");

    try {

      const response = await api.post(
        `/quiz-attempt/submit?student_id=${studentId}&quiz_id=${selectedQuiz.id}&answers=${answers.join(",")}`
      );

      setResult(
        response.data
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to submit quiz"
      );

    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Attempt Quiz
      </h1>

      {!selectedQuiz && (

        <div>

          {quizzes.map((quiz) => (

            <div
              key={quiz.id}
              className="border p-4 rounded mb-4"
            >

              <h2 className="text-xl font-bold">
                {quiz.title}
              </h2>

              <button
                onClick={() =>
                  loadQuiz(quiz.id)
                }
                className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
              >
                Start Quiz
              </button>

            </div>

          ))}

        </div>

      )}

      {selectedQuiz && (

        <div>

          <h2 className="text-2xl font-bold mb-6">
            {selectedQuiz.title}
          </h2>

          {questions.map(
            (question, index) => (

              <div
                key={question.id}
                className="border p-4 rounded mb-4"
              >

                <p className="font-bold mb-3">
                  Q{index + 1}. {question.question}
                </p>

                <div>

                  <label>

                    <input
                      type="radio"
                      name={`q${index}`}
                      value="A"
                      onChange={() =>
                        updateAnswer(
                          index,
                          "A"
                        )
                      }
                    />

                    {" "}
                    {question.option_a}

                  </label>

                </div>

                <div>

                  <label>

                    <input
                      type="radio"
                      name={`q${index}`}
                      value="B"
                      onChange={() =>
                        updateAnswer(
                          index,
                          "B"
                        )
                      }
                    />

                    {" "}
                    {question.option_b}

                  </label>

                </div>

                <div>

                  <label>

                    <input
                      type="radio"
                      name={`q${index}`}
                      value="C"
                      onChange={() =>
                        updateAnswer(
                          index,
                          "C"
                        )
                      }
                    />

                    {" "}
                    {question.option_c}

                  </label>

                </div>

                <div>

                  <label>

                    <input
                      type="radio"
                      name={`q${index}`}
                      value="D"
                      onChange={() =>
                        updateAnswer(
                          index,
                          "D"
                        )
                      }
                    />

                    {" "}
                    {question.option_d}

                  </label>

                </div>

              </div>

            )
          )}

          <button
            onClick={submitQuiz}
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            Submit Quiz
          </button>

        </div>

      )}

      {result && (

        <div className="mt-8 border p-5 rounded">

          <h2 className="text-2xl font-bold">
            Quiz Result
          </h2>

          <p className="mt-3">

            Score:

            {" "}

            {result.score}

            {" / "}

            {result.total_questions}

          </p>

        </div>

      )}

    </div>
  );
}

export default AttemptQuiz;