import './App.css';
import axios from "axios";
import {useState} from "react";
import {regioNaam} from "./helpers/regio-naam.js";
import SubmitSearchCountry from "./components/SearchCountry.jsx";
import {roundPopulation} from "./helpers/round-population.js";

function App() {

    const [countries, setCountries] = useState([]);
    const [searchCountry, setSearchCountry] = useState("");
    const [infoSearchCountry, setInfoSearchCountry] = useState([]);


    async function getCountries() {
    const result = await axios.get('https://countries.dev/countries');
    setCountries(result.data.sort((opt1, opt2) => opt1.population - opt2.population));
    console.log(result.data[0].name);
    console.log([...new Set(result.data.map(country => country.region))]);
    console.log(result.data[0]);
    console.log(result.data[0].flags);
}

    async function getCountry() {
        const result = await axios.get(`https://countries.dev/name/${searchCountry}`);
        setInfoSearchCountry(result.data);
        console.log(result.data);
        console.log(result.data[0].capital);
        console.log(result.data[0].population);
    }

    return (
        <main>
            <div className="container-seach">
                <SubmitSearchCountry
                    searchCountry={searchCountry}
                    setSearchCountry={setSearchCountry}
                    getCountry={getCountry}
               />
            </div>
            {infoSearchCountry.length > 0 && (
                <>
                  <p>
                    <img src={infoSearchCountry[0].flags.svg} alt="Vlag" />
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
                                    <img src={countries[0].flags.svg} alt="Vlag" />
                                    {countries[0].name}
                                </li>
                                <p>
                                has a population of {countries[0].population} people.
                                </p>
                            </>
                            )
                        }
                </ul>

            <ul>
                {countries.map(country => (
                    <li className={regioNaam(country.region)} key = {country.alpha3Code} >
                        <img src={country.flags.svg} alt="Vlag" />
                        {country.name}
                    </li>
                ))}
            </ul>
            </div>
        </main>
    )
}

export default App
