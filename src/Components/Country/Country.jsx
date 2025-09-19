

import React, { useState } from 'react';
import './Country.css';

const Country = ({ countryi, handlevisitadCountry }) => {
  const [visited, setVisited] = useState(false);
  
  const handleVisited = () => {
    setVisited(!visited); // toggle true/false
    handlevisitadCountry(countryi)
    console.log("button Click");
  };

  return (
    <div className={` Card ${visited && 'country-visited'}`}>
            <img className='card-img' src= {countryi.flags.flags.png} alt= "" />
            <h2>Name : {countryi.name.common}</h2>
            <p>population : {countryi.population.population}</p>
            <p>Area : {countryi.area.area} {countryi.area.area > 30000 ? "Big Country" : "Small Country"} </p>
            <button onClick={handleVisited}>
                {visited ?  'Visited' : 'Not Visited'}
            </button>
        </div>
  );
};

export default Country;









