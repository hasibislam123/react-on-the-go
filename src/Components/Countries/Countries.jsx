import React , {use, useState}  from 'react';
import './Countries.css'
import Country from '../Country/country';


const Countries = ({countriesPromise}) => {
    const [visitadCountry, setVisitedCountry] = useState ([])

    const handlevisitadCountry  = (country) => {
        console.log('handle visited country clickrd', country)
        const newVisitadCountry = [...visitadCountry, country]
        setVisitedCountry(newVisitadCountry)
    }
    const countriesData = use (countriesPromise);
    const countries = (countriesData.countries);
    console.log(countries)
    
    
    return (
        <div className='countries-h1'>
            <h1>You me length In the countries : {countries.length}  </h1>
            <h3>Total country visitad : {visitadCountry.length} </h3>
            <ol>
                {
                    visitadCountry.map (country =>  <li
                    key={country.cca3.cca3}
                    >{country.name.common}
                    </li>)
                }
            </ol>
            <div className='Countries'>
                {
                   countries.map(country => <Country 
                    key={country.cca3.cca3}
                    countryi = {country} 
                    handlevisitadCountry = {handlevisitadCountry}
                    ></Country>)
                }
            </div>
        </div>

        
    );
};

export default Countries; 

