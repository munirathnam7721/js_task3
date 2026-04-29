function sumall(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }       
    return sum;

}   
console.log(sumall(10, 20, 30,40)); // Output: 100