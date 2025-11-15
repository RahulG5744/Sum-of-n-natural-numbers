//SUm of N natural Numbers

let num = 10 //Number(prompt("Enter a natural number:"));

 if(num > 0){
            var sum = 0;
            for(var i = 1; i<=num; i++){
                sum = sum + i;
            }
            console.log(sum);
        }
        else{
            console.log("should be positive and more than 0");
        }
    