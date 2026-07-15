const readline=require("readline");

const bot=require("./chatbot");

const rl=readline.createInterface({

input:process.stdin,

output:process.stdout

});

rl.question("You : ",(msg)=>{

console.log("Bot :",bot(msg));

rl.close();

});