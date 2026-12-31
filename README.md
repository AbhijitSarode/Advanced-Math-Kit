# Advanced-Math-Kit

## Description 
A rich suite of JavaScript basic and advanced mathematical methods.

## Installation
You can install `advanced-math-kit` using **NPM**:

```bash
npm i advanced-math-kit
```

## Usage

Here's an overview of how to use some of the key modules in Advanced Math:

### Import Modules
```javascript
const { module } = require ('advanced-math-kit');
```

### BasicMath
The [BasicMath module](./docs/BasicMath.md) provides `add()`, `subtract()`, `divide()`, `multiply()` and `power()`.

```javascript
const { BasicMath } = require ('advanced-math-kit');

const summation = BasicMath.add(123, 345, 567); // Output: 1035
const product = BasicMath.multiply(3, 7, -12); // Output: -252
const cube = BasicMath.power(2, 3); // Output: 8
```

## Contribution
Contributions are welcome! If you'd like to contribute to Advanced Math Kit, please check out our [Contribution Guidelines](/CONTRIBUTING.md) for more details on how to get started.

## License

This project is licensed under the  [MIT License](/LICENSE)