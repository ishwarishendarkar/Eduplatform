import { useEffect, useState } from "react";
import api from "../services/api";

function StudentProgress() {

  const [progress, setProgress] =
    useState(null);

  useEffect(() => {

    fetchProgress();

  }, []);

  const fetchProgress = async () => {

    const studentId =
      localStorage.getItem("user_id");

    try {

      const response = await api.get(
        `/student-progress/${studentId}`
      );

      setProgress(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  if (!progress) {

    return (

      <div className="min-h-screen bg-slate-100 flex items-center justify-center">

        <div className="text-2xl font-semibold">
          Loading Progress...
        </div>

      </div>

    );

  }

  const stats = [

    {
      title: "Total Attempts",
      value: progress.total_attempts,
      icon: "🎯"
    },

    {
      title: "Average Score",
      value: progress.average_score,
      icon: "📈"
    },

    {
      title: "Highest Score",
      value: progress.highest_score,
      icon: "🏆"
    },

    {
      title: "Latest Score",
      value: progress.latest_score,
      icon: "⚡"
    }

  ];

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-6xl mx-auto p-8">

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-3xl p-8 shadow-lg mb-8">

          <h1 className="text-4xl font-bold mb-2">
            📈 My Progress
          </h1>

          <p className="text-lg opacity-90">
            Track your quiz performance and learning journey.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat) => (

            <div
              key={stat.title}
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

              <div className="text-4xl mb-4">
                {stat.icon}
              </div>

              <h2 className="text-gray-500 text-sm mb-2">
                {stat.title}
              </h2>

              <p className="text-3xl font-bold">
                {stat.value}
              </p>

            </div>

          ))}

        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-4">
            Performance Summary
          </h2>

          <p className="text-gray-600 leading-7">

            You have attempted
            {" "}
            <span className="font-bold">
              {progress.total_attempts}
            </span>
            {" "}
            quizzes.

            Your highest score is
            {" "}
            <span className="font-bold">
              {progress.highest_score}
            </span>
            {" "}
            and your current average score is
            {" "}
            <span className="font-bold">
              {progress.average_score}
            </span>.

          </p>

        </div>

      </div>

    </div>

  );
}

export default StudentProgress;