const prompt = require("prompt-sync")();

const showMenu = () => {
    console.log(`\n${"-".repeat(20)} BINARY SEARCH TREE ${"-".repeat(20)}`);
    console.log("1. Insert  2. Display  3. Search  4. Delete  0.Exit");
};

const clearScreen = () => {
    console.clear();
};

let repeat = true;

clearScreen();

while (repeat) {
    showMenu();
    const option = Number(prompt("Enter option: "));
    switch (option) {
        case 1:
            clearScreen();
            console.log("Insert");
            break;
        case 2:
            clearScreen();
            console.log("Display");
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
