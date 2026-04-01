const productGrid = document.getElementById('product-grid');

const url = 'https://apidojo-hm-hennes-mauritz-v1.p.rapidapi.com/products/v2/list?country=us&lang=en&page=1&pageSize=30&sort=RELEVANCE&categoryId=ladies_all&pageId=%2Fladies%2Fshop-by-product%2Fview-all';

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '0d8326307cmsh035932457657b17p1c67c5jsn5f46de700547',
        'x-rapidapi-host': 'apidojo-hm-hennes-mauritz-v1.p.rapidapi.com',
        'Content-Type': 'application/json'
    }
};

async function fetchApparel() {
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            const errorText = await response.text(); 
            throw new Error(`API Error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const productsArray = data.plpList?.productList || [];

        if (productsArray.length === 0) {
            productGrid.innerHTML = '<p style="text-align:center; grid-column:1/-1;">No products found.</p>';
            return;
        }

        const htmlOutput = productsArray.map(item => {
            const imageUrl = (item.images && item.images.length > 0) ? item.images[0].url : 'https://via.placeholder.com/350?text=No+Image';
            const price = (item.prices && item.prices.length > 0) ? item.prices[0].formattedPrice : 'Price not listed';
            
            return `
                <div class="product-card">
                    <img src="${imageUrl}" alt="${item.productName}">
                    <div class="product-info">
                        <h3 class="product-title">${item.productName}</h3>
                        <p class="product-price">${price}</p>
                    </div>
                </div>
            `;
        }).join('');

        productGrid.innerHTML = htmlOutput;

    } catch (error) {
        console.error("Fetch Error:", error.message);
        productGrid.innerHTML = `<p style="color: red; text-align: center; grid-column: 1/-1;">${error.message}</p>`;
    }
}

fetchApparel();