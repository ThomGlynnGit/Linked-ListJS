import { LinkedList } from "./LinkedList.js";
import { Node } from "./Node.js";

const newList = new LinkedList(new Node(5));

newList.append(4);
newList.prepend(6);
newList.prepend(12);

console.log(newList.findIndex(6));
console.log(newList.findIndex(8));
