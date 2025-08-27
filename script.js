document.addEventListener('DOMContentLoaded', () => {
    const countriesContainer = document.getElementById('countries-container');
    const detailsContainer = document.getElementById('details-container');
    let allCountriesData = []; 

    
    async function fetchAllCountries() {
        try {
            const response = await fetch("https://restcountries.com/v3.1/name/a");
            if (!response.ok) {
                
                console.log("error");
                
            }
            else{
                allCountriesData = await response.json();
                displayCountries(allCountriesData);
            }
            
        } catch (error) {
            console.error("Error fetching data:", error);
            countriesContainer.innerHTML = '<p>Failed to load countries. Please try again later.</p>';
        }
    }

    function displayCountries(countries) {
       
        countries.map(country => {
            const countryCard = document.createElement('div');
            countryCard.className = 'country-card';
            
            
            countryCard.innerHTML = `
                <img src="${country.flags.svg}" alt="Flag of ${country.name.common}">
                <h3>${country.name.common}</h3>
            `;
            
            countryCard.addEventListener('click', () => showCountryDetails(country.name.common));
            countriesContainer.appendChild(countryCard);
        });
    }

    
    function showCountryDetails(countryName) {
        
        const selectedCountry = allCountriesData.find(c => c.name.common === countryName);
        
        if (selectedCountry) {
            detailsContainer.innerHTML = `
                <div class="details-card">
                    <img src="${selectedCountry.flags.svg}" alt="Flag of ${selectedCountry.name.common}">
                    <h2>${selectedCountry.name.common}</h2>
                    <p><strong>Capital:</strong> ${selectedCountry.capital?.[0] || 'N/A'}</p>
                    <p><strong>Region:</strong> ${selectedCountry.region || 'N/A'}</p>
                    <p><strong>Population:</strong> ${selectedCountry.population || 'N/A'}</p>
                    <button id="close-details">Close</button>
                </div>
            `;
            detailsContainer.style.display = 'block'; 
            document.getElementById('close-details').addEventListener('click', () => {
                detailsContainer.style.display = 'none'; 
            });
        }
    }

    
    fetchAllCountries();
});
