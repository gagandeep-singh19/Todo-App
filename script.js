let todo = [];

let req = prompt("Please enter your request here :-)");

//Loops 
while(true) { //always true
    
    if(req == "quit") {
        console.log("Quitting App");
        break; //Game end
    }
    else if(req == "list"){
        console.log("--------------");
        for(let i=0; i<todo.length; i++){
            console.log(i , todo[i]); //index with value
        }
        console.log("--------------"); 
    } else if(req == "add"){
        let task = prompt("Please enter the task you want to add :-)");
        todo.push(task);
        console.log("Task Added");
    } else if(req == "delete"){
        let idx = prompt("Please enter idx you delete :-)");
        todo.splice(idx , 1);
        console.log("Task Deleted")
    }
    else {
        console.log("Wrong Request ");
    }
    req = prompt("Please enter your request here:-)");
}