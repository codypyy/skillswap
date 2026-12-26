const calculatePrice = (price, quantity) => {
    return price * quantity;
};

console.log(calculatePrice(100, 2));
console.log(calculatePrice("hello", 2));