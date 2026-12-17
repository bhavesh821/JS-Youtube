const accountId= 144553
let accountEmail="bhavesh@yahoo.com"
var accountPassword="12345"
accountcity="Jaipur"
let accountstate

// accountId=2 not allowed
console.log(accountId);

accountEmail="snjni@.com"
accountPassword="1234588"
accountcity="pune"
/*
Prefer not to use var
because of issue in block scope and function
*/

console.table([accountId,accountEmail,accountPassword,accountcity,accountstate])