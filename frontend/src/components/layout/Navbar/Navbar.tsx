import Sidebar from "../Sidebar/Sidebar";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav>
        <p>All Articles</p>
        <p>Latest Articles</p>
        <Sidebar></Sidebar>
      </nav>
    </>
  );
}

export default Navbar;
