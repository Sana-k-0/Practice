function deliveryCharges(amount) {
    if(amount < 5000) {
        console.log(amount +200);
    } else {
        console.log(amount)
    }
}

deliveryCharges(1500);

function applycoupen(totalPrice, code) {
    if( code === "SAVE15") {
        let finalPrice = totalPrice - (totalPrice*15/100);
        console.log("Discount code applied")
        console.log("Final Price: " + finalPrice)
    } else {
        console.log("Invalid discount code")
    }
}

applycoupen(5000, "SAVE15");