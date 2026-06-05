import { useEffect, useState } from "react";
import api from "../services/api";

function QuizResult() {

  const [results, setResults] = useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  const fetchResults = async () => {

    try {

      const response = await api.get(
        "/quiz-attempt/results/1"
      );

      setResults(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Quiz History
      </h1>

      {results.map((result) => (

        <div
          key={result.attempt_id}
          className="border p-4 rounded mb-4"
        >

          <h2 className="text-xl font-bold">
            {result.quiz_title}
          </h2>

          <p>
            Score:
            {" "}
            {result.score}
            {" / "}
            {result.total_questions}
          </p>

        </div>

      ))}

    </div>
  );
}

export default QuizResult;