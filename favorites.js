const favoritesList=document.getElementById("favoritesList");
const favoritesCount=document.getElementById("favoritesCount");

let favorites=[];

try{
    const storedFavorites=JSON.parse(localStorage.getItem("favorites"));
    favorites=Array.isArray(storedFavorites)?storedFavorites:[];
}catch(error){
    favorites=[];
}
function displayFavorites(){
    favoritesList.querySelectorAll(".favorite-card").forEach(function(card){
        card.remove();
    });
    favorites.forEach(function(place){
        const card=document.createElement("article");
        card.classList.add("favorite-card","saved-card");

        card.innerHTML= `
            <div class="favorite-image">
                <img src="${place.image}" alt="${place.name}">
                <button class="remove-favorite" type="button">♥</button>
            </div>

            <div class="favorite-info">
                <div>
                    <h3></h3>
                </div>
                <a href="discover.html">View destination →</a>
            </div>
        `;
        card.querySelector("h3").textContent=place.name;
        card.querySelector(".remove-favorite").addEventListener("click",function(){
            favorites=favorites.filter(function(item){
                return item.name !== place.name;
            });
            localStorage.setItem("favorites",JSON.stringify(favorites));
            displayFavorites();
        });
        favoritesList.appendChild(card);
    });
    const totalPlaces=favoritesList.querySelectorAll(".favorite-card").length;

    favoritesCount.textContent=totalPlaces + (totalPlaces === 1 ? " place" : " places");
}
displayFavorites();