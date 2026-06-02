const productContainer = document.querySelector(".products");
const totalContainer = document.querySelector(".total");
const finalContainer = document.querySelector(".final");

fetch("https://fakestoreapi.com/products")

.then((response) => response.json())

.then((data) => {

    totalContainer.textContent = `Total Products: ${data.length}`;

    data.forEach((product) => {

        const card = document.createElement("div");
        card.setAttribute("class","card");

        // Image
        const img = document.createElement("img");
        img.setAttribute("src", product.image);

        // Title
        const title = document.createElement("h3");

        let shortTitle =
        product.title.length > 30
        ? product.title.slice(0,30) + "..."
        : product.title;

        title.textContent = shortTitle;

        // Price
        const price = document.createElement("p");
        price.textContent = `Price: $${product.price}`;

        // Category
        const category = document.createElement("p");
        category.textContent = `Category: ${product.category}`;

        // Description
        const description = document.createElement("p");

        let shortDesc =
        product.description.length > 50
        ? product.description.slice(0,50) + "..."
        : product.description;

        description.textContent = shortDesc;

        // Product Tag
        const tag = document.createElement("p");
        tag.setAttribute("class","tag");

        if(product.price > 100){
            tag.textContent = "Expensive Product";
        }else{
            tag.textContent = "Budget Product";
        }

        // Show Price Button
        const priceBtn = document.createElement("button");
        priceBtn.textContent = "Show Price";

        priceBtn.addEventListener("click",function(){
            alert(product.price);
        });

        // Show Category Button
        const categoryBtn = document.createElement("button");
        categoryBtn.textContent = "Show Category";

        categoryBtn.addEventListener("click",function(){
            alert(product.category);
        });

        // View Details Button
        const detailsBtn = document.createElement("button");
        detailsBtn.textContent = "View Details";

        detailsBtn.addEventListener("click",function(){
            alert(
                `Title: ${product.title}
Price: ${product.price}
Category: ${product.category}`
            );
        });

        card.append(
            img,
            title,
            price,
            category,
            description,
            tag,
            priceBtn,
            categoryBtn,
            detailsBtn
        );

        productContainer.append(card);

    });

})

.catch(() => {

    const errorMsg = document.createElement("div");

    errorMsg.textContent = "Something Went Wrong";

    errorMsg.style.backgroundColor = "red";
    errorMsg.style.color = "white";
    errorMsg.style.textAlign = "center";

    productContainer.append(errorMsg);

})

.finally(() => {

    finalContainer.textContent =
    "API Request Completed Successfully";

});