let mySortDropdown = document.getElementById('sortDropdown');

mySortDropdown.addEventListener('change', function() {
    let choice = mySortDropdown.value;
    let sortedClothes = [];
    
    for(let i = 0; i < clothesList.length; i++) {
        sortedClothes.push(clothesList[i]);
    }
    
    if (choice === 'low') {
        sortedClothes.sort(function(itemA, itemB) {
            if (itemA.rawMoney < itemB.rawMoney) {
                return -1;
            } else if (itemA.rawMoney > itemB.rawMoney) {
                return 1;
            } else {
                return 0;
            }
        });
        showClothes(sortedClothes);
        
    } else if (choice === 'high') {
        sortedClothes.sort(function(itemA, itemB) {
            if (itemA.rawMoney > itemB.rawMoney) {
                return -1;
            } else if (itemA.rawMoney < itemB.rawMoney) {
                return 1;
            } else {
                return 0;
            }
        });
        showClothes(sortedClothes);
        
    } else {
        showClothes(clothesList);
    }
});
