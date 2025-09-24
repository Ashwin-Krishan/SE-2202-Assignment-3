let even_predicate = function (value)
{
    if (value % 2 == 0){
       return true;
    }
    else{
        return false;
    }
    /* check whether the value is even
     (a number is even when the remainder of its division by 2 is equal to 0)
     return true if the value is even or false when the value is odd
   */
};

let odd_predicate = function (value)
{
    if(value % 2 != 0){
        return true;
    }
    else{
        return false;
    }
    /*
    check whether the value is odd
     return true if the value is odd or false when the value is even
    */
};

let undefined_predicate = function (value)
{
    /*
        check and return a boolean value to indicate
        whether the given value is undefined
         (be careful with the implicit coercion)
    */
   return value === undefined;

};

let null_predicate = function (value)
{
    /*
        check and return a boolean value to indicate
        whether the given value is null
         (be careful with the implicit coercion)
    */
   return value === null
   
};


//We're defining a function that takes predicate function to 'callback'
// and a value to check using the given predicate
let check = function (predicate,value)
{
    return predicate(value);// apply the predicate to the value and return the result
};

let x;

//DO NOT CHANGE ORDER OF OUTPUT
console.log(check(function(n) { return n % 2 === 0; }, 9));/* call the check function here to check whether 9 is even */
console.log(check(function(n) { return n % 2 !== 0; }, 9));/* call the check function here to check whether 9 is odd */
console.log(check(function(n) { return n % 2 === 0; }, 8)) /* call the check function here to check whether 8 is even */
console.log(check(function(n) { return n % 2 !== 0; }, 8));/* call the check function here to check whether 8 is odd */
console.log(check(undefined_predicate, x));/* call the check function here to check whether x is undefined */
console.log(check(null_predicate, x));/* call the check function here to check whether x is null */