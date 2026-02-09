let inventory = [
    {
        sku: "10001",
        name: "Pickles",
        price: 6.75,
        stock: 15
    },
    {
        sku: "10002",
        name: "Spaghetti",
        price: 1.99,
        stock: 12  
    },
       {
        sku: "10003",
        name: "Celsius",
        price: 2.59,
        stock: 9   
    },
    {
        sku: "10004",
        name: "Salsa",
        price: 4.99,
        stock: 20  
    }
];


inventory.push(
    {
        sku: "10005",
        name: "Spinach dip",
        price: 5.99,
        stock: 19
    }
)

let removedItem = inventory.pop()
console.log(`Removed item: ${removedItem.name}`)

inventory[0].price = inventory[0].price * 0.85
inventory[2].stock = inventory[2].stock + 8

inventory.forEach(function(inv) 
    {console.log(`SKU: ${inv.sku} | ${inv.name} | Price: $${inv.price.toFixed(2)} | Stock: ${inv.stock}`)})


let orders = [
    {
        orderID: "001",
        items: [
            {SKU: "10001", qty: 2},
            {SKU: "10004", qty: 6}
        ]
    },
    {
        orderID: "002",
        items: [
            {SKU: "10001", qty: 2},
            {SKU: "10003", qty: 12}
        ]
    },  
]

function processOrders(order) {
    let orderTotal = 0;
    for (let item of order.items) {
        let product = inventory.find(invProduct => invProduct.sku === item.SKU)
        if (product && product.stock >= item.qty)
            {
            product.stock -= item.qty;       
            orderTotal += product.price * item.qty
            }
            else {
                return `Insufficient stock for SKU: ${item.SKU}`;
                }
            
    }

    return `Order ${order.orderID} Total: $${orderTotal.toFixed(2)}`;
}

orders.forEach(order => {
    console.log(processOrders(order));
});

console.log("End Inventory");
inventory.forEach(inv => {
    console.log(`SKU: ${inv.sku} | Stock Remaining: ${inv.stock}`);
});

const total = inventory.reduce((sum, product) => sum + (product.price * product.stock), 0);
console.log(`Total Inventory Value: $${total.toFixed(2)}`);

const lowStockItems = inventory.filter(product => product.stock <= 5);
console.log(`Low Stock Items:`, lowStockItems);

const priceList = inventory.map(product => `SKU: ${product.sku} - $${product.price.toFixed(2)}`);
console.log(`Product Price List:`, priceList);