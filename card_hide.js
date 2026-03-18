function hideCreditCard(cardNumber) {
    return ("************"+ cardNumber.toString().slice(-4));
}

console.log(hideCreditCard(1234567890123456))