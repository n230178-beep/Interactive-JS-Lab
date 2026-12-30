const canteenName = "Campus Canteen";
let cartItems = 0;
var foodItem = "Veg Fried Rice";

function exploreVariables() {

    console.log("Canteen Name:", canteenName);
    console.log("Food Item:", foodItem);
    console.log("Cart Items:", cartItems);
    let globalMessage = "Welcome to Campus Canteen";

    function displayMessage() {
        console.log(globalMessage);
        let total = 500;
        console.log("Total Bill:", total);
        function innerFunction() {
            console.log("Lexical Scope:", total);
        }

        innerFunction();
    }

    displayMessage();
    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("Discount:", discount);
        console.log("GST:", gst);
    }

    alert("Check the Console for Variable Scope!");
}

function calculateTotal(price, quantity) {
    return price * quantity;
}

function functionDeclaration() {
    let result = calculateTotal(100, 2);
    document.getElementById("functionOutput").innerText =
        "Function Declaration: Total = ₹" + result;
}

const calculateGST = function(amount) {
    return amount * 0.05;
};

function functionExpression() {
    let result = calculateGST(500);
    document.getElementById("functionOutput").innerText =
        "Function Expression: GST = ₹" + result;
}

const calculateDiscount = (amount) => amount * 0.10;

function arrowFunction() {
    let result = calculateDiscount(500);
    document.getElementById("functionOutput").innerText =
        "Arrow Function: Discount = ₹" + result;
}
function anonymousFunction() {
    document.getElementById("functionOutput").innerText =
        "Anonymous Function: Button Clicked!";
}

// IIFE
function initializeApp() {
    (function() {
        document.getElementById("functionOutput").innerText =
            "IIFE: Application Initialized!";
    })();
}
const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("eventOutput").innerText =
        "Mouse Click Event Executed!";
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.backgroundColor = "green";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.backgroundColor = "#e97825";
});

// Keyboard Events
document.getElementById("keyboardInput")
.addEventListener("keyup", function(event) {
    document.getElementById("eventOutput").innerText =
        "Key Pressed: " + event.key;
});

const cartBtn = document.getElementById("cartBtn");

function sampleCartEvent() {
    document.getElementById("triggerOutput").innerText =
        "Sample Item Added Successfully!";
}

cartBtn.addEventListener("click", sampleCartEvent);
function autoAddItem() {
    cartBtn.click();
}
function removeEvent() {
    cartBtn.removeEventListener("click", sampleCartEvent);

    document.getElementById("triggerOutput").innerText =
        "Event Listener Removed!";
}
document.getElementById("cartItems")
.addEventListener("cartUpdated", function() {
    console.log("Custom Cart Event Executed!");
});
function generateCustomEvent() {
    const event = new Event("cartUpdated");

    document.getElementById("cartItems").dispatchEvent(event);

    document.getElementById("triggerOutput").innerText =
        "Custom Event Generated!";
}

function showAlert() {
    alert("Welcome to Campus Canteen!");
}
function confirmOrder() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        alert("Order Confirmed!");
    } else {
        alert("Order Cancelled!");
    }
}

// Prompt
function enterName() {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("customerOutput").innerText =
            "Welcome, " + customerName + "!";
    }
}
const foodItems = [
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Masala Dosa", price: 60 },
    { name: "Sandwich", price: 50 },
    { name: "Fresh Juice", price: 40 }
];

let cart = [];
function displayMenu() {

    let menu = document.getElementById("foodMenu");

    menu.innerHTML = "";

    foodItems.forEach((item, index) => {

        menu.innerHTML += `
            <div class="food-card">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>

                <button onclick="addToCart(${index})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}
function addToCart(index) {

    let item = cart.find(product => product.name === foodItems[index].name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: foodItems[index].name,
            price: foodItems[index].price,
            quantity: 1
        });
    }

    displayCart();
}
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}
function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }

    displayCart();
}
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
function displayCart() {

    let cartArea = document.getElementById("cartItems");

    cartArea.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        cartArea.innerHTML += `
            <div>
                ${item.name} |
                ₹${item.price} × ${item.quantity}
                = ₹${subtotal}

                <button onclick="increaseQuantity(${index})">+</button>

                <button onclick="decreaseQuantity(${index})">-</button>

                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });
    let gst = calculateGST(total);
    let discount = calculateDiscount(total);
    let finalAmount = total + gst - discount;

    document.getElementById("bill").innerHTML = `
        <h3>Bill Summary</h3>
        Subtotal: ₹${total}<br>
        GST (5%): ₹${gst.toFixed(2)}<br>
        Discount (10%): ₹${discount.toFixed(2)}<br>
        <hr>
        <h3>Final Amount: ₹${finalAmount.toFixed(2)}</h3>
    `;

    cartItems = cart.length;
    document.getElementById("cartItems")
    .dispatchEvent(new Event("cartUpdated"));
}
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid name.");
        return;
    }

    let result = confirm(
        "Hello " + customerName +
        ", do you want to confirm your order?"
    );

    if (result) {

        alert("Order Placed Successfully! Thank you, " + customerName);

        cart = [];

        displayCart();

    } else {
        alert("Order Cancelled!");
    }
}
(function() {
    displayMenu();
    console.log("Campus Canteen Application Initialized!");
})();