
const apiURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

async function searchMeals() {
    const query = document.getElementById('searchInput').value;
    const container = document.getElementById('mealContainer');
    
    container.innerHTML = '<p class="text-center">Sedang mencari...</p>';

    try {
        const response = await fetch(apiURL + query);
        const data = await response.json();

        displayMeals(data.meals);
    } catch (error) {
        console.error("Gagal mengambil data:", error);
        container.innerHTML = '<p class="text-danger">Terjadi kesalahan saat mengambil data.</p>';
    }
}

function displayMeals(meals) {
    const container = document.getElementById('mealContainer');
    container.innerHTML = ""; 

    if (!meals) {
        container.innerHTML = '<p class="text-center">Makanan tidak ditemukan.</p>';
        return;
    }

    meals.forEach(meal => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                    <div class="card-body">
                        <h5 class="card-title">${meal.strMeal}</h5>
                        <p class="card-text">Kategori: ${meal.strCategory}</p>
                        <button class="btn btn-outline-info btn-sm" onclick="alert('Instruksi: ${meal.strInstructions.substring(0, 100)}...')">
                            Lihat Detail
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

window.onload = () => {
    document.getElementById('searchInput').value = "Seafood";
    searchMeals();
};