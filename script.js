const products = [

    {
        id: 1,
        name: "Vintage Table Clock",
        category: "vintage",
        price: "₹699",
        description: "A classic vintage-inspired clock for desks, shelves and cozy rooms.",
        image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 799, link: "#" },
            { name: "Flipkart", price: 749, link: "#" },
            { name: "Meesho", price: 699, link: "#" }
        ]
    },

    {
        id: 2,
        name: "Minimal Ceramic Vase",
        category: "room",
        price: "₹499",
        description: "A simple ceramic vase that works beautifully with minimal interiors.",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 599, link: "#" },
            { name: "Flipkart", price: 549, link: "#" },
            { name: "Meesho", price: 499, link: "#" }
        ]
    },

    {
        id: 3,
        name: "Aesthetic Desk Lamp",
        category: "study",
        price: "₹899",
        description: "A soft aesthetic lamp for a cozy study desk or bedroom.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 999, link: "#" },
            { name: "Flipkart", price: 949, link: "#" },
            { name: "Meesho", price: 899, link: "#" }
        ]
    },

    {
        id: 4,
        name: "Retro Sunglasses",
        category: "fashion",
        price: "₹299",
        description: "Retro-inspired sunglasses for a timeless everyday look.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 399, link: "#" },
            { name: "Flipkart", price: 349, link: "#" },
            { name: "Meesho", price: 299, link: "#" }
        ]
    },

    {
        id: 5,
        name: "Retro Camera",
        category: "gadgets",
        price: "₹1,499",
        description: "A vintage-inspired camera aesthetic for photography lovers.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 1599, link: "#" },
            { name: "Flipkart", price: 1499, link: "#" },
            { name: "Meesho", price: 1699, link: "#" }
        ]
    },

    {
        id: 6,
        name: "Blue Study Notebook",
        category: "study",
        price: "₹199",
        description: "A clean notebook for notes, journaling and study planning.",
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 249, link: "#" },
            { name: "Flipkart", price: 229, link: "#" },
            { name: "Meesho", price: 199, link: "#" }
        ]
    },

    {
        id: 7,
        name: "Vintage Wall Mirror",
        category: "vintage",
        price: "₹1,199",
        description: "A decorative mirror with a vintage-inspired aesthetic.",
        image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 1399, link: "#" },
            { name: "Flipkart", price: 1299, link: "#" },
            { name: "Meesho", price: 1199, link: "#" }
        ]
    },

    {
        id: 8,
        name: "Cozy Bedroom Lamp",
        category: "room",
        price: "₹799",
        description: "A warm lamp to create a soft and cozy bedroom atmosphere.",
        image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80",

        stores: [
            { name: "Amazon", price: 899, link: "#" },
            { name: "Flipkart", price: 849, link: "#" },
            { name: "Meesho", price: 799, link: "#" }
        ]
    }

];


const grid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");


/* FIND PRODUCT */

function findProduct(id) {

    return products.find(product => product.id === id);

}


/* DISPLAY PRODUCTS */

function displayProducts(productList) {

    grid.innerHTML = "";

    resultCount.innerText =
        `${productList.length} finds`;


    productList.forEach(product => {

        const cheapestStore =
            [...product.stores]
            .sort((a, b) => a.price - b.price)[0];


        const card =
            document.createElement("article");


        card.className = "product-card";


        card.innerHTML = `

            <div class="image-container">

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    onclick="openProduct(${product.id})"
                >


                <button
                    class="save-button"
                    onclick="saveProduct(event, ${product.id})">

                    ♡

                </button>

            </div>


            <div class="product-info">

                <h3>
                    ${product.name}
                </h3>


                <p>
                    ${product.description}
                </p>


                <div class="price">

                    From ₹${cheapestStore.price}

                </div>


                <div class="best-price">

                    ⭐ Best price:
                    ${cheapestStore.name}

                </div>


                <button
                    class="view-button"
                    onclick="openProduct(${product.id})">

                    Compare prices →

                </button>

            </div>

        `;


        grid.appendChild(card);

    });

}


/* SAVE */

function saveProduct(event, id) {

    event.stopPropagation();

    const button = event.currentTarget;

    button.classList.toggle("saved");


    button.innerHTML =
        button.classList.contains("saved")
        ? "♥"
        : "♡";

}


/* OPEN PRODUCT */

function openProduct(id) {

    const product = findProduct(id);


    if (!product) return;


    document.getElementById("modalImage").src =
        product.image;


    document.getElementById("modalTitle").innerText =
        product.name;


    document.getElementById("modalDescription").innerText =
        product.description;


    const cheapestStore =
        [...product.stores]
        .sort((a, b) => a.price - b.price)[0];


    document.getElementById("modalPrice").innerText =
        `Best price: ₹${cheapestStore.price}`;


    const storeContainer =
        document.querySelector(".modal-shops");


    storeContainer.innerHTML = "";


    product.stores.forEach(store => {

        const button =
            document.createElement("a");


        button.href = store.link;

        button.target = "_blank";

        button.innerHTML =
            `${store.name} · ₹${store.price} ↗`;


        if (store.price === cheapestStore.price) {

            button.classList.add("best-store");

        }


        storeContainer.appendChild(button);

    });


    document
        .getElementById("productModal")
        .classList.add("active");

}


/* CLOSE PRODUCT */

function closeProduct() {

    document
        .getElementById("productModal")
        .classList.remove("active");

}


/* FILTER */

function filterProducts(category) {

    if (category === "all") {

        displayProducts(products);

        return;

    }


    const filteredProducts =
        products.filter(
            product => product.category === category
        );


    displayProducts(filteredProducts);

}


/* SEARCH */

function searchProducts() {

    const query =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();


    if (!query) {

        displayProducts(products);

        return;

    }


    const results =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(query)

            ||

            product.category
                .toLowerCase()
                .includes(query)

            ||

            product.description
                .toLowerCase()
                .includes(query)

        );


    displayProducts(results);

}


/* START */

displayProducts(products);/* SHOP THE LOOK */

function showLook(look) {

    let selectedProducts = [];


    if (look === "vintage-bedroom") {

        selectedProducts = products.filter(product =>
            product.category === "vintage" ||
            product.category === "room"
        );

    }


    if (look === "blue-study") {

        selectedProducts = products.filter(product =>
            product.category === "study"
        );

    }


    if (look === "minimal-room") {

        selectedProducts = products.filter(product =>
            product.category === "room"
        );

    }


    if (look === "cozy-corner") {

        selectedProducts = products.filter(product =>
            product.category === "room" ||
            product.category === "vintage"
        );

    }


    displayProducts(selectedProducts);


    document
        .getElementById("discover")
        .scrollIntoView({
            behavior: "smooth"
        });

}