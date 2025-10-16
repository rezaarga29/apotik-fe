import BerandaAdmin from "../pages/users/BerandaAdmin";
import BerandaUser from "../pages/users/BerandaUser";

function RoleBasedDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.roleId;
  console.log(role);
  if (role === 1) {
    return <BerandaAdmin />;
  } else if (role === 2) {
    return <BerandaUser />;
  }

  return <div>Access Denied</div>;
}

export default RoleBasedDashboard;
