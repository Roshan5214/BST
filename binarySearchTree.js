const prompt = require("prompt-sync")();

const showMessage = (message) => console.log(message);

const showMenu = () => {
    showMessage(`\n${"-".repeat(20)} BINARY SEARCH TREE ${"-".repeat(20)}`);
    showMessage("1. Insert  2. Display  3. Search  4. Delete  9.Exit");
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

const deleteNode = (root, data) => {
    if (root === null) {
        showMessage(`Can't delete, Data not found.`);
        return null;
    }

    if (data === root.data) {
        if (root.left !== null && root.right !== null) {
            let next = root.right;
            while (next.left !== null) {
                next = next.left;
            }
            root.data = next.data;
            root.right = deleteNode(root.right, next.data);
            return root;
        }

        const next = root.left || root.right;
        showMessage(`🚮 Deleted`);
        return next;
    }

    if (data < root.data) {
        root.left = deleteNode(root.left, data);
        return root;
    }

    root.right = deleteNode(root.right, data);
    return root;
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
    const operations = {
        INSERT: 1,
        DISPLAY: 2,
        SEARCH: 3,
        DELETE: 4,
        EXIT: 9,
    };

    showMenu();

    const option = Number(prompt("Enter option: "));

    switch (option) {
        case operations.INSERT:
            clearScreen();
            root = insert(root, Number(prompt("Enter data: ")));
            break;

        case operations.DISPLAY:
            clearScreen();

            if (isTreeEmpty(root)) {
                showMessage("Can't Display, Tree is empty");
                break;
            }

            dispaly(root);
            break;

        case operations.SEARCH:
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

        case operations.DELETE:
            clearScreen();

            if (isTreeEmpty(root)) {
                showMessage("Can't delete, Tree is empty");
                break;
            }

            root = deleteNode(root, Number(prompt("Enter data: ")));
            break;

        case operations.EXIT:
            clearScreen();
            showMessage("Program terminated");
            repeat = false;
            break;

        default:
            clearScreen();
            showMessage("🤨 Invalid option.");
    }
}
