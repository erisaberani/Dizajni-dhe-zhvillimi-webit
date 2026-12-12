const decideBtn=document.getElementById("decideBtn");
const result=document.getElementById("result");
const resultTitle=document.getElementById("resultTitle");
const resultText=document.getElementById("resultText");

decideBtn.addEventListener("click",function(){

    const selectedMood=document.querySelector('input[name="mood"]:checked');
    const selectedCompany=document.querySelector('input[name="company"]:checked');
    

    if(!selectedMood || !selectedCompany){
        alert("Please select your mood and company!");
        return;
    }

    const mood=selectedMood.value;
    const company=selectedCompany.value;

    let destination;

    if(mood==="relaxed" && company==="alone"){
        destination={
            name:"Lake Como", country:"Italy", latitude:46.0167, longitude:9.2667, description:"Enjoy peaceful views,beautiful nature and a relaxing atmosphere.",
            image:"images/LakeComo.jpg"
        };
    }
    else if(mood==="adventure" && company==="friends"){
        destination={
            name:"Iceland",country:"Iceland",latitude:64.9631,longitude:-19.0208,description:"Discover breathtaking landscapes and exciting adventures.",
        image:"images/iceland.jpg"
        };
    }
    else if(mood==="romantic" && company==="partner"){
        destination={
            name:"Santorini",country:"Greece",latitude:36.3932,longitude:25.4615,description:"Enjoy romantic sunsets and unforgettable moments together.",
            image:"images/santorini.jpg"
        };
    }
    else if(mood==="social" && company==="friends"){
        destination={
            name:"Barcelona",country:"Spain",latitude:41.3851,longitude:2.1734,description:"Explore a lively city full of culture,food and fun.",
            image:"images/barcelona.jpg"
        };
    }
    else if(mood==="relaxed" && company==="family"){
        destination={
            name:"Swiss Alps",country:"Switzerland",latitude:46.8182,longitude:8.2275,description:"Spend quality time surronded by beautiful mountain scenery.",
            image:"images/alps.jpg"
        };
    }
    else{
        destination={
            name:"Paris",country:"France",latitude:48.8566,longitude:2.3522,description:"Discover a beautiful destination with something special for everyone.",
            image:"images/paris-cafe.jpg"
        };
    }

    resultTitle.textContent="Your destination is " + destination.name + " ! ";
    resultText.textContent=destination.description;

    localStorage.setItem("selectedDestination",JSON.stringify(destination));
    window.location.href = "map.html";
});