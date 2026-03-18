const apiURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

async function searchMeals() {
    const query = document.getElementById('searchInput').value;
    const container = document.getElementById('mealContainer');
    
    if (!query) {
        container.innerHTML = '<p class="text-center text-warning">Silakan ketik nama makanan dulu!</p>';
        return;
    }

    container.innerHTML = '<div class="text-center"><div class="spinner-border text-primary" role="status"></div><p>Mencari resep...</p></div>';

    try {
        const response = await fetch(apiURL + query);
        const data = await response.json();

        if (data.meals) {
            displayMeals(data.meals);
        } else {
            container.innerHTML = '<p class="text-center text-danger">Maaf, makanan tidak ditemukan.</p>';
        }
    } catch (error) {
        console.error("Error:", error);
        container.innerHTML = '<p class="text-danger text-center">Gagal menyambung ke API. Cek koneksi Anda.</p>';
    }
}

function displayMeals(meals) {
    const container = document.getElementById('mealContainer');
    container.innerHTML = ""; 

    meals.forEach(meal => {
        const cleanInstructions = meal.strInstructions
            .replace(/'/g, "")
            .replace(/"/g, "")
            .replace(/\r?\n|\r/g, " "); 
        

    container.innerHTML += `
    <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm border-0">
            <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${meal.strMeal}</h5>
                
                <p class="badge badge-kategori mb-3">Kategori: ${meal.strCategory}</p>
                
                <button class="btn btn-warning mt-auto fw-bold text-dark" 
                        onclick="showDetail('${meal.strMeal}', '${meal.strMealThumb}', '${cleanInstructions}')">
                    Lihat Resep Lengkap
                </button>
            </div>
        </div>
    </div>`;
    });
}

function showDetail(title, img, instructions) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalImg').src = img;
    document.getElementById('modalInstructions').innerText = instructions;
    
    const modalElement = document.getElementById('recipeModal');
    const myModal = new bootstrap.Modal(modalElement);
    myModal.show();
}

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    searchMeals();
});

window.onload = () => {
    document.getElementById('searchInput').value = "";
    searchMeals();
};