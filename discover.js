const favoriteButtons= document.querySelectorAll(".favorite-btn");

let favorites=JSON.parse(localStorage.getItem("favorites")) || [];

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