const LoginForm = ({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onLogin,
}) => (
  <div>
    <h2>Log in to application</h2>
    <form onSubmit={onLogin}>
      <div>
        username
        <input
          type="text"
          value={username}
          name="Username"
          onChange={onUsernameChange}
        />
      </div>
      <div>
        password
        <input
          type="password"
          value={password}
          name="Password"
          onChange={onPasswordChange}
        />
      </div>
      <button type="submit">login</button>
    </form>
  </div>
);

export default LoginForm;
