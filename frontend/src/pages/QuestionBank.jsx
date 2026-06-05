import { useEffect, useState } from "react";
import api from "../services/api";

function QuestionBank() {

  const [file, setFile] = useState(null);
  const [banks, setBanks] = useState([]);
  const [paper, setPaper] = useState("");

  useEffect(() => {

    fetchBanks();

  }, []);

  const fetchBanks = async () => {

    try {

      const response = await api.get(
        "/question-paper/banks"
      );

      setBanks(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const uploadQuestionBank = async () => {

    if (!file) {

      alert(
        "Please select a PDF"
      );

      return;
    }

    try {

      const formData = new FormData();

      formData.append(
        "file",
        file
      );

      await api.post(
        "/question-paper/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      alert(
        "Question Bank Uploaded"
      );

      fetchBanks();

      setFile(null);

    } catch (error) {

      console.log(error);

      alert(
        "Upload failed"
      );

    }
  };

  const generatePaper = async (
    filename
  ) => {

    try {

      const response = await api.get(
        `/question-paper/generate/${filename}`
      );

      setPaper(
        response.data.question_paper
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Question Bank Management
      </h1>

      <div className="border p-5 rounded mb-8">

        <h2 className="text-xl font-bold mb-4">
          Upload Question Bank
        </h2>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setFile(
              e.target.files[0]
            )
          }
          className="mb-4"
        />

        <br />

        <button
          onClick={uploadQuestionBank}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Upload
        </button>

      </div>

      <div className="border p-5 rounded mb-8">

        <h2 className="text-xl font-bold mb-4">
          Uploaded Question Banks
        </h2>

        {banks.map((bank) => (

          <div
            key={bank}
            className="flex justify-between border p-3 mb-2 rounded"
          >

            <span>
              {bank}
            </span>

            <button
              onClick={() =>
                generatePaper(bank)
              }
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Generate Paper
            </button>

          </div>

        ))}

      </div>

      {paper && (

        <div className="border p-5 rounded">

          <h2 className="text-2xl font-bold mb-4">
            Generated Question Paper
          </h2>

          <pre className="whitespace-pre-wrap">
            {paper}
          </pre>

        </div>

      )}

    </div>
  );
}

export default QuestionBank;