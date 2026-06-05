import { useEffect, useState } from "react";
import api from "../services/api";

function TeacherAttempts() {

  const [attempts, setAttempts] =
    useState([]);

  useEffect(() => {

    fetchAttempts();

  }, []);

  const fetchAttempts = async () => {

    try {

      const response = await api.get(
        "/quiz-attempt/all"
      );

      setAttempts(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Student Quiz Attempts
      </h1>

      {attempts.length === 0 ? (

        <p>
          No quiz attempts found.
        </p>

      ) : (

        attempts.map(
          (attempt, index) => (

            <div
              key={index}
              className="border p-4 rounded mb-4 shadow"
            >

              <h2 className="text-xl font-bold">
                {attempt.student_name}
              </h2>

              <p>
                Quiz:
                {" "}
                {attempt.quiz_title}
              </p>

              <p>
                Score:
                {" "}
                {attempt.score}
                {" / "}
                {attempt.total_questions}
              </p>

            </div>

          )
        )

      )}

    </div>

  );
}

export default TeacherAttempts;