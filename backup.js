let taskList = [
    {
        id: 1,
        title: "title one",
        isDone: false,
    },
    {
        id: 1,
        title: "title one",
        isDone: false,
    },
    {
        id: 1,
        title: "title one",
        isDone: false,
    },
    {
        id: 1,
        title: "title one",
        isDone: false,
    },
    {
        id: 1,
        title: "title one",
        isDone: false,
    },
]




console.log(taskList);

// let updateTaskList = [];

// for (let i = 0; i < taskList.length; i++) {
//   const element = taskList[i];
//   updateTaskList.push({
//     ...element,
//     test: "this is test"
//   })
// }

let updateTaskList = taskList.map((data) => {
    return {
        ...data,
        test: "test"
    };
});

// ["hello", 'hello', 'hello', 'hello', 'hello']

console.log(updateTaskList);
