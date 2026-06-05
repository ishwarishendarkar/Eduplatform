import { useEffect, useState } from "react";
import api from "../services/api";

function Analytics() {

  const [data, setData] = useState(null);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics = async () => {

    try {

      const response = await api.get(
        "/analytics/dashboard"
      );

      setData(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  if (!data) {

    return (

      <div className="min-h-screen bg-slate-100 flex items-center justify-center">

        <div className="text-2xl font-semibold">
          Loading Analytics...
        </div>

      </div>

    );

  }

  const stats = [

    {
      title: "Total Notes",
      value: data.total_notes,
      icon: "📚"
    },

    {
      title: "Total Quizzes",
      value: data.total_quizzes,
      icon: "📝"
    },

    {
      title: "Quiz Attempts",
      value: data.total_quiz_attempts,
      icon: "🎯"
    },

    {
      title: "Bookmarks",
      value: data.total_bookmarks,
      icon: "🔖"
    },

    {
      title: "Average Score",
      value: data.average_score,
      icon: "📈"
    }

  ];

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto p-8">

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl p-8 shadow-lg mb-8">

          <h1 className="text-4xl font-bold mb-2">
            Analytics Dashboard
          </h1>

          <p className="text-lg opacity-90">
            Monitor learning activity and platform performance.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">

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

              <div className="text-4xl mb-3">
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

        <div className="bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-4">
            🏆 Most Attempted Quiz
          </h2>

          <div className="bg-slate-50 rounded-xl p-6">

            <p className="text-xl font-semibold">
              {data.most_attempted_quiz}
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Analytics;