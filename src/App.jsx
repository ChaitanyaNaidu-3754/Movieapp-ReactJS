import { useEffect, useState } from 'react'
 // OMBD API_KEY = 64ce4ce5
import './App.css'
import MovieCard from './MovieCard.jsx'
import SearchIcon from './search.svg'

// const movie1 = {
//     "Title": "Harry Potter and the Deathly Hallows: Part 2",
//     "Year": "2011",
//     "imdbID": "tt1201607",
//     "Type": "movie",
//     "Poster": "https://m.media-amazon.com/images/M/MV5BOTA1Mzc2N2ItZWRiNS00MjQzLTlmZDQtMjU0NmY1YWRkMGQ4XkEyXkFqcGc@._V1_SX300.jpg"
// }

const API_URL  = "http://www.omdbapi.com?apikey=64ce4ce5"

function App() {

  const [movies, setMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  const searchMovies = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`)
    const data = await response.json()

    setMovies(data.Search)  }


  useEffect(() => {
    searchMovies('Harry Potter')
  },[]);


  return (
    <div className="app">
      <h1>KAZNOR</h1>
      
      <div className="search">
        <input 
          placeholder='Search for Movies'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <img 
          src={SearchIcon}
          alt='search'
          onClick={() => searchMovies(searchTerm)}
        />
      </div>

      {movies.length > 0 ? ( 
        <div className="container">
          {movies.map((movie) => (
            <MovieCard movie={movie} />
          ))} 
        </div>
      ) : (
        <div className="empty">
          <h2>No movies found</h2>
        </div>
      )}

      
    </div>
  )
}

export default App

