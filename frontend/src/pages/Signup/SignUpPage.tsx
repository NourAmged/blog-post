import Header from "../../components/layout/Header/Header";

import "./SignUpPage.css";

function SignUpPage() {
  return (
    <>
      <Header />
      <div className="signup-container">
        <form className="signup-form" action="POST">
          <h2>Sign Up</h2>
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
          <div>
            <label htmlFor="confirm-password">Confirm Password</label>
            <br />
            <input
              type="text"
              id="confirm-password"
              name="confirm-password"
              required
            />
          </div>
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </>
  );
}

export default SignUpPage;
