// Quais ações o carrinho pode fazer

// CASOS DE USO:
// -> Adicionar item no carrinho
async function addItem(userCart, item) {
    userCart.push(item);
}
// -> Deletar item do carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item)=> item.name === name);

    if(index !== -1){
        userCart.splice(index, 1);
    }
}
// -> Remover um item
async function removeItem(userCart, item) {


    // 1. encontrar o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name)
    
    // 2. Caso não encontre o item
    if(indexFound == -1){
        console.log("Item não encontrado");
        return;
    }

    // 3. Item > 1 subtrair 1 item, item = 1 deletar o item
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -=1
        return
    }

    // 4. caso item = 1 deletar o item
    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound, 1)
        return
    }
        
}
// Calcular total do carrinho
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0); 
    console.log(`\nTotal: ${result}`)
}

// Mostrar todos os itens no carrinho
async function displaycart(userCart) {
    console.log("Shopee cart itens:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity} | Subtotal R$ ${item.subtotal()}`)
    }); 
}

export {addItem, calculateTotal, deleteItem, removeItem, displaycart }