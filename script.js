let cart = JSON.parse(localStorage.getItem('cart')) || [];
let totalPrice = parseFloat(localStorage.getItem('totalPrice')) || 0;

const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItems = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price'); // optional display

// Add to cart
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productName = button.getAttribute('data-name');
        const productPrice = parseFloat(button.getAttribute('data-price'));

        const existingProduct = cart.find(item => item.name === productName);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }

        totalPrice += productPrice;

        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        localStorage.setItem('totalPrice', totalPrice.toFixed(2));

        updateCardDisplay();
    });
});


// Update cart display
const updateCardDisplay = () => {
    cartItems.innerHTML = '';

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-center bg-amber-100 p-3 rounded-lg mb-2 shadow';

        li.innerHTML = `
            <span class="text-gray-800 font-medium">${item.name} - $${item.price} × ${item.quantity}</span>
            <button class="remove-btn px-4 py-1 bg-red-600 text-white font-semibold rounded-full hover:bg-red-800 transition-all duration-200">
                Remove
            </button>
        `;

        // Remove button functionality
        li.querySelector('.remove-btn').addEventListener('click', () => {
            totalPrice -= item.price * item.quantity;
            cart.splice(index, 1);

            localStorage.setItem('cart', JSON.stringify(cart));
            localStorage.setItem('totalPrice', totalPrice.toFixed(2));

            updateCardDisplay();
        });

        cartItems.appendChild(li);
    });

    // Update total price display (if you have one)
    if (totalPriceElement) {
        totalPriceElement.textContent = `Total: $${totalPrice.toFixed(2)}`;
    }
};

const BuyNow = () => {
    alert(`Purches Sucessfull ! Total price is = ${totalPrice} $`);
};


// Initial render on page load
updateCardDisplay();
