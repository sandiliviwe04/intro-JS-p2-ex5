const multilineString = `
This is a multiline string
using template literals.
It is  a lot cleaner than concatenation.
`;

console.log(multilineString);

const generateHtml = (title, body) => {
    return `
      <html>
        <head>
          <title>${title}</title>
        </head>
        <body>
          ${body}
        </body>
      </html>
    `;
};

console.log(generateHtml('My Page', '<h1>Welcome!</h1>'));

const add = (a, b) => a + b;
const square = (x) => x * x;

console.log(add(2, 3));
confirm.log(square(4));

const numbers = [1, 2, 3, 4,5];

const doubledNumbers = numbers.map((num) => num * 2);
console.log(doubledNumbers);

const evenNumbers = numbers.filter((num) => num % 2 == 0);
console.log(evenNumbers);

const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);