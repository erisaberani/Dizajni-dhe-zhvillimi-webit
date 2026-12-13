const password= document.getElementById("password");
const confirmPassword=document.getElementById("confirmPassword");
const togglePassword=document.getElementById("togglePassword");

togglePassword.addEventListener("click", function(){
    if(password.type==="password"){
        password.type = "text";
        confirmPassword.type="text";
        togglePassword.textContent="Hide Password";

    }else{
        password.type="password";
        confirmPassword.type="password";
        togglePassword.textContent="Show Password";
    }
});

const registerForm=document.getElementById("registerForm");
registerForm.addEventListener("submit", function(event){
    event.preventDefault();

    const firstName=document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email=document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const country = document.getElementById("country").value;

   if(password.length < 8){
    alert("Password must contain at least 8 characters!");
    return;
   }

   if(!/[0-9]/.test(password)){
    alert("Password must contain at least one uppercase letter!");
    return;
   }

   if(!/[A-Z]/.test(password)){
    alert("Password must contain at least one number!");
        return;
   }
    
   if(password!== confirmPassword){
    alert("Passwords do not match");
    return;
   }
    const user={
        firstName:firstName,
        lastName:lastName,
        email:email,
        password:password,
        country:country
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully!");

    window.location.href="login.html";
});