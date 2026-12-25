
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [apiStatus, setApiStatus] = useState('Checking...')
  const [weatherResources, setWeatherResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeSection, setActiveSection] = useState('home')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedResource, setSelectedResource] = useState(null)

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

  // Check backend connection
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
      description: 'Explore weather data services.',
      icon: '🌤️'
    },
    {
      title: 'CSV Datasets',
      description: 'Find structured CSV data.',
      icon: '📊'
    },
    {
      title: 'JSON Resources',
      description: 'Explore JSON data resources.',
      icon: '📁'
    }
  ]

  // Search resources
  function handleSearch(event) {
    event.preventDefault()
    setSearchTerm(search.trim())
    setSelectedCategory('All')
    setSelectedResource(null)
    setActiveSection('explore')
  }

  // Open a resource category
  function openCategory(category) {
    setSelectedCategory(category)
    setSearch('')
    setSearchTerm('')
    setSelectedResource(null)
    setActiveSection('explore')
  }

  // Filter weather resources
  const filteredResources = weatherResources.filter((resource) => {
    const searchText = [
      resource.name,
      resource.description,
      resource.type,
      resource.access,
      ...(resource.dataFields || []),
      ...(resource.features || [])
    ]
      .join(' ')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')

    const searchQuery = searchTerm
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')

    const matchesSearch = searchText.includes(searchQuery)

    const matchesCategory =
      selectedCategory === 'All' ||
      selectedCategory === 'Weather APIs'

    return matchesSearch && matchesCategory
  })

  return (
    <div className="app">

      {/* Navigation */}

      <nav className="navbar">
        <h2 className="brand">
          DRIP<span>.</span>
        </h2>

        <div className="nav-links">
          <button
            className={activeSection === 'home' ? 'active' : ''}
            onClick={() => {
              setSelectedResource(null)
              setActiveSection('home')
            }}
          >
            Home
          </button>

          <button
            className={activeSection === 'explore' ? 'active' : ''}
            onClick={() => {
              setSelectedResource(null)
              setActiveSection('explore')
            }}
          >
            Explore
          </button>

          <button
            className={activeSection === 'projects' ? 'active' : ''}
            onClick={() => {
              setSelectedResource(null)
              setActiveSection('projects')
            }}
          >
            My Projects
          </button>

          <button
            className="nav-cta"
            onClick={() => {
              setSelectedResource(null)
              setActiveSection('explore')
            }}
          >
            Get Started <span>↗</span>
          </button>
        </div>
      </nav>


      <main className="hero">

        {/* Home Section */}
        {activeSection === 'home' && (
          <section className="home-section">

            <p className="tagline">
              DEVELOPER RESOURCE INTELLIGENCE PLATFORM
            </p>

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

            <h2>Explore Resource Categories</h2>

            <div className="categories">
              {categories.map((category) => (
                <div
                  className="category"
                  key={category.title}
                  onClick={() => openCategory(category.title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      openCategory(category.title)
                    }
                  }}
                >
                  <h3>{category.icon} {category.title}</h3>
                  <p>{category.description}</p>
                  <p>Explore Resources →</p>
                </div>
              ))}
            </div>

          </section>
        )}

        {/* Explore Section */}
        {activeSection === 'explore' && (
          <section className="explore-section">

            <p className="tagline">RESOURCE DISCOVERY</p>

            <h1>Explore Resources</h1>

            <p className="description">
              Discover developer APIs and datasets for your projects.
            </p>

            <form className="search-box" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search weather APIs or data fields..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <button type="submit">Search</button>
            </form>

            <div className="categories">
              <button onClick={() => {
                setSelectedCategory('All')
                setSelectedResource(null)
              }}>
                All Resources
              </button>

              <button onClick={() => {
                setSelectedCategory('Weather APIs')
                setSelectedResource(null)
              }}>
                Weather APIs
              </button>

              <button onClick={() => {
                setSelectedCategory('CSV Datasets')
                setSelectedResource(null)
              }}>
                CSV Datasets
              </button>

              <button onClick={() => {
                setSelectedCategory('JSON Resources')
                setSelectedResource(null)
              }}>
                JSON Resources
              </button>
            </div>

            {/* Resource Details View */}
            {selectedResource ? (

              <div className="category">

                <button onClick={() => setSelectedResource(null)}>
                  ← Back to Resources
                </button>

                <h2>{selectedResource.name}</h2>

                <p>{selectedResource.description}</p>

                <p>
                  <strong>Type:</strong> {selectedResource.type}
                </p>

                <h3>Available Data Fields</h3>

                <ul>
                  {selectedResource.dataFields.map((field) => (
                    <li key={field}>{field}</li>
                  ))}
                </ul>

                <h3>Features</h3>

                <ul>
                  {(selectedResource.features || []).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <p>
                  <strong>Access:</strong> {selectedResource.access}
                </p>

                <p>
                  <a href={selectedResource.website} target="_blank" rel="noreferrer">
                    Visit Official Website
                  </a>
                </p>

                <p>
                  <a href={selectedResource.documentation} target="_blank" rel="noreferrer">
                    View Documentation
                  </a>
                </p>

              </div>

            ) : (

              <>
                <h2>
                  {selectedCategory === 'All'
                    ? 'Available Resources'
                    : selectedCategory}
                </h2>

                {loading && <p>Loading resources...</p>}

                {error && <p>{error}</p>}

                {!loading && !error &&
                  selectedCategory !== 'CSV Datasets' &&
                  selectedCategory !== 'JSON Resources' && (
                    <div className="categories">

                      {filteredResources.map((resource) => (
                        <div className="category" key={resource.id}>

                          <h3>{resource.name}</h3>

                          <p>{resource.description}</p>

                          <p>
                            <strong>Type:</strong> {resource.type}
                          </p>

                          <button
                            onClick={() => setSelectedResource(resource)}
                          >
                            View Details
                          </button>

                        </div>
                      ))}

                      {filteredResources.length === 0 && (
                        <p>No matching resources found.</p>
                      )}

                    </div>
                  )}

                {!loading && !error &&
                  (selectedCategory === 'CSV Datasets' ||
                    selectedCategory === 'JSON Resources') && (
                    <p>
                      {selectedCategory} resources are coming soon.
                    </p>
                  )}
              </>
            )}

          </section>
        )}

        {/* My Projects Section */}
        {activeSection === 'projects' && (
          <section className="projects-section">

            <p className="tagline">YOUR WORKSPACE</p>

            <h1>My Projects</h1>

            <p className="description">
              Manage your project requirements and selected resources.
            </p>

            <p>Project management feature is coming soon.</p>

          </section>
        )}

        {/* Backend Status */}
        <p className="api-status">
          Backend Status: {apiStatus}
        </p>

      </main>

      <footer>
        DRIP © 2026 | Developer Resource Intelligence Platform
      </footer>

    </div>
  )
}

export default App
