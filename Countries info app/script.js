const dropdown = document.querySelector('.dropdown');
const info = document.querySelector('.info');
const countryName = document.querySelector('.country-name');
const countryCapital = document.querySelector('.country-capital');
const countryPopulation = document.querySelector('.country-population');
const countryCurrency = document.querySelector('.country-currency');
const countryRegion = document.querySelector('.country-region');
const countryFlag = document.querySelector('.country-flag');

const apiCalls = async (url) => {
    const response = await fetch(url);
    const data = await response.json();
    return data; 
}

const populateDropdown = async () => {
    const data = await apiCalls(`https://restcountries.com/v3.1/all?fields=name`);
    
    // Sort countries alphabetically
    data.sort((a, b) => a.name.common.localeCompare(b.name.common));

    data.forEach((country) => {
        const option = document.createElement("option");
        option.value = country.name.common;
        option.text = country.name.common;
        dropdown.appendChild(option);
    });
}

const getCountryData = async (url) => {
    try {
        let data = await apiCalls(url);
        data = data[0];
        
        countryName.innerText = data.name.common;
        countryFlag.src = data.flags.png;
        countryCapital.innerText = data.capital ? data.capital[0] : "N/A";
        countryPopulation.innerText = data.population.toLocaleString(); 
        
       
        if (data.currencies) {
            const currencyKey = Object.keys(data.currencies)[0];
            countryCurrency.innerText = `${data.currencies[currencyKey].name} (${data.currencies[currencyKey].symbol})`;
        } else {
            countryCurrency.innerText = "N/A";
        }
        
        countryRegion.innerText = data.region;
        info.style.display = "block";
    } catch (error) {
        console.error("Error fetching country details:", error);
    }
}

const countrySelected = (e) => {
    const country = e.target.value;
    
    if (country !== "Select") {
        const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(country)}?fullText=true`;
        getCountryData(url);
    } else {
        info.style.display = "none"; 
    }
}

dropdown.addEventListener("change", countrySelected);
document.addEventListener("DOMContentLoaded", populateDropdown);

