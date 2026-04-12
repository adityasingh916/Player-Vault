let myCategories = [
    { text: "Mens Shoes", numberId: "4209" },
    { text: "Mens T-Shirts", numberId: "3602" },
    { text: "Mens Jeans", numberId: "4208" },
    { text: "Mens Activewear", numberId: "26090" },
    { text: "Mens Accessories", numberId: "4210" },
    { text: "Mens Suits", numberId: "5668" }
];

function makeButtons() {
    let box = document.getElementById('buttonBox');
    
    box.innerHTML = "";
    
    for(let i = 0; i < myCategories.length; i++) {
        let categoryBox = myCategories[i];
        
        let newButton = document.createElement("button");
        newButton.className = "catBtn";
        newButton.innerHTML = categoryBox.text;
        
        newButton.onclick = function() {
            getClothes(categoryBox.numberId, categoryBox.text);
        };
        
        box.appendChild(newButton);
    }
}

function showClothes(arrayToShow) {
    let grid = document.getElementById('clothesGrid');

    if(arrayToShow.length === 0) {
        grid.innerHTML = "<p style='width: 100%; text-align: center;'>No matching clothes!</p>";
        return;
    }

    grid.innerHTML = "";
    
    for(let i = 0; i < arrayToShow.length; i++) {
        let c = arrayToShow[i];
        
        let pictureText = "https://" + c.imageUrl;
        let moneyText = "No Price";
        let numberMoney = 0;

        if (c.price !== undefined && c.price.current !== undefined) {
            moneyText = c.price.current.text;
            numberMoney = c.price.current.value; 
        }

        c.rawMoney = numberMoney;

        let newCard = document.createElement("div");
        newCard.className = "clothesCard";
        
        let newImg = document.createElement("img");
        newImg.src = pictureText;
        newImg.alt = c.name;
        
        let infoBox = document.createElement("div");
        infoBox.className = "clothesInfo";
        
        let titleText = document.createElement("h3");
        titleText.className = "clothesTitle";
        titleText.innerHTML = c.name;
        
        let priceText = document.createElement("p");
        priceText.className = "clothesPrice";
        priceText.innerHTML = moneyText;
        
        let cartBtn = document.createElement("button");
        cartBtn.className = "cartButton";
        cartBtn.innerHTML = "Add to Cart";
        cartBtn.onclick = function() {
            addClick(c.id);
        };
        
        infoBox.appendChild(titleText);
        infoBox.appendChild(priceText);
        infoBox.appendChild(cartBtn);
        
        newCard.appendChild(newImg);
        newCard.appendChild(infoBox);
        
        grid.appendChild(newCard);
    }
}

makeButtons();
getClothes('4209', 'Mens Shoes');
