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
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={handleSubmit}>
        <div>
          username
          <input {...username.inputProps} name="Username" />
        </div>
        <div>
          password
          <input {...password.inputProps} name="Password" />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  );
};

export default LoginForm;
