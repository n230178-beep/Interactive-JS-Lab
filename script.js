const foodItems = [
    {
        name: "Veg Fried Rice",
        price: 80
    },
    {
        name: "Chicken Biryani",
        price: 150
    },
    {
        name: "Masala Dosa",
        price: 60
    },
    {
        name: "Burger",
        price: 90
    },
    {
        name: "Sandwich",
        price: 50
    },
    {
        name: "Fresh Juice",
        price: 40
    }
];

let cart = [];
function addToCart(index) {

    let item = cart.find(
        product => product.name === foodItems[index].name
    );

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
    if (cart.length === 0) {
        cartArea.innerHTML = "Your cart is empty.";
    }
    cart.forEach((item, index) => {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        cartArea.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong><br>
                    ₹${item.price} × ${item.quantity}
                    = ₹${subtotal}
                </div>

                <div>
                    <button onclick="increaseQuantity(${index})">+</button>
                    <button onclick="decreaseQuantity(${index})">-</button>
                    <button onclick="removeItem(${index})">Remove</button>
                </div>

            </div>
        `;
    });

    let gst = total * 0.05;
    let discount = total * 0.10;
    let finalAmount = total + gst - discount;

    document.getElementById("bill").innerHTML = `
        <h3>Bill Summary</h3>
        Subtotal: ₹${total.toFixed(2)}<br>
        GST (5%): ₹${gst.toFixed(2)}<br>
        Discount (10%): ₹${discount.toFixed(2)}<br>
        <hr>
        <h3>Final Amount: ₹${finalAmount.toFixed(2)}</h3>
    `;
}
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let result = confirm("Do you want to place your order?");

    if (result) {

        alert("Order Placed Successfully!");

        cart = [];

        displayCart();

    } else {
        alert("Order Cancelled!");
    }
}
var app = document.getElementById("typewriter");

var typewriter = new Typewriter(app, {
    loop: true
});

typewriter
    .typeString("Enjoy delicious food at affordable prices.")
    .pauseFor(2000)
    .deleteAll()
    .typeString("Fresh Food | Happy Campus!")
    .pauseFor(2000)
    .deleteAll()
    .start();
particlesJS("particles-js", {

    particles: {

        number: {
            value: 50
        },

        color: {
            value:"#8C79A8"
        },

        shape: {
            type: "star"
        },

        opacity: {
            value: 0.9
        },

        size: {
            value: 6
        },

        line_linked: {
            enable: true,
            distance: 140,
            color: "#6137a0",
            opacity: 0.25,
            width: 1
        },

        move: {
            enable: true,
            speed: 1.5
        }
    }
});
// GSAP FOOD CARD ANIMATION
gsap.from(".food-card", {
    y: 40,
    opacity: 0.5,
    duration:1,
    stagger: 0.15,
    ease: "power2.out"
});
document.addEventListener("mouseover", function(event) {

    let btn = event.target.closest("button, .explore-btn");

    if (btn && !btn.contains(event.relatedTarget)) {
        gsap.to(btn, {
            scale: 1.08,
            duration: 0.25,
            ease: "power1.out"
        });
    }
});

document.addEventListener("mouseout", function(event) {

    let btn = event.target.closest("button, .explore-btn");

    if (btn && !btn.contains(event.relatedTarget)) {
        gsap.to(btn, {
            scale: 1,
            duration: 0.25
        });
    }
});
displayCart();