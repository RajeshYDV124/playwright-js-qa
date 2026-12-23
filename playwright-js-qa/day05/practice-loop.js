// Print Test case TC-1 to TC-5 using a for loop.o

const testCase = ["1","2","3","4","5"];

for (let i = 0; i < testCase.length; i++) {
    console.log(`test case is : ${testCase[i]}`);
}

for (let i= 1; i <=5; i++){
    console.log(`TC-${i}`);
}

// Given const devices = ["Desktop", "Tablet", "Mobile"];, print Checking layout on Desktop, and so on, using for...of.

const devices = ["Desktop", "Tablet", "Mobile"];
for (const device of devices) {
    console.log(`Checking layout on  ${device}`);
}

//Given const responseTimes = [1200, 950, 2300, 1800, 3100];, count how many are over 2000 ms, and print Slow responses: 2.

// const responseTimes = [1200, 950, 2300, 1800, 3100];
// let slowCount = 0;

// for (i = 0; i < responseTimes.length; i++){
//     if(responseTimes[i] > 2000) {
//         slowCount++;
//     }
// }
// console.log(`Slow responses: ${slowCount}`);
// // ================================================================================================================

// const responseTimes = [1200, 950, 2300, 1800, 3100];
// let slowCount = 0;
// for (const time of responseTimes){
//     if (time > 2000){
//         slowCount++;
//     }
    
// }
// console.log(`Slow responses: ${slowCount}`);

// Given const statusCodes = [200, 200, 404, 200, 500];, print each code, but stop at the first one that's 500 or higher.

const statusCodes = [100,505, 200, 200, 404, 200, 500,600];

for (const code of statusCodes){
    if (code >= 500){
        break;
    }
    console.log(`Status code : ${code}`);
}

for (const codes of statusCodes) {
    console.log(`Status code : ${codes}`);
    if (codes >= 500){
        console.log(`Server Error found - Stopping`);
        break;
        
    }
}

// Simulate a retry: start let attempt = 0; and use a while loop to print Attempt 1, Attempt 2, Attempt 3, then Giving up after 3 attempts.

let attempt = 0;
while(attempt < 3){
    attempt++;
    console.log(`Attempt : ${attempt}`);
}
console.log(`Giving up after ${attempt} attempsts.`)