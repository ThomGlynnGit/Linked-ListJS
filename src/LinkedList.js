import { Node } from "./Node.js";

export class LinkedList {
  constructor(head = null) {
    this.head = head;
  }

  append(value) {
    const newNode = new Node(value);

    //linear search through list to find tail node
    let lastNode = this.head;
    if (lastNode) {
      while (lastNode.next) {
        lastNode = lastNode.next;
      }
      lastNode.next = newNode;
    } else {
      //if list is empty, append node as head
      this.head = newNode;
    }
  }

  prepend(value) {
    const newHead = new Node(value);

    if (this.head) {
      newHead.next = this.head;
      this.head = newHead;
    } else {
      this.head = newHead;
    }
  }

  size() {
    let count = 0;
    let currentNode = this.head;

    while (currentNode) {
      count++;
      currentNode = currentNode.next;
    }

    return count;
  }

  getHead() {
    return this.head.data;
  }

  getTail() {
    let lastNode = this.head;
    if (lastNode) {
      while (lastNode.next) {
        lastNode = lastNode.next;
      }
      return lastNode.data;
    } else {
      //if list is empty, return undefined
      return undefined;
    }
  }

  at(index) {
    let count = 0;
    let currentNode = this.head;

    while (count < index) {
      count++;
      if (currentNode.next === null) {
        return undefined;
      } else {
        currentNode = currentNode.next;
      }
    }

    return currentNode.data;
  }

  nodeAt(index) {
    let count = 0;
    let currentNode = this.head;

    while (count < index) {
      count++;
      if (currentNode.next === null) {
        return undefined;
      } else {
        currentNode = currentNode.next;
      }
    }

    return currentNode;
  }

  pop() {
    const oldHead = this.head.data;
    const newHead = this.head.next;

    if (oldHead) {
      this.head = newHead;

      return oldHead;
    } else {
      return this.head.data;
    }
  }

  contains(value) {
    let currentNode = this.head;

    while (currentNode) {
      if (currentNode.data === value) {
        return true;
      } else {
        currentNode = currentNode.next;
      }
    }
    return false;
  }

  findIndex(value) {
    let count = 0;
    let currentNode = this.head;

    while (currentNode) {
      if (currentNode.data === value) {
        return count;
      } else {
        currentNode = currentNode.next;
        count++;
      }
    }
    return -1;
  }

  toString() {
    let currentNode = this.head;
    let listString = "";

    while (currentNode) {
      listString += `( ${currentNode.data} ) -> `;
      currentNode = currentNode.next;
    }

    listString += "null";

    return listString;
  }

  insertAt(index, ...values) {
    const subHead = this.nodeAt(index);

    if (index > 0) {
      let preNode = this.nodeAt(index - 1);
      for (const value of values) {
        const newNode = new Node(value);

        preNode.next = newNode;
        preNode = preNode.next;
      }

      preNode.next = subHead;
    } else if (index === 0) {
      this.prepend(values[0]);

      let preNode = this.nodeAt(index);
      for (let i = 1; i < values.length - 1; i++) {
        const newNode = new Node(values[i]);

        preNode.next = newNode;
        preNode = newNode;
      }
      preNode.next = subHead;
    }
  }

  removeAt(index) {
    const tailListHead = this.nodeAt(index + 1);

    const headListTail = this.nodeAt(index - 1);

    headListTail.next = tailListHead;
  }
}
