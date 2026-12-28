
function printSqare(n){
    
    for(i=1; i<=n; i++){
        line = ''
    for(j=1; j<=n; j++){
        line += " *"
        
    }
    console.log(line)
}
}
printSqare(5)

console.log("______________________")
function printRtriangle(n){
    for(let i=1; i<=n; i++){
        line = ''
    for(let j=1; j<=i; j++){
        line += " *"
        
    }
    console.log(line)
    
}
    
}
printRtriangle(5)

console.log("_____________________")


function printItriangle(n){
    for(let i=n; i>=1; i--){
        line = ''
    for(let j=1; j<=i; j++){
        line += " *"
        
    }
    console.log(line)
    
}
    
}
printItriangle(5)


console.log("_____________________")


function printPyramid(n){
    for(let i=1; i<=n; i++){
        let line = ""
    for(let k=1; k<=n-i; k++){
        line += " "
        
    }
    for(let j=1; j<=i; j++){
        line += " *"
    }
    console.log(line)
    
}
    
}
// n=5
// no i line k line j line
// 1st ite of i  1. ""  1 ' ' 
printPyramid(5)


console.log("_____________________")


function printDiamond(n){
    for(let i=1; i<=n; i++){
        let line = ""
    for(let k=1; k<=n-i; k++){
        line += " "
        
    }
    for(let j=1; j<=i; j++){
        line += " *"
    }
    console.log(line)
    
}
for(let i=n-1; i>=1; i--){
        let line = ""
        

    for(let k=1; k<=n-i; k++){
        line += " "
        
    }
    for(let j=1; j<=i; j++){
        line += " *"
    }
    console.log(line)
    
}
    
}
printDiamond(5)