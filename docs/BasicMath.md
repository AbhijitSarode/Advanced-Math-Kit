# BasicMath Module

The `BasicMath` module provides basic arithmetic operations.

## Contents
- [add()](#addnumbers)
- [subtract()](#subtractnumbers)
- [divide()](#dividenumbers)
- [multiply()](#multiplynumbers)
- [power()](#powerbase-exponent)

## Methods

### `add(...numbers)`

Adds two or more numbers and returns the result.

**Parameters:**
- `numbers` (number[]): The numbers to be added.

**Example:**

```javascript
const { BasicMath } = require ('advanced-math-kit');

const sum = BasicMath.add(2, 3, 5);
console.log(sum); // Output: 10
```

### `subtract(...numbers)`

Subtracts two or more numbers and returns the result.

**Parameters:**
- `numbers` (number[]): The numbers to be subtracted.

**Example:**

```javascript
const { BasicMath } = require ('advanced-math-kit');

const difference = BasicMath.subtract(10, 5, 3);
console.log(difference); // Output: 2
```

### `divide(...numbers)`

Divides two or more numbers and returns the result.

**Parameters:**

- `numbers` (number[]): The numbers to be divided.

**Example:**

```javascript
const { BasicMath } = require ('advanced-math-kit');

const quotient = BasicMath.divide(120, 2, 5);
console.log(quotient); // Output: 12
```

### multiply(...numbers)
Multiplies two or more numbers and returns the result.

**Parameters:**

- `numbers` (number[]): The numbers to be multiplied.

**Example:**

```javascript
const { BasicMath } = require ('advanced-math-kit');

const product = BasicMath.multiply(2, 3, 4);
console.log(product); // Output: 24
```

### `power(base, exponent)`

Raises a finite numeric base to a finite numeric exponent. Both arguments are required.
Negative bases require integer exponents. A negative exponent takes the reciprocal,
so a zero base with a negative exponent throws a `RangeError`.

As with JavaScript's `**` operator, a zero exponent returns `1`, including for `0 ** 0`.
Overflow returns signed infinity and logs a warning.

```javascript
const { BasicMath } = require('advanced-math-kit');

BasicMath.power(-2, 3); // -8
BasicMath.power(2, -3); // 0.125
BasicMath.power(9, 0.5); // 3
```
