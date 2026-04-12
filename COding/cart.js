window.addClick = function(idOfClothes) {
    let pickedClothes = null;
    
    for(let i=0; i < clothesList.length; i++) {
        if(clothesList[i].id === idOfClothes) {
            pickedClothes = clothesList[i];
            break; 
        }
    }

    if (pickedClothes !== null) {
        let isHere = false;
        
        for(let j=0; j < myCart.length; j++) {
            if(myCart[j].id === idOfClothes) {
                isHere = true;
                break;
            }
        }

        if (isHere === true) {
            alert("This is already in your cart!");
        } else {
            myCart.push(pickedClothes);
            document.getElementById('cartNumber').innerHTML = myCart.length;
            calculateMoney();
        }
    }
};

function calculateMoney() {
    let moneySum = 0;
    
    for(let i=0; i < myCart.length; i++) {
        moneySum = moneySum + myCart[i].rawMoney;
    }
    
    document.getElementById('moneyTotal').innerHTML = ` | Total: $${Math.round(moneySum)}`;
}
