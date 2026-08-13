
// Initialize cart from localStorage or as an empty array if not present
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to add product to the cart
function addToCart(naame, price) {
    alert('Your Product has been added to your cart!');
    // Add product to cart
    cart.push({ name: naame, price: price });

    // Save the cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Optionally, you can show an alert or update a visual cart indicator
    
}