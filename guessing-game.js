// Import Readline for User Input
const readline = require("readline")

// Stores the Correct Answer
let secretNumber;

// Number of Attempts

let numAttempts;

// Creating interface

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Generates Number between the two numbers provided.



function getRandomInt(min, max){
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);

    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled)
}




const checkGuess = (num) => {
    if (num > secretNumber){
        console.log("Too High.");
        
        return false;
    } else if ( num < secretNumber){
        console.log("Too Low.");
        return false;
    } else {
        console.log("Correct");
        return true;
    }
};

const askGuess = () => {
    rl.question("Enter a guess: ", num => {
        let numInt = Number(num);
        let bool = checkGuess(numInt);

        if (bool !== true){
            numAttempts--

            if(numAttempts > 0){
                console.log("Unlucky. Try Again!");
            
                askGuess()
            } else {
                console.log("You Lose")
                rl.close()
            }

            
        } else {
            console.log(`Secret Num: ${secretNumber}`);
            console.log("You Win!!!!!!");
            rl.close()
        }     
        
    });
}

const askRange = () => {
    rl.question("Enter the Minimum Number: ", minimum => {
        rl.question("Enter the Maximum Number: ", maximum =>{
            console.log(`I'm thinking of a number between ${minimum} and ${maximum}`);
            
            let min = Number(minimum);
            let max = Number(maximum);

            secretNumber = getRandomInt(min, max)

            askGuess();

            
        });        
    });    
}

const askLimit = () => {
    rl.question("Enter the Maximum Number of tries: ", tries => {
        numAttempts = Number(tries);
        askRange(); 
    })
}

askLimit();
