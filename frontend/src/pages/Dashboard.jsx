import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";

function Dashboard() {

  const role = localStorage.getItem("role");

  if (role === "teacher") {
    return <TeacherDashboard />;
  }

  return <StudentDashboard />;
}

export default Dashboard;