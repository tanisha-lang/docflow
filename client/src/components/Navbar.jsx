import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow">
      <h1 className="text-2xl font-bold">📄 DocFlow</h1>

      <Link
        to="/"
        className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100"
      >
        Dashboard
      </Link>
    </nav>
  );
};

export default Navbar;