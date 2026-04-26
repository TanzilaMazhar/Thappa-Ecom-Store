import { updateCartValue } from "./updateCartValue";

export const getCardPoductFromLocalS = () => {
    let cardProducts = localStorage.getItem("cardProductsLS");
    if (!cardProducts) {
        return [];
    }
    cardProducts = JSON.parse(cardProducts);
    //update cart value
    updateCartValue(cardProducts);
    return cardProducts;
}