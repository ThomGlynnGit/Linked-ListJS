import { LinkedList } from "./LinkedList.js";
import { Node } from "./Node.js";

const newList = new LinkedList(new Node(5));

newList.append(4);
newList.prepend(6);
newList.prepend(12);

console.log(newList.pop());
console.log(newList.getHead());
console.log(newList.pop());
console.log(newList.getHead());
console.log(newList.size());
