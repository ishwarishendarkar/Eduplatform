import { useState } from "react";
import api from "../services/api";

function UploadNotes() {

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const teacherId =
      localStorage.getItem("user_id");

    const formData = new FormData();

    formData.append(
      "title",
      title
    );

    formData.append(
      "subject",
      subject
    );

    formData.append(
      "teacher_id",
      teacherId
    );

    formData.append(
      "file",
      file
    );

    try {

      const response = await api.post(
        "/notes/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        response.data.message
      );

      setTitle("");
      setSubject("");
      setFile(null);

    } catch (error) {

      console.log(
        "UPLOAD ERROR:",
        error
      );

      if (error.response) {

        console.log(
          "Response Data:",
          error.response.data
        );

        console.log(
          "Status:",
          error.response.status
        );

        alert(
          JSON.stringify(
            error.response.data
          )
        );

      } else {

        alert(
          error.message
        );

      }

    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Upload Notes
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          placeholder="Title"
          className="border p-2 w-96"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          required
        />

        <br />

        <input
          type="text"
          placeholder="Subject"
          className="border p-2 w-96"
          value={subject}
          onChange={(e) =>
            setSubject(
              e.target.value
            )
          }
          required
        />

        <br />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setFile(
              e.target.files[0]
            )
          }
          required
        />

        <br />

        <button
          className="bg-blue-600 text-white p-2 rounded"
        >
          Upload PDF
        </button>

      </form>

    </div>
  );
}

export default UploadNotes;