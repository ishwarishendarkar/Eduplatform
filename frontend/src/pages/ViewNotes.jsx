import { useEffect, useState } from "react";
import api from "../services/api";

function ViewNotes() {

  const [notes, setNotes] = useState([]);
  const [summary, setSummary] = useState("");
  const [quiz, setQuiz] = useState("");
  const [questionPaper, setQuestionPaper] = useState("");
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {

    try {

      const response = await api.get(
        "/notes/"
      );

      setNotes(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const searchNotes = async () => {

    if (!search.trim()) {

      fetchNotes();
      return;

    }

    try {

      const response = await api.get(
        `/notes/search/?query=${search}`
      );

      setNotes(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const filterBySubject = async (subject) => {

    if (!subject) {

      fetchNotes();
      return;

    }

    try {

      const response = await api.get(
        `/notes/subject/?subject=${subject}`
      );

      setNotes(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const bookmarkNote = async (noteId) => {

  const userId =
    localStorage.getItem("user_id");

  try {

    const response = await api.post(
      `/bookmarks/?user_id=${userId}&note_id=${noteId}`
    );

    alert(response.data.message);

  } catch (error) {

  alert(
    JSON.stringify(
      error.response?.data,
      null,
      2
    )
  );

}
  };

  const generateSummary = async (id) => {

    try {

      const response = await api.get(
        `/ai/summary/${id}`
      );

      setSummary(
        response.data.summary
      );

      setQuiz("");
      setQuestionPaper("");

    } catch (error) {

      console.log(error);

    }
  };

  const generateQuiz = async (id) => {

    try {

      const response = await api.get(
        `/ai/quiz/${id}`
      );

      setQuiz(
        response.data.quiz
      );

      setSummary("");
      setQuestionPaper("");

    } catch (error) {

      console.log(error);

    }
  };

  const generateQuestionPaper = async (id) => {

    try {

      const response = await api.get(
        `/ai/question-paper/${id}`
      );

      setQuestionPaper(
        response.data.question_paper
      );

      setSummary("");
      setQuiz("");

    } catch (error) {

      console.log(error);

    }
  };

  const editNote = async (note) => {

    const newTitle = prompt(
      "Enter new title",
      note.title
    );

    if (!newTitle) return;

    const newSubject = prompt(
      "Enter new subject",
      note.subject
    );

    if (!newSubject) return;

    try {

      const formData = new FormData();

      formData.append(
        "title",
        newTitle
      );

      formData.append(
        "subject",
        newSubject
      );

      await api.put(
        `/notes/${note.id}`,
        formData
      );

      alert(
        "Note updated successfully"
      );

      fetchNotes();

    } catch (error) {

      console.log(error);

      alert(
        "Failed to update note"
      );

    }
  };
  const downloadSummaryPDF = async () => {
  try {
    const response = await api.post(
      "/ai/download-summary-pdf",
      {
        content: summary
      },
      {
        responseType: "blob"
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link =
      document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "AI_Summary.pdf"
    );

    document.body.appendChild(link);

    link.click();

  } catch (error) {

    console.log(error);

  }
};


const downloadQuizPDF = async () => {

  try {

    const response = await api.post(
      "/ai/download-quiz-pdf",
      {
        content: quiz
      },
      {
        responseType: "blob"
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link =
      document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "AI_Quiz.pdf"
    );

    document.body.appendChild(link);

    link.click();

  } catch (error) {

    console.log(error);

  }
};


const downloadQuestionPaperPDF = async () => {

  try {

    const response = await api.post(
      "/ai/download-question-paper-pdf",
      {
        content: questionPaper
      },
      {
        responseType: "blob"
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link =
      document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "AI_Question_Paper.pdf"
    );

    document.body.appendChild(link);

    link.click();

  } catch (error) {

    console.log(error);

  }
};
  const deleteNote = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(
        `/notes/${id}`
      );

      alert(
        "Note deleted successfully"
      );

      fetchNotes();

    } catch (error) {

      console.log(error);

      alert(
        "Failed to delete note"
      );

    }
  };

  return (
    <div className="p-10">

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl p-8 shadow-lg mb-8">

         <h1 className="text-4xl font-bold mb-2">
            Notes Library
         </h1>

         <p className="opacity-90">
            Manage notes, generate AI content and study smarter.
         </p>

      </div>

      <div className="mb-6 flex gap-3">

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border p-2 rounded w-80"
        />

        <button
          onClick={searchNotes}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>

        <button
          onClick={fetchNotes}
          className="bg-gray-600 text-white px-4 rounded"
        >
          Reset
        </button>

      </div>

      <div className="mb-6">

        <select
          value={selectedSubject}
          onChange={(e) => {

            setSelectedSubject(
              e.target.value
            );

            filterBySubject(
              e.target.value
            );

          }}
          className="border p-2 rounded"
        >

          <option value="">
            All Subjects
          </option>

          <option value="DBMS">
            DBMS
          </option>

          <option value="Java">
            Java
          </option>

          <option value="Python">
            Python
          </option>

          <option value="OS">
            OS
          </option>

        </select>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {notes.map((note) => (

          <div
            key={note.id}
            className="
              bg-white
              rounded-2xl
              shadow-md
              hover:shadow-xl
              transition-all
              duration-300
              p-6
            "
          >

            <h2 className="text-xl font-bold">
  {note.title}
</h2>

<p className="text-sm text-gray-500 mt-1">
  Note ID: {note.id}
</p>

<div className="mt-2">
  <span
    className="
      bg-indigo-100
      text-indigo-700
      px-3
      py-1
      rounded-full
      text-sm
      font-medium
    "
  >
    {note.subject}
  </span>
</div>
          
            

            <div className="mt-4 flex gap-3 flex-wrap">

              <a
                href={note.file_url}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 text-white px-3 py-2 rounded"
              >
                View
              </a>

              <a
                href={note.file_url}
                download
                className="bg-green-600 text-white px-3 py-2 rounded"
              >
                Download
              </a>

              <button
                onClick={() =>
                  generateSummary(note.id)
                }
                className="bg-purple-600 text-white px-3 py-2 rounded"
              >
                Generate Summary
              </button>

              <button
                onClick={() =>
                  generateQuiz(note.id)
                }
                className="bg-orange-600 text-white px-3 py-2 rounded"
              >
                Generate Quiz
              </button>

              <button
                onClick={() =>
                  generateQuestionPaper(note.id)
                }
                className="bg-indigo-600 text-white px-3 py-2 rounded"
              >
                Generate Question Paper
              </button>

              <button
                onClick={() =>
                  bookmarkNote(note.id)
                }
                className="bg-pink-600 text-white px-3 py-2 rounded"
              >
                ⭐ Bookmark
              </button>

              <button
                onClick={() =>
                  editNote(note)
                }
                className="bg-yellow-600 text-white px-3 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteNote(note.id)
                }
                className="bg-red-600 text-white px-3 py-2 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

      {summary && (

        <div className="mt-10 bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-4">
            AI Summary
          </h2>

          <pre className="whitespace-pre-wrap">
            {summary}
          </pre>
          <button
            onClick={downloadSummaryPDF}
            className="bg-green-600 text-white px-4 py-2 rounded mt-4"
          >
          📄 Download Summary PDF
          </button>
        </div>

      )}

      {quiz && (

        <div className="mt-10 bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-4">
            AI Quiz
          </h2>

          <pre className="whitespace-pre-wrap">
            {quiz}
          </pre>
          <button
            onClick={downloadQuizPDF}
            className="bg-green-600 text-white px-4 py-2 rounded mt-4"
          >
          📄 Download Quiz PDF
          </button>
        </div>

      )}

      {questionPaper && (

        <div className="mt-10 bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-4">
            AI Question Paper
          </h2>

          <pre className="whitespace-pre-wrap">
            {questionPaper}
          </pre>
          <button
            onClick={downloadQuestionPaperPDF}
            className="bg-green-600 text-white px-4 py-2 rounded mt-4"
          >
          📄 Download Question Paper PDF
          </button>
        </div>

      )}

    </div>
  );
}

export default ViewNotes;