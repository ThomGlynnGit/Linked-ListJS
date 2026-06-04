import { LinkedList } from "./LinkedList.js";
import { Node } from "./Node.js";

const newList = new LinkedList(new Node(5));

newList.append(4);
newList.prepend(6);
newList.prepend(12);
newList.insertAt(0, "a", "b", "c", "d");
console.log(newList.toString());
newList.removeAt(3);
console.log(newList.toString());
