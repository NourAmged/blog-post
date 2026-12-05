import LoginBtn from "../../Buttons/loginBtn";
import SignUpBtn from "../../Buttons/sign-upBtn";
import "./Header.css";



function Header() {
  return (
    <>
      <header>
        <h1><a href="/">YouBlog</a></h1>
        <div className="container-log-sign">
          <LoginBtn></LoginBtn>
          <SignUpBtn></SignUpBtn>
        </div>
      </header>
    </>
  );
}

export default Header;
