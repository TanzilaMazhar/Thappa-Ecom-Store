const cartValue = document.querySelector("#cartValue");
cartValue.addEventListener("click", () => {

})

export const updateCartValue = (cartProducts) => {
    return cartValue.innerHTML = ` <i class="fa-solid fa-cart-shopping">${cartProducts.length}</i>`
}