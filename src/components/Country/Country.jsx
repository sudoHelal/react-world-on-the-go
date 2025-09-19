import React, { useState } from 'react';
import './Country.css'
const Country = ({country,handleVisitedCountries,handleVisitedFlags}) => {
    // console.log(country.area.area)
    
    const [visited, setVisited] = useState(false);
    const handleVisited = () =>{
        setVisited(!visited);
        handleVisitedCountries(country)
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h1>{country.name.common}</h1>
            <p>Population: {country.population.population}</p>
            <p>Language: {country?.languages?.languages?.eng}</p>
            <p>Capital City: {country.capital.capital}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "big country": "small country"}</p>
            <button onClick={handleVisited}>{visited ? 'visited' : "Not visited"}</button>
            <button onClick={()=>handleVisitedFlags(country?.flags?.flags?.png)}>Visited Flags</button>
        </div>
    );
};

export default Country;