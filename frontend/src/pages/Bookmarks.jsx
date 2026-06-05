import { useEffect, useState } from "react";
import api from "../services/api";

function Bookmarks() {

  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {

    fetchBookmarks();

  }, []);

  const fetchBookmarks = async () => {

    const userId =
      localStorage.getItem("user_id");

    try {

      const response = await api.get(
        `/bookmarks/${userId}`
      );

      setBookmarks(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const removeBookmark = async (noteId) => {

    const userId =
      localStorage.getItem("user_id");

    const confirmRemove = window.confirm(
      "Remove this bookmark?"
    );

    if (!confirmRemove) return;

    try {

      await api.delete(
        `/bookmarks/?user_id=${userId}&note_id=${noteId}`
      );

      alert(
        "Bookmark removed successfully"
      );

      fetchBookmarks();

    } catch (error) {

      console.log(error);

      alert(
        "Failed to remove bookmark"
      );

    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        My Bookmarks
      </h1>

      {bookmarks.length === 0 ? (

        <p>
          No bookmarks found.
        </p>

      ) : (

        <div className="space-y-4">

          {bookmarks.map((note) => (

            <div
              key={note.id}
              className="border p-4 rounded shadow"
            >

              <h2 className="text-xl font-bold">
                {note.title}
              </h2>

              <p>
                Subject: {note.subject}
              </p>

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
                    removeBookmark(note.id)
                  }
                  className="bg-red-600 text-white px-3 py-2 rounded"
                >
                  ❌ Remove
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Bookmarks;