let clothesList = [];
let myCart = [];
let key = '0d8326307cmsh035932457657b17p1c67c5jsn5f46de700547';
let host = 'asos2.p.rapidapi.com';

async function getClothes(idNumber, word) {
    let textOnScreen = document.getElementById('screenText');
    let grid = document.getElementById('clothesGrid');
    textOnScreen.innerHTML = `Loading ${word}...`;
    grid.innerHTML = ''; 

    let link = `https://asos2.p.rapidapi.com/products/v2/list?store=US&offset=0&limit=30&country=US&currency=USD&categoryId=${idNumber}`;
    
    try {
        let answer = await fetch(link, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': key,
                'x-rapidapi-host': host
            }
        });
        
        let jsonAnswer = await answer.json(); 
        
        if (jsonAnswer.products !== undefined) {
            clothesList = jsonAnswer.products; 
            textOnScreen.innerHTML = `Showing 30 items for ${word}`;
            showClothes(clothesList); 
        } else {
            clothesList = [];
            textOnScreen.innerHTML = `Nothing found for ${word}`;
            showClothes([]);
        }
    } catch (error) {
        textOnScreen.innerHTML = "Error loading clothes from ASOS!";
    }
}
