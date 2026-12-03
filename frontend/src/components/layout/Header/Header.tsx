import Login from "../../Buttons/login";
import SignUp from "../../Buttons/sign-up";
import "./Header.css";



function Header() {
  return (
    <>
      <header>
        <h1>YouBlog</h1>
        <div className="container-log-sign">
          <Login></Login>
          <SignUp></SignUp>
        </div>
      </header>
    </>
  );
}

export default Header;
