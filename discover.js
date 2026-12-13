const favoriteButtons= document.querySelectorAll(".favorite-btn");

let favorites=[];

try{
    const storedFavorites=JSON.parse(localStorage.getItem("favorites"));
    favorites=Array.isArray(storedFavorites)?storedFavorites:[];
}catch(error){
    favorites=[];
}

favoriteButtons.forEach(function(button){

    const name=button.dataset.name;

    if(favorites.some(function(place){
        return place.name===name;
    }))
    {
        button.classList.add("active");
        button.textContent="♥";
    }

    button.addEventListener("click", function(){
        const card = button.closest(".destination-card");

        const place={
            name:name,
            image:card.querySelector("img").getAttribute("src")

        };

        const index=favorites.findIndex(function(item) {
            return item.name===name;
        });

        if(index===-1){
            favorites.push(place);
            button.classList.add("active");
            button.textContent="♥";
        }
        else{
            favorites.splice(index, 1);
            button.classList.remove("active");
            button.textContent="♡";
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
    });

});


const exploreSpot=document.getElementById("exploreSpot");
if (exploreSpot){
exploreSpot.addEventListener("click", function(event) {
    event.preventDefault();

    const spot={
        name:"Tropical Garden Café",
        country:"Ubud, Bali, Indonesia",
         latitude: -8.5069,
         longitude: 115.2625,
         description:"A beautiful tropical café surrounded by lush greenery in Bali.",
         image:"images/spotoftheweek.jpg"

    };

    localStorage.setItem("selectedDestination", JSON.stringify(spot));
    window.location.href = "map.html";

});
}