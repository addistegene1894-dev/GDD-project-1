function checkBudget() {

    // Ask user for inputs
    let budget = Number(prompt("Enter your total budget:"));
    let price = Number(prompt("Enter the item price:"));
    let savings = Number(prompt("Enter your savings (optional, enter 0 if none):"));

    let totalMoney = budget + savings;

    if (totalMoney >= price) {
        alert(" You can afford this item! Go ahead and buy it!");
    } 
    else {
        alert(" oopps!! You cannot afford this item right now. Save more money!");
    }

   
}
