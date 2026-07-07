const count = document.getElementById("count");

const plus = document.getElementById("plus");

const minus = document.getElementById("minus");

const reset = document.getElementById("reset");

let counter = 0;

// Increase
plus.addEventListener("click", function(){

    counter++;

    count.textContent = counter;

});

// Decrease
minus.addEventListener("click", function(){

    counter--;

    count.textContent = counter;

});

// Reset
reset.addEventListener("click", function(){

    counter = 0;

    count.textContent = counter;

});

// Keyboard Support
document.addEventListener("keydown", function(event){

    if(event.key === "ArrowUp"){

        counter++;

    }

    else if(event.key === "ArrowDown"){

        counter--;

    }

    count.textContent = counter;

});