//SWITCH = can be an efficient replacement of else if statements
         

//EXAMPLE:1 
/*let day = "morning";

switch(day){
    case 1:
        console.log("It is Monday");
        break
    case 2:
        console.log("It is Tuesday");
        break
    case 3:
        console.log("It is Wednesday");
        break
    case 4:
        console.log("It is Thursday");
        break
    case 5:
        console.log("It is Friday");
        break
    case 6:
        console.log("It is Saturday");
        break
    case 7:
        console.log("It is Sunday");
        break
    default:
        console.log(`${day} is not a day`);
        
    
}
        */

//EXAMPLE2:
let testscore = 20;
let letterGrade;

switch(true){
    case testscore >= 90:
         letterGrade = "A";
         break;

    case testscore >= 80:
         letterGrade = "B";
         break;

    case testscore >= 70:
         letterGrade = "C";
         break;

    case testscore >= 60:
         letterGrade = "D";
         break;
    default:
        letterGrade = "F";
} 
 console.log(letterGrade);