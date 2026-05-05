import { useState } from 'react'

function Home() {
  const [name, setName] = useState('')

  return (
    <div className="page">
      <h2>Home Page</h2>
      <div className="form-container">
        <h3>Form Handling Demo</h3>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="name-input"
        />
        <div className="display-name">
          {name ? (
            <p>Hello, <strong>{name}</strong>!</p>
          ) : (
            <p className="placeholder-text">Your name will appear here...</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home
