const MEAL_SEARCH_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
const menuForm = document.getElementById('search-form');
const searchInput = document.getElementById('search');
const mealList = document.getElementById('meal-list');
const menuStatus = document.getElementById('menu-status');
let activeRequest;

function getSamplePrice(category) {
    if (category === 'Seafood') return 280;
    if (category === 'Chicken') return 220;
    if (['Beef', 'Lamb', 'Pork'].includes(category)) return 250;
    if (category === 'Dessert') return 120;
    return 180;
}

function createMealCard(meal) {
    const card = document.createElement('article');
    card.className = 'card';

    const image = document.createElement('img');
    image.src = meal.strMealThumb;
    image.alt = meal.strMeal;
    image.loading = 'lazy';

    const content = document.createElement('div');
    content.className = 'card-content';

    const category = document.createElement('p');
    category.className = 'card-category';
    category.textContent = meal.strCategory || 'Chef’s pick';

    const title = document.createElement('h2');
    title.textContent = meal.strMeal;

    const price = document.createElement('p');
    price.className = 'card-price';
    price.textContent = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(getSamplePrice(meal.strCategory));

    content.append(category, title, price);
    card.append(image, content);
    return card;
}

function renderMeals(meals) {
    mealList.replaceChildren(...meals.map(createMealCard));
    mealList.setAttribute('aria-busy', 'false');
    menuStatus.textContent = meals.length
        ? `${meals.length} ${meals.length === 1 ? 'dish' : 'dishes'} found.`
        : 'No dishes found. Try another search.';
}

async function loadMeals(query = '') {
    if (activeRequest) {
        activeRequest.abort();
    }

    activeRequest = new AbortController();
    const request = activeRequest;
    mealList.setAttribute('aria-busy', 'true');
    menuStatus.textContent = 'Loading dishes…';

    try {
        const response = await fetch(`${MEAL_SEARCH_URL}${encodeURIComponent(query)}`, {
            signal: request.signal
        });
        if (!response.ok) {
            throw new Error(`Meal search failed with status ${response.status}`);
        }

        const data = await response.json();
        if (request !== activeRequest) return;

        const meals = Array.isArray(data.meals)
            ? data.meals.filter(meal => meal.strMeal && meal.strMealThumb)
            : [];
        renderMeals(meals);
    } catch (error) {
        if (error.name === 'AbortError') return;
        if (request !== activeRequest) return;

        mealList.replaceChildren();
        mealList.setAttribute('aria-busy', 'false');
        menuStatus.textContent = 'Unable to load dishes. Check your connection and try again.';
        console.error('Unable to load menu dishes:', error);
    }
}

function toggleMenu() {
    const menu = document.getElementById('menu');
    const menuButton = document.getElementById('menu-icon');
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';

    menu.style.display = isOpen ? 'none' : 'flex';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
}

menuForm.addEventListener('submit', event => {
    event.preventDefault();
    loadMeals(searchInput.value.trim());
});

loadMeals();
