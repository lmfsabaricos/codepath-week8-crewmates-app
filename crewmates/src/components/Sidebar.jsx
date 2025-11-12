import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/create">Create a Crewmate!</NavLink>
      <NavLink to="/crew">Crewmate Gallery</NavLink>
    </aside>
  );
}
