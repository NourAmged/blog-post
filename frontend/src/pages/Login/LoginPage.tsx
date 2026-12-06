import Header from "../../components/layout/Header/Header";
import "./LoginPage.css";

function LoginPage() {
  return (
    <>
      <Header></Header>
      <div className="login-container">
        <form className="login-form" action="POST">
          <h2>Login</h2>
          <div>
            <label htmlFor="username">Username</label>
            <br />
            <input type="text" id="username" name="username" required />
            <br />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <br />
            <input type="text" id="password" name="password" required />
          </div>
          <button type="submit">Login</button>
        </form>
      </div>
    </>
  );
}

export default LoginPage;
