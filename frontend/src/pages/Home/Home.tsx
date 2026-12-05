import Header from "../../components/layout/Header/Header";
import Navbar from "../../components/layout/Navbar/Navbar";
import Sidebar from "../../components/layout/Sidebar/Sidebar";
import "./Home.css";

function Home() {
  return (
    <>
      <Header></Header>
      <div className="navbar-sidebar-container">
        <Navbar></Navbar>
        <Sidebar></Sidebar>
      </div>
    </>
  );
}

export default Home;
