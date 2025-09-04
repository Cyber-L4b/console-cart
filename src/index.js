import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the Shopee Cart!");

// Criando dois itens
const item1 = await createItem("hotwheels ferrari", 20.99, 1);
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);

// Adicionando dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item1)

// deleta item do carrinho
// await cartService.deleteItem(myCart, item1.name);

// Exibir total de itens
console.log("Shopee Cart TOTAL is: ");
await cartService.calculateTotal(myCart);


await cartService.displaycart(myCart);