// index.js
let products;
let cart=[];
async function getProduct() {
    let res = await fetch('https://fakestoreapi.com/products');
    products = await res.json();

    const product_container = document.getElementById("products");
    product_container.classList.add("product-container");

    for (let product of products) {
        // Card
        let product_card = document.createElement("div");
        product_card.classList.add("product-card");

        // Image
        let img = document.createElement("img");
        img.classList.add("product-image");
        img.src = product.image;
        img.alt = product.title;

        // Title
        let name = document.createElement("h3");
        name.classList.add("product-name");
        name.innerText = product.title.substring(0,30) + "...";

        // Category
        let category = document.createElement("p");
        category.classList.add("product-category");
        category.innerText = product.category;

        // Price
        let price = document.createElement("p");
        price.classList.add("product-price");
        price.innerText = `${product.price} Rs`;

        // Rating
        let rating = document.createElement("p");
        rating.classList.add("product-rating");
        rating.innerText = `⭐ ${product.rating.rate} (${product.rating.count})`;

        // Description
        let desc = document.createElement("p");
        desc.classList.add("product-desc");
        desc.innerText = product.description.substring(0, 80) + "...";

        // Add to Cart button
        let btn = document.createElement("button");
        btn.classList.add("add-to-cart");
        btn.innerText = "Add to Cart";

        // quantity controller
        btn.addEventListener("click",function(e){
            let exist=cart.find(item=>item.name==product.title)
            if(exist)
                {exist.qty+=1;}
            
            else{
            cart.push({
                name:product.title,
                price:product.price,
                image:product.image,
                qty:1,
            })}
            cart_checker();
            update_cart();   
        })
        // Append to card
        product_card.appendChild(img);
        product_card.appendChild(name);
        product_card.appendChild(category);
        product_card.appendChild(price);
        product_card.appendChild(rating);
        product_card.appendChild(desc);
        product_card.appendChild(btn);

        // Append to container
        product_container.appendChild(product_card);
    }
}

getProduct();

//cart section starts from here ------------------------

const cart_toggle=document.getElementById("cart");
const cart_section=document.getElementById("cart-section");
const cart_para=document.getElementById("no-item-para");
const cart_parent=document.getElementById("cart-items");
let qun_increase=document.createElement("button");
    qun_increase.classList.add("qun_increase");
    qun_increase.innerText="+";

    let qun_decrease=document.createElement("button");
    qun_decrease.classList.add("qun_decrease");
    qun_decrease.innerText="-";

let cart_status=false;
cart_section.style.display="none";
function cart_toogler_fucntion(){
    cart_status=!cart_status;
    if(cart_status==true){
        cart_section.style.display="block";
    }
    else{
        cart_section.style.display="none";
    }
   
}
function cart_checker()
{if(cart.length>0){
    cart_para.style.display="none";
    }
}

function update_cart(){
      cart_parent.innerHTML = "";
    for(let item of cart){
       
        let conatiner=document.createElement("div");
        conatiner.classList.add("item_container");
        let img=document.createElement("img");
        img.classList.add("item_img");
        img.src=item.image;
        let item_name=document.createElement("h5");
        item_name.classList.add("item_name");
        item_name.innerText=item.name;
        let item_quantity=document.createElement("h5");
        item_quantity.classList.add("item_name");
        item_quantity.innerText=item.qty;
        let item_price=document.createElement("h6");
        item_price.classList.add("item_price");
        item_price.innerText = `RS ${Math.round(item.price * item.qty)}`;

        
        conatiner.appendChild(img);
        conatiner.appendChild(item_name);
         conatiner.appendChild(item_quantity);
        conatiner.appendChild(item_price);
         
        cart_parent.appendChild(conatiner)

    }
}
