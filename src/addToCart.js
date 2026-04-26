import { getCardPoductFromLocalS } from "./getCardPoductFromLocalS";
import { updateCartValue } from "./updateCartValue";

getCardPoductFromLocalS();

export const addToCart = (event, id, stock) => {
    let arrLocalStorageProduct = getCardPoductFromLocalS();

    const curProdElem = document.querySelector(`#card${id}`);
    let quantity = curProdElem.querySelector(".productQuantity").innerText;
    let price = curProdElem.querySelector(".productPrice").innerText;

    price = price.replace("Rs.", "");
    price = Number(price) * Number(quantity);

    // Check for existing product in LS
    let existingProd = arrLocalStorageProduct.find((curProd) => {
        return curProd.id === id;
    });

    if (existingProd) {
        quantity = Number(existingProd.quantity) + Number(quantity);
        let updatedCart = { id, quantity, price };

        arrLocalStorageProduct = arrLocalStorageProduct.map((curProd) => {
            return curProd.id === id ? updatedCart : curProd;
        });

        localStorage.setItem("cardProductsLS", JSON.stringify(arrLocalStorageProduct));
        updateCartValue(arrLocalStorageProduct);
        return;
    }

    quantity = Number(quantity);
    let updateCart = { id, quantity, price };
    arrLocalStorageProduct.push(updateCart);
    localStorage.setItem("cardProductsLS", JSON.stringify(arrLocalStorageProduct));

    // Update cart value
    updateCartValue(arrLocalStorageProduct);
};
