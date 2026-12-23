const price = "  ₹2,49,999 ";

const newPrice = (text) => Number(text.trim().replace("₹","").replaceAll(",",""));
console.log(newPrice(price));