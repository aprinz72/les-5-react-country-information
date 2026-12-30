function SubmitSearchCountry(props) {
    const { searchCountry, setSearchCountry, getCountry } = props;

    function handleSubmit(event) {
        event.preventDefault()
        getCountry()
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            value={searchCountry}
            onChange={(e) => setSearchCountry(e.target.value)}
            />
            <button type="submit"   >
                Zoek land
            </button>
        </form>
    )
}

export default SubmitSearchCountry
