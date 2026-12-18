const fs = require("fs/promises");
async function main(){
    console.log("1 start");
    const text = await fs.readFile("data.txt","utf8");
    console.log("2 file says ",text);
}
main();
console.log("3 will be printed before the file result")