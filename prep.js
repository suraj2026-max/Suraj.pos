// copies the QR scanner library into www so the app works offline
const fs=require('fs');
fs.copyFileSync('node_modules/html5-qrcode/html5-qrcode.min.js','www/html5-qrcode.min.js');
console.log('scanner library copied');
