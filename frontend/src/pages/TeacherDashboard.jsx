import { useNavigate } from "react-router-dom";

function TeacherDashboard() {

  const navigate = useNavigate();

  const userName =
    localStorage.getItem("user_name");

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  const cards = [

    {
      title: "Upload Notes",
      description:
        "Add study material for students",
      route: "/upload-notes",
      icon: "📚"
    },

    {
      title: "View Notes",
      description:
        "Manage uploaded notes",
      route: "/notes",
      icon: "📖"
    },

    {
      title: "Question Bank",
      description:
        "Upload and manage question banks",
      route: "/question-bank",
      icon: "📝"
    },

    {
      title: "Create Quiz",
      description:
        "Create quizzes for students",
      route: "/create-quiz",
      icon: "✏️"
    },

    {
      title: "View Quizzes",
      description:
        "Manage available quizzes",
      route: "/quizzes",
      icon: "📋"
    },

    {
      title: "Student Attempts",
      description:
        "View student performance",
      route: "/teacher-attempts",
      icon: "🎯"
    },

    {
      title: "Analytics",
      description:
        "View platform insights",
      route: "/analytics",
      icon: "📊"
    },

    {
      title: "Leaderboard",
      description:
        "Track top performing students",
      route: "/leaderboard",
      icon: "🏆"
    }

  ];

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto p-8">

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl p-8 shadow-lg mb-8">

          <h1 className="text-4xl font-bold mb-2">
            Teacher Dashboard
          </h1>

          <p className="text-lg opacity-90">
            Welcome {userName}
          </p>

          <p className="mt-3 opacity-80">
            Manage notes, quizzes, analytics,
            and student performance from one place.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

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

export default TeacherDashboard;