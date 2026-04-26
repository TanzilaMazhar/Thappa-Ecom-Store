import { addToCart } from "./addToCart";
import { homeQuantityToggle } from "./homeQuantityToggle";

const productContainer = document.getElementById("productContainer");
const productTemplate = document.getElementById("productTemplate");


export const showProductContainer = (products) => {
    if (!products) {
        return false;
    }
    products.forEach((curProd) => {
        const { id, name, category, price, stock, description, images } = curProd;

        //clone template
        //display cards
        const productClone = document.importNode(productTemplate.content, true);
        productClone.querySelector(".cardValue").setAttribute("id",`card${id}`);
        productClone.querySelector(".category").textContent = category;
        productClone.querySelector(".productName").textContent = name;
        productClone.querySelector(".productImage").src = images;
        productClone.querySelector(".productImage").alt = name;
        productClone.querySelector(".productStock").textContent = stock;
        productClone.querySelector(".productDescription").textContent = description;
        productClone.querySelector(".productPrice").textContent = `Rs.${price}`;
        productClone.querySelector(".productActualPrice").textContent = `Rs.${price * 4}`
        //toggle quantity
        productClone.querySelector(".stockElement").addEventListener("click", (event) => {
            homeQuantityToggle(event,id,stock);
        });

        //addToCart Button
        productClone.querySelector(".add-to-cart-button").addEventListener("click", (event) => {
            addToCart(event,id,stock);
        })



        productContainer.append(productClone);
    });
};