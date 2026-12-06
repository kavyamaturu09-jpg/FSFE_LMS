const loadButton = document.getElementById("load-btn");
const restaurantSection = document.getElementById("restaurant-list");

async function loadRestaurants() {
  try {
    const response = await fetch("restaurants.json");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const restaurants = await response.json();

    restaurantSection.innerHTML = "";

    restaurants.forEach((restaurant) => {
      const card = document.createElement("div");
      card.className = "card";

      const name = document.createElement("h3");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      category.innerHTML = `<strong>Category:</strong> ${restaurant.category}`;

      const location = document.createElement("p");
      location.innerHTML = `<strong>Location:</strong> ${restaurant.location}`;

      card.appendChild(name);
      card.appendChild(category);
      card.appendChild(location);

      restaurantSection.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to load restaurants:", error);
    restaurantSection.innerHTML = `<p class="error">Error loading restaurant details: ${error.message}</p>`;
  }
}

loadButton.addEventListener("click", loadRestaurants);