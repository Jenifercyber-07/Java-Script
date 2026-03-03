
document.getElementById("coffeeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.querySelector("input[type='text']").value;
    const coffee = document.getElementById("coffeeSelect").value;
    const quantity = document.querySelector("input[type='number']").value;

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    alert("Thank you " + name + "! ☕\nYour order: " 
          + quantity + " " + coffee + "(s) booked successfully!");
});


function addCoffee() {
    const newCoffee = document.getElementById("newCoffee").value;
    const select = document.getElementById("coffeeSelect");

    if (newCoffee === "") {
        alert("Enter coffee name first!");
        return;
    }

    const option = document.createElement("option");
    option.text = newCoffee;
    option.value = newCoffee;

    select.add(option);

    alert(newCoffee + " added to menu!");

    document.getElementById("newCoffee").value = "";
}