import React, { useEffect, useRef, useState } from 'react'
import './TittleCards.css'
import cards_data from '../../assets/cards/cards_data'
import { Link } from 'react-router-dom'


const TittleCards = ({tittle, category}) => {
const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiOWNlMTMxNmQ3NmU0MmQ4ZmRkYzllZGNlN2IyYjVhZiIsIm5iZiI6MTc2NDE3ODEwOC45Mjk5OTk4LCJzdWIiOiI2OTI3MzhiYzE1MmM0Y2M5ZjQzMGNlYjIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Aj8hTT1LJmre20Smi8kNv2D-cwYZ7LtClnj0sGjcO9g'
  }
};

const handleWheel = (event) => {
  event.preventDefault;
  cardsRef.current.scrollLeft += event.deltaY;
}

useEffect(()=>{

fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(response => response.json())
  .then(response => setApiData(response.results))
  .catch(err => console.error(err));

cardsRef.current.addEventListener('wheel', handleWheel);
}, [])

  return (
    <div className="tittle-card-container">
<div classname='tittle-cards'>
      <h2>{tittle?tittle:"Melanjutkan Nonton Film"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+ card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
    </div>

  )
};
    
    
import './TittleCards.css'

export default TittleCards
