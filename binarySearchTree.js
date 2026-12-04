const prompt = require("prompt-sync")();

const showMenu = () => {
    console.log(`\n${"-".repeat(20)} BINARY SEARCH TREE ${"-".repeat(20)}`);
    console.log("1. Insert  2. Display  3. Search  4. Delete  0.Exit");
};

const clearScreen = () => console.clear();

let repeat = true;

clearScreen();

const createNode = (data) => ({ data, left: null, right: null });

const insert = (root, data) => {
    if (root === null) {
        return createNode(data);
    }

    if (data < root.data) {
        root.left = insert(root.left, data);
        return root;
    }

    root.right = insert(root.right, data);

    return root;
};

let root = null;

while (repeat) {
    showMenu();
    const option = Number(prompt("Enter option: "));
    switch (option) {
        case 1:
            clearScreen();
            const data = Number(prompt("Enter data: "));
            root = insert(root, data);
            break;
        case 2:
            clearScreen();
            console.log(root);
            break;
        case 3:
            clearScreen();
            console.log("Search");
            break;
        case 4:
            clearScreen();
            console.log("Delete");
            break;
        case 0:
            clearScreen();
            console.log("Program terminated");
        default:
            repeat = false;
    }
}
