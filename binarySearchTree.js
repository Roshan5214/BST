const prompt = require("prompt-sync")();

const showMessage = (message) => console.log(message);

const showMenu = () => {
    showMessage(`\n${"-".repeat(20)} BINARY SEARCH TREE ${"-".repeat(20)}`);
    showMessage("1. Insert  2. Display  3. Search  4. Delete  0.Exit");
};

const clearScreen = () => console.clear();

let repeat = true;

clearScreen();

const createNode = (data) => {
    showMessage(`✅ Inserted ${data}`);
    return { data, left: null, right: null };
};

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

const search = (root, data, path) => {
    if (root === null) {
        return null;
    }

    if (data === root.data) {
        return path + root.data;
    }

    if (data < root.data) {
        return search(root.left, data, path + root.data + "-->");
    }

    return search(root.right, data, path + root.data + "-->");
};

const dispaly = (root) => {
    if (root === null) {
        return;
    }
    dispaly(root.left);
    console.log(root.data);
    dispaly(root.right);
};

const isTreeEmpty = (root) => root === null;

let root = null;

while (repeat) {
    showMenu();

    const option = Number(prompt("Enter option: "));

    switch (option) {
        case 1:
            clearScreen();
            root = insert(root, Number(prompt("Enter data: ")));
            break;
        case 2:
            clearScreen();
            if (isTreeEmpty(root)) {
                showMessage("Can't Display, Tree is empty");
                break;
            }
            dispaly(root);
            break;
        case 3:
            clearScreen();
            if (isTreeEmpty(root)) {
                showMessage("Can't search, Tree is empty");
                break;
            }
            const path = search(root, Number(prompt("Enter data: ")), "");
            const message = path
                ? `✅ Data found - ${path}`
                : `❌ Data not found.`;

            showMessage(message);

            break;
        case 4:
            clearScreen();
            console.log("Delete");
            break;
        case 0:
            clearScreen();
            repeat = false;
            console.log("Program terminated");
            break;
        default:
            clearScreen();
            showMessage("🤨 Invalid option.");
    }
}
