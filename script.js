// Type Coersion (Auto-Conversion)
// Javascript auto-converts types in some operations

"5"+ 1; // "51"  "number converted to the string"
"5"- 1; // "4"   "string converted to the number"
true + 1 // 2   
null + 1 // 1
undefined + 1 // NaN

// "==" compares values with type conversion
// "===" compares value + type (no conversion)

5 =="5"; //true
5 ==="5" // false

// Falsy Values = false,0,"",null,undefined,NaN
// Truthy Values = "0","false",[],{},function()