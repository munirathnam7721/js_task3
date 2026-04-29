function test() {
    let secret = "javascript";
    console.log(secret); // works
}

test();

console.log(secret); // Error

// let follows block scope.

// The variable secret is created inside the function block
// A function { ... } is its own scope
// So secret exists only inside that function