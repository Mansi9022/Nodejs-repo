// Q3.

// Sync
const fs = require('fs');

fs.writeFileSync('myfile.txt','hello, how are you!');
console.log('1. Starting sync read...');
const data = fs.readFileSync('myfile.txt', 'utf8');
console.log('2. File contents:', data);
console.log('3. Done reading file');

// Async
const fs = require('fs');

fs.writeFileSync('myfile.txt','hello, how are you!');
console.log('1. Starting sync read...');
const data1 = fs.readFileSync('myfile.txt', 'utf8');
setTimeout(() => {
    console.log('2. File contents:', data1);
}, 2000);
console.log('3. Done reading file');
