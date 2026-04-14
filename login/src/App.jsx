import { useState } from 'react'
import './App.css'

const credentials = {
  username: 'admin',
  password: 'password',
}

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()

    if (username === credentials.username && password === credentials.password) {
      setUser({ name: username })
      setUsername('')
      setPassword('')
      setError('')
      return
    }

    setError('Invalid username or password')
  }

  const handleLogout = () => {
    setUser(null)
    setError('')
  }

  return (
    <main className="login-app">
      <section className="login-card">
        <h1>Simple Login</h1>

        {user ? (
          <div className="logged-in">
            <p>
              Welcome, <strong>{user.name}</strong>!
            </p>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="login-form">
            <label>
              Username
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="admin"
                autoComplete="username"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="password"
                autoComplete="current-password"
              />
            </label>

            <button type="submit">Login</button>
            {error && <p className="error-message">{error}</p>}
          </form>
        )}

        <p className="hint">Use <strong>admin</strong> / <strong>password</strong></p>
      </section>
    </main>
  )
}

export default App
