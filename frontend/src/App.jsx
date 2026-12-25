
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [apiStatus, setApiStatus] = useState('Checking...')
  const [weatherResources, setWeatherResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch weather resources
  useEffect(() => {
    fetch('http://localhost:5000/api/weather')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch weather resources')
        }
        return response.json()
      })
      .then((data) => {
        setWeatherResources(data.data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // Connect React with backend
  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.message)
      })
      .catch(() => {
        setApiStatus('Backend connection failed')
      })
  }, [])

  const categories = [
    {
      title: 'Weather APIs',
      description: 'Explore weather data services.'
    },
    {
      title: 'CSV Datasets',
      description: 'Find structured CSV data.'
    },
    {
      title: 'JSON Resources',
      description: 'Explore JSON data resources.'
    }
  ]

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleSearch(event) {
    event.preventDefault()
    setSearchTerm(search.trim())
  }

  return (
    <div className="app">

      <nav className="navbar">
        <h2>DRIP<span>.</span></h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">About</a>
          <button>Get Started</button>
        </div>
      </nav>

      <main className="hero">

        <p className="tagline">DEVELOPER RESOURCE PLATFORM</p>

        <h1>
          Find the right resources
          <br />
          for your next project.
        </h1>

        <p className="description">
          Discover APIs and datasets, compare their structure,
          and find resources that match your project requirements.
        </p>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search APIs, datasets or resources..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        <div className="categories">
          {filteredCategories.map((category) => (
            <div className="category" key={category.title}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p className="no-results">
              No matching resources found.
            </p>
          )}
        </div>

        <p className="api-status">
          Backend Status: {apiStatus}
        </p>

        <section className="weather-section">

          <h2>Available Weather APIs</h2>

          {loading && <p>Loading weather resources...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && (
            <div className="categories">

              {weatherResources.map((resource) => (
                <div className="category" key={resource.id}>

                  <h3>{resource.name}</h3>

                  <p>{resource.description}</p>

                  <p>
                    <strong>Type:</strong> {resource.type}
                  </p>

                  <p><strong>Available Fields:</strong></p>

                  <ul>
                    {resource.dataFields.map((field) => (
                      <li key={field}>{field}</li>
                    ))}
                  </ul>

                  <p>
                    <strong>Website:</strong>{' '}
                    <a
                      href={resource.website}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit Website
                    </a>
                  </p>

                  <p>
                    <strong>Documentation:</strong>{' '}
                    <a
                      href={resource.documentation}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Documentation
                    </a>
                  </p>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

      <footer>
        DRIP © 2026 | Developer Resource Intelligence Platform
      </footer>

    </div>
  )
}

export default App
