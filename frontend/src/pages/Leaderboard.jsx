import { useEffect, useState } from "react";
import api from "../services/api";

function Leaderboard() {

  const [leaders, setLeaders] = useState([]);

  useEffect(() => {

    fetchLeaderboard();

  }, []);

  const fetchLeaderboard = async () => {

    try {

      const response = await api.get(
        "/leaderboard"
      );

      setLeaders(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const getRankStyle = (rank) => {

    if (rank === 1) {
      return "bg-yellow-100 border-yellow-400";
    }

    if (rank === 2) {
      return "bg-gray-100 border-gray-400";
    }

    if (rank === 3) {
      return "bg-orange-100 border-orange-400";
    }

    return "bg-white border-slate-200";
  };

  const getMedal = (rank) => {

    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";

    return "🏅";
  };

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-6xl mx-auto p-8">

        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-3xl p-8 shadow-lg mb-8">

          <h1 className="text-4xl font-bold mb-2">
            🏆 Leaderboard
          </h1>

          <p className="text-lg opacity-90">
            Top Performing Students
          </p>

        </div>

        <div className="space-y-5">

          {leaders.map((student) => (

            <div
              key={student.student_id}
              className={`
                ${getRankStyle(student.rank)}
                border-2
                rounded-2xl
                p-6
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
              `}
            >

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div>

                  <h2 className="text-2xl font-bold mb-2">

                    {getMedal(student.rank)}
                    {" "}
                    Rank #{student.rank}

                  </h2>

                  <p className="text-lg">

                    👤 {student.student_name}

                  </p>

                </div>

                <div className="flex gap-6">

                  <div className="bg-white rounded-xl px-5 py-3 shadow">

                    <p className="text-sm text-gray-500">
                      Best Score
                    </p>

                    <p className="text-2xl font-bold">
                      {student.best_score}
                    </p>

                  </div>

                  <div className="bg-white rounded-xl px-5 py-3 shadow">

                    <p className="text-sm text-gray-500">
                      Attempts
                    </p>

                    <p className="text-2xl font-bold">
                      {student.attempts}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default Leaderboard;