const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit",function(event){
    event.preventDefault();

    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value;

    let savedUser=null;

    try{
        savedUser=JSON.parse(localStorage.getItem("user"));
    }catch(error){
        savedUser=null;
    }

    if(email === ""  || password === "" ){
        alert("Please fill in all fields!");
        return;
    }

    if(savedUser === null){
        alert("Please register first!")
        return;
    }

    if(email === savedUser.email && password === savedUser.password){
        alert("Login successful!");
        window.location.href = "index.html";
    }else{
        alert("Incorrect email or password!")
    }
});