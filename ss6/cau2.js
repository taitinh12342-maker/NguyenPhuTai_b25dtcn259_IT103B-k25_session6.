const arr = [100, 200, 300, 400];

console.log("Sử dụng for...of:");
for (const price of arr) {
    console.log(price);
}
console.log("Sử dụng for...in :");
for (const index in arr) {
    console.log(index);
}
console.log("for");

for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 0) {  
        console.log(i);
        
    }
}
