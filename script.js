const recipes = [
    {
        title: "Creamy Pasta",
        img: "images/creamy pasta.jpg",
        desc: "A delicious creamy garlic pasta with Italian herbs.",
        steps: `
            1. Boil pasta until al dente.<br>
            2. In a pan, sauté garlic and onions in butter.<br>
            3. Add cream, salt, herbs and simmer.<br>
            4. Mix pasta into the sauce.<br>
            5. Garnish with parsley and cheese.`
    },
    {
        title: "Veg Burger",
        img: "images/veg burger.jpg",
        desc: "Crispy veggie patty loaded with cheese and veggies.",
        steps: `
            1. Toast burger buns.<br>
            2. Fry or air-fry the veg patty.<br>
            3. Add lettuce, cheese slice, tomato.<br>
            4. Place patty and top bun.<br>
            5. Serve with fries.`
    },
    {
        title: "Chocolate Cake",
        img: "images/chocolate cake.jpg",
        desc: "Moist chocolate cake topped with rich frosting.",
        steps: `
            1. Mix flour, sugar, cocoa powder.<br>
            2. Add eggs, milk, butter.<br>
            3. Bake for 30 mins at 180°C.<br>
            4. Apply chocolate frosting.<br>
            5. Decorate and serve.`
    }
];

const container = document.querySelector('.recipes-container');

recipes.forEach((item, index) => {
    container.innerHTML += `
        <div class="card">
            <img src="${item.img}">
            <h3>${item.title}</h3>
            <button onclick="showPopup(${index})">Show Recipe</button>
        </div>
    `;
});

function showPopup(index) {
    document.getElementById("popup-title").innerText = recipes[index].title;
    document.getElementById("popup-img").src = recipes[index].img;
    document.getElementById("popup-desc").innerText = recipes[index].desc;
    document.getElementById("popup-steps").innerHTML = recipes[index].steps;

    document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("popup").classList.add("hidden");
}