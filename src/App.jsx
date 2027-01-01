import './App.css';
import axios from "axios";
import {useState} from "react";
import {regioNaam} from "./helpers/regio-naam.js";
import SubmitSearchCountry from "./components/SearchCountry.jsx";
import {roundPopulation} from "./helpers/round-population.js";
import worldMap from "./assets/world_map.png";

function App() {

    const [countries, setCountries] = useState([]);
    const [searchCountry, setSearchCountry] = useState("");
    const [infoSearchCountry, setInfoSearchCountry] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");


    async function getCountries() {
    const result = await axios.get('https://countries.dev/countries');
    setCountries(result.data.sort((opt1, opt2) => opt1.population - opt2.population));
    console.log(result.data[0].name);
    console.log([...new Set(result.data.map(country => country.region))]);
    console.log(result.data[0]);
    console.log(result.data[0].flags);
}

    async function getCountry() {
        try {
        const result = await axios.get(`https://countries.dev/name/${searchCountry}`);
        setInfoSearchCountry(result.data);
        setErrorMessage("")
        console.log(result.data);
        console.log(result.data[0].capital);
        console.log(result.data[0].population);
        setSearchCountry("")
        }
        catch (error) {
            setInfoSearchCountry([]);
            setErrorMessage(`${searchCountry} bestaat niet. Probeer het opnieuw`);
            }
    }

    return (
        <main>
            <div className="header">
            <img
                className= "world-map"
                src={worldMap}
                alt="World Map"
            />
            <h1 className="title">World Regions</h1>
            </div>
            <div className="container-seach">
                <SubmitSearchCountry
                    searchCountry={searchCountry}
                    setSearchCountry={setSearchCountry}
                    getCountry={getCountry}
               />
            </div>

            {
                errorMessage && (
                    <p>{errorMessage}</p>
                )
            }

            {infoSearchCountry.length > 0 && (
                <>
                  <p>
                    <img
                        className="country-flag"
                        src={infoSearchCountry[0].flags.svg} alt="Vlag" />
                        {infoSearchCountry[0].name} is situated in {infoSearchCountry[0].subregion}
                        and the capital is {infoSearchCountry[0].capital}
                </p>
                    <p>
                        It has a population of {roundPopulation(infoSearchCountry[0].population)} million people and it borders with {infoSearchCountry[0].borders.length} neighboring countries.
                    </p>
                </>
            )}
            <div className="container-countries">
            <button onClick = {getCountries}>
                Toon alle landen
                </button>
                <ul>
                        {countries.length > 0 && (
                            <>
                                <li className={regioNaam(countries[0].region)}>
                                    <img
                                        className="country-flag"
                                        src={countries[0].flags.svg} alt="Vlag" />
                                    {countries[0].name}
                                </li>
                                <p>
                                has a population of {countries[0].population} people.
                                </p>
                            </>
                            )
                        }
                   </ul>

            <ul className="all-countries">
                {countries.map(country => (
                    <li className={regioNaam(country.region)} key = {country.alpha3Code} >
                        <img
                            className="country-flag"
                            src={country.flags.svg} alt="Vlag" />
                        {country.name}
                    </li>
                ))}
            </ul>
            </div>
        </main>
    )
}

export default App
