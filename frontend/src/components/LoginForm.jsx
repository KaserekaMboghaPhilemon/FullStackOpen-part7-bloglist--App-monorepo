import useField from '../hooks/useField';

const LoginForm = ({ onLogin }) => {
  const username = useField('text');
  const password = useField('password');

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin(username.value, password.value);
    username.reset();
    password.reset();
  };

  return (
    <div className="auth-card">
      <h2 className="auth-heading">Log in to application</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="username">
            username
          </label>
          <input
            {...username.inputProps}
            id="username"
            className="login-input"
            name="Username"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="password">
            password
          </label>
          <input
            {...password.inputProps}
            id="password"
            className="login-input"
            name="Password"
          />
        </div>
        <button type="submit" className="login-button">
          login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
