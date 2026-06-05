import { useNavigate } from "react-router-dom";

function StudentDashboard() {

  const navigate = useNavigate();

  const userName =
    localStorage.getItem("user_name");

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  const cards = [

    {
      title: "View Notes",
      description:
        "Access all learning materials",
      route: "/notes",
      icon: "📚"
    },

    {
      title: "My Bookmarks",
      description:
        "View your saved notes",
      route: "/bookmarks",
      icon: "🔖"
    },

    {
      title: "Attempt Quiz",
      description:
        "Take quizzes and test knowledge",
      route: "/quizzes",
      icon: "✍️"
    },

    {
      title: "Quiz Results",
      description:
        "View your quiz performance",
      route: "/quiz-results",
      icon: "📋"
    },

    {
      title: "My Progress",
      description:
        "Track learning progress",
      route: "/student-progress",
      icon: "📈"
    },

    {
      title: "Leaderboard",
      description:
        "See top performers",
      route: "/leaderboard",
      icon: "🏆"
    }

  ];

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto p-8">

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-3xl p-8 shadow-lg mb-8">

          <h1 className="text-4xl font-bold mb-2">
            Student Dashboard
          </h1>

          <p className="text-lg opacity-90">
            Welcome {userName}
          </p>

          <p className="mt-3 opacity-80">
            Learn smarter with AI-powered notes,
            quizzes, progress tracking and
            personalized learning tools.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {cards.map((card) => (

            <div
              key={card.title}
              onClick={() =>
                navigate(card.route)
              }
              className="
                bg-white
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
                cursor-pointer
                p-6
              "
            >

              <div className="text-4xl mb-4">
                {card.icon}
              </div>

              <h2 className="text-xl font-bold mb-2">
                {card.title}
              </h2>

              <p className="text-gray-600">
                {card.description}
              </p>

            </div>

          ))}

        </div>

        <div className="mt-10">

          <button
            onClick={logout}
            className="
              bg-red-600
              hover:bg-red-700
              text-white
              px-6
              py-3
              rounded-xl
              shadow
            "
          >
            Logout
          </button>

        </div>

      </div>

    </div>

  );
}

export default StudentDashboard;