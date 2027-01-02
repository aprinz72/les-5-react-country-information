export function regioNaam(region, subregion) {
    if (subregion === "South America") {
        return "SouthAmerica";
    }
    if (region === "Asia") {
     return "Asia"
    }
    if (region === "Europe") {
        return "Europe"
    }
    if (region === "Africa") {
        return "Africa"
    }
    if (region === "Oceania") {
        return "Oceania"
    }
    if (region === "Americas") {
        return "Americas"
    }
    return "Other";
}

