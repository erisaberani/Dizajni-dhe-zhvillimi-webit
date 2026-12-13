let savedDestination=null;

try{
    savedDestination=JSON.parse(localStorage.getItem("selectedDestination"));
}catch(error){
    savedDestination=null;
}


const recommendedPlace=document.querySelector(".recommended-place");

if(savedDestination){

    const placeImage=document.createElement("img");
    placeImage.src=savedDestination.image;
    placeImage.alt=savedDestination.name;

    const placeInfo=document.createElement("div");
    placeInfo.classList.add("place-info");

    const placeTitle=document.createElement("h3");
    placeTitle.textContent=savedDestination.name + " , " + savedDestination.country;

    const placeDescription = document.createElement("p");
    placeDescription.textContent = savedDestination.description;

    const locationIcon = document.createElement("p");
    locationIcon.textContent = "📍 " + savedDestination.country;

    placeInfo.appendChild(placeTitle);
    placeInfo.appendChild(placeDescription);
    placeInfo.appendChild(locationIcon);

    recommendedPlace.appendChild(placeImage);
    recommendedPlace.appendChild(placeInfo);


}else{
    const message= document.createElement("p");
    message.textContent="You don't have a recommended destination yet. Visit Decide For Me to find one!";

    const decideLink=document.createElement("a");
    decideLink.href="decide.html";
    decideLink.textContent="Find My Destination";

    recommendedPlace.appendChild(message);
    recommendedPlace.appendChild(decideLink);


    
}

const map=L.map("map").setView([46.0 , 20.0], 4);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" , {
    attribution: '&copy; OpenStreetMap contributors'

}).addTo(map);

if(savedDestination){
    const latitude=savedDestination.latitude;
    const longitude=savedDestination.longitude;

    map.setView([latitude, longitude] , 8);

    L.marker([latitude, longitude])
    .addTo(map)
    .bindPopup(
        "<b>" + savedDestination.name + "</b> <br>" + 
        savedDestination.country
    )
    .openPopup();
}