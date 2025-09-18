import React , {use}  from 'react';
import './Countries.css'
import Country from '../Country/country';


const Countries = ({countriesPromise}) => {
    const countriesData = use (countriesPromise);
    const countries = (countriesData.countries);
    console.log(countries)
    
    
    return (
        <div className='countries-h1'>
            <h1>In the countries : {countries.length}  </h1>
            <div className='Countries'>
                {
                   countries.map(country => <Country 
                    key={country.cca3.cca3}
                    countryi = {country} ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries; 

