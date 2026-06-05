import { useState } from "react";
import api from "../services/api";

function CreateQuiz() {

  const [title, setTitle] = useState("");

  const [questions, setQuestions] = useState([
    {
      question: "",
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
      correct_answer: ""
    }
  ]);

  const addQuestionBlock = () => {

    setQuestions([
      ...questions,
      {
        question: "",
        option_a: "",
        option_b: "",
        option_c: "",
        option_d: "",
        correct_answer: ""
      }
    ]);

  };

  const removeQuestionBlock = (index) => {

    const updated = [...questions];

    updated.splice(index, 1);

    setQuestions(updated);

  };

  const updateQuestion = (
    index,
    field,
    value
  ) => {

    const updated = [...questions];

    updated[index][field] = value;

    setQuestions(updated);

  };

  const createCompleteQuiz = async () => {

    const teacherId =
      localStorage.getItem("user_id");

    try {

      const quizResponse = await api.post(
        `/quiz/create?title=${title}&teacher_id=${teacherId}`
      );

      const quizId =
        quizResponse.data.quiz_id;

      for (const q of questions) {

        await api.post(
          `/quiz/${quizId}/question`
          + `?question=${encodeURIComponent(q.question)}`
          + `&option_a=${encodeURIComponent(q.option_a)}`
          + `&option_b=${encodeURIComponent(q.option_b)}`
          + `&option_c=${encodeURIComponent(q.option_c)}`
          + `&option_d=${encodeURIComponent(q.option_d)}`
          + `&correct_answer=${q.correct_answer}`
        );

      }

      alert(
        "Quiz Created Successfully"
      );

      setTitle("");

      setQuestions([
        {
          question: "",
          option_a: "",
          option_b: "",
          option_c: "",
          option_d: "",
          correct_answer: ""
        }
      ]);

    } catch (error) {

      console.log(error);

      alert(
        "Failed to create quiz"
      );

    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Create Quiz
      </h1>

      <input
        type="text"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="border p-2 w-full mb-6"
      />

      {questions.map((q, index) => (

        <div
          key={index}
          className="border rounded p-5 mb-6"
        >

          <h2 className="font-bold text-xl mb-4">
            Question {index + 1}
          </h2>

          <input
            type="text"
            placeholder="Question"
            value={q.question}
            onChange={(e) =>
              updateQuestion(
                index,
                "question",
                e.target.value
              )
            }
            className="border p-2 w-full mb-3"
          />

          <input
            type="text"
            placeholder="Option A"
            value={q.option_a}
            onChange={(e) =>
              updateQuestion(
                index,
                "option_a",
                e.target.value
              )
            }
            className="border p-2 w-full mb-3"
          />

          <input
            type="text"
            placeholder="Option B"
            value={q.option_b}
            onChange={(e) =>
              updateQuestion(
                index,
                "option_b",
                e.target.value
              )
            }
            className="border p-2 w-full mb-3"
          />

          <input
            type="text"
            placeholder="Option C"
            value={q.option_c}
            onChange={(e) =>
              updateQuestion(
                index,
                "option_c",
                e.target.value
              )
            }
            className="border p-2 w-full mb-3"
          />

          <input
            type="text"
            placeholder="Option D"
            value={q.option_d}
            onChange={(e) =>
              updateQuestion(
                index,
                "option_d",
                e.target.value
              )
            }
            className="border p-2 w-full mb-3"
          />

          <input
            type="text"
            placeholder="Correct Answer (A/B/C/D)"
            value={q.correct_answer}
            onChange={(e) =>
              updateQuestion(
                index,
                "correct_answer",
                e.target.value
              )
            }
            className="border p-2 w-full mb-3"
          />

          {questions.length > 1 && (

            <button
              onClick={() =>
                removeQuestionBlock(index)
              }
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Remove Question
            </button>

          )}

        </div>

      ))}

      <div className="flex gap-4">

        <button
          onClick={addQuestionBlock}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Another Question
        </button>

        <button
          onClick={createCompleteQuiz}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Create Complete Quiz
        </button>

      </div>

    </div>
  );
}

export default CreateQuiz;