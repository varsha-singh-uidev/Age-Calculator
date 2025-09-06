let input = document.querySelector(".input");
let display = document.querySelector(".display");
let button = document.querySelector(".button");
let reset_btn = document.querySelector(".button2");

let age;
let user_year;
let user_month;
let current_month;
let current_year;

input.addEventListener("input", function() {
    let userDate = new Date(input.value);//user input
    user_year = userDate.getFullYear();
    user_month = userDate.getMonth() + 1;
    
    let currentDate = new Date(); //current date
    current_year = currentDate.getFullYear();
    current_month = currentDate.getMonth() + 1;

    // Reset border once input is valid
    input.style.border = "1px solid var(--border-col)";
    input.style.boxShadow = "none";
});

button.addEventListener("click", function() {
    if(!(user_year))
    {
        display.textContent = "Please enter your date of birth first";
        input.value = "";
        input.style.border = "1px solid red";
        input.style.boxShadow = "rgba(100, 100, 111, 0.2) 2px 7px 25px 1px";
        button.style.cursor = "not-allowed";
        button.style.opacity = "0.5";
        return;
    }
    if(user_year > current_year){
        display.textContent = "Please Enter a past year";
        input.value = "";
        input.style.border = "1px solid red";
        input.style.boxShadow = "rgba(100, 100, 111, 0.2) 2px 7px 25px 1px";
        button.style.cursor = "not-allowed";
        button.style.opacity = "0.5";
        return;
    } 
    else{
        if(current_month >= user_month){
            age = current_year - user_year;
            display.textContent = `You are ${age} year old`;
        }
        else{
            age = current_year - user_year;
            age -= 1;
            display.textContent = `You are ${age} year old`;
        }
    }
    user_month = null;
    user_year = null;
    current_year = null;
    current_month = null;
});

reset_btn.addEventListener("click", function() {
    display.textContent = "Your age is 21 years old";
    input.style.border = "1px solid var(--border-col)";
    input.style.boxShadow = "none";
    button.style.cursor = "pointer";
    button.style.opacity = "1";
});

