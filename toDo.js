let todo = [];
let req = prompt("Please Enter Your Request : ");
while(true) {
    if(req == "quit") {
        console.log("Quitting App");
        break;
    }

    if(req == "list") {
        console.log("________________________");
        for(let i=0; i<todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("________________________");
    }
    else if(req == "add") {
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");
    }
    else if(req == "delete"){
        let idx = prompt("please enter the task index");
        todo.splice(idx, 1);
        console.log("Task Deleted");
    } else {
        console.log("Wrong Request");
    }
    req = prompt("Please Enter Your Request : ");
}