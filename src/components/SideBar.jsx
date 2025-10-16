import { Sidebar, Menu, MenuItem, useProSidebar } from "react-pro-sidebar";
import { Link } from "react-router-dom";

function MySidebar() {
  const { collapseSidebar } = useProSidebar();

  return (
    <Sidebar>
      <Menu>
        <MenuItem onClick={() => collapseSidebar()}>Toggle</MenuItem>
        <MenuItem component={<Link to="/user/dashboard" />}>Dashboard</MenuItem>
        <MenuItem component={<Link to="/user/transaksi" />}>Transaksi</MenuItem>
        <MenuItem component={<Link to="/user/obat" />}>Obat</MenuItem>
      </Menu>
    </Sidebar>
  );
}

export default MySidebar;
