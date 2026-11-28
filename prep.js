// Кладёт three.js рядом с игрой, чтобы она работала без интернета
const fs=require('fs');
fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
console.log('three.min.js скопирован');
