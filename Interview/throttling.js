function throttle(sendMessage, timeDelay){

    let lastCall =0;
return function(message){ 
 const now = Date.now();
 if(now - lastCall >= timeDelay){
    return;
 }

 lastCall = now;
 sendMessage(message);
}

}



function sendMessage(message){
    console.log("Message sent!", message);
}




let throttledFunction = throttle(sendMessage,2000);
sendMessage("hello");
sendMessage("hello");
sendMessage("hello");
sendMessage("hello");
sendMessage("hello");
