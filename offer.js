function* cashbackOffers() {
    yield "10% cashback";
    yield "20% cashback";
    yield "50% cashback";
    yield "Try again";
    return "No more offers";
}

let offers = cashbackOffers();

console.log(offers.next().value); // 10% cashback
console.log(offers.next().value); // 20% cashback
console.log(offers.next().value); // 50% cashback
console.log(offers.next().value); // Try again
console.log(offers.next().value); // No more offers
console.log(offers.next().value); // undefined (finished)