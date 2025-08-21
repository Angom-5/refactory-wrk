 document
   .getElementById("barcodeInput")
   .addEventListener("keydown", function (e) {
     if (e.key === "Enter") {
       const code = this.value.trim();
       handleScan(code); // your function for handling barcode
       this.value = ""; // clear after scan
     }
   });

 function handleScan(code) {
   if (products[code]) {
     const product = products[code];
     if (product.stock > 0) {
       cart.push(product);
       product.stock -= 1;
       alert(
         `${product.name} added to cart. Remaining stock: ${product.stock}`
       );
     } else {
       alert(`${product.name} is out of stock.`);
     }
   } else {
     alert("Product not found.");
   }
 }
