function reply(message){

message=message.toLowerCase();

if(message=="hello")
return "Hi";

if(message=="course")
return "NodeJS";

if(message=="bye")
return "Good Bye";

return "I don't know.";

}

module.exports=reply;