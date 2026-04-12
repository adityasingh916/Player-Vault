let myInput = document.getElementById('searchBar');

myInput.addEventListener('input', function () {
    let typedLetters = myInput.value.toLowerCase();
    
    if (typedLetters === '') {
        showClothes(clothesList);
    } else {
        let searchResults = [];
        
        for (let i = 0; i < clothesList.length; i++) {
            let nameLower = clothesList[i].name.toLowerCase();
            
            if (nameLower.indexOf(typedLetters) !== -1) {
                searchResults.push(clothesList[i]);
            }
        }
        showClothes(searchResults);
    }
});
