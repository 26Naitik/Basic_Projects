let todo = [];

while (true) {
    let req = prompt("please enter your request (add, list, delete, quit)");

    if (req === "quit") {
        console.log("quitting the app");
        break;
    } else if (req === "list") {
        console.log("------------");
        for (let i = 0; i < todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("------------");
    } else if (req === "add") {
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");
    } else if (req === "delete") {
        let idx = parseInt(prompt("please enter the task index"));
        if (idx >= 0 && idx < todo.length) {
            todo.splice(idx, 1);
            console.log("task deleted");
        } else {
            console.log("invalid index");
        }
    } else {
        console.log("unknown command");
    }
}
 