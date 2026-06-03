import { LinkedList } from "./LinkedList.js";

const newList = new LinkedList();

newList.append(4);
newList.append(6);

console.log(newList.head.next.data);
