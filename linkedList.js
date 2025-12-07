import { Node } from "./node.js";

export class LinkedList {
    constructor() {
        this.size = 0;
        this.head = null;
        this.tail = null;
    }

    // Adds a node at the end of the list
    append(value) {
        const node = new Node(value);

        if (!this.head) {
            this.head = this.tail = node;
            this.size++;
            return;
        }

        this.tail.next = node;
        this.tail = node;
        this.size++;
    }

    // Adds a node at the start of the list
    prepend(value) {
        const node = new Node(value);

        if (!this.head) {
            this.head = this.tail = node;
            this.size++;
            return;
        }

        node.next = this.head;
        this.head = node;
        this.size++;
    }

    // Returns the size of the linked list
    size() {
        return this.size;
    }

    // Returns the head
    head() {
        return this.head;
    }

    // Returns the tail
    tail() {
        return this.tail;
    }

    // Returns the node at the given index
    at(index) {
        let current = this.head;
        for (let i = 0; i < this.size; i++) {
            if (index < 0) {
                return console.error(`${index} is not a valid input.`);
            };

            if (index > this.size) {
                return console.error(`${index} is out of bounds of the LinkedList`);
            }

            current = current.next;
        }
    }

    // Removes last element
    pop() {
        if (!this.head) {
            return;
        }

        if (this.head === this.tail) {
            this.head = this.tail = null;
            this.size--;
            return;
        }

        let previous = this.head;
        let current = this.head.next;

        while (current.next !== null) {
            previous = current;
            current = current.next;
        }

        previous.next = null;
        this.tail = previous;
        this.size--;
    }

    // Returns true if value is found, false if not
    contains(value) {
        if (!this.head) {
            return;
        }

        let current = this.head;
        while (current.next !== null) {
            if (current.value === value) {
                return true;
            }
            current = current.next;
        }

        return false;
    }

    // Returns value or null if not found
    find(value) {
        if (!this.head) {
            return;
        }

        let current = this.head;
        let count = 0;

        do {
            if (current.value === value) {
                return count;
            }
            count++;
            current = current.next;

        } while (current !== null)

        return null;
    }

    // Prints Linked List - (e.g - ( 5 ) -> ( 3 ) -> ( 2 ) -> null
    toString() {
        let string = "";

        let current = this.head;
        while (current !== null) {
            string += `( ${current.value} ) -> `
            if (current.next === null) {
                string += current.next;
            }
            current = current.next;
        }

        return string;
    }

    // Inserts value at given index
    insertAt(value, index) {
        if (index > this.size || index < 0) {
            return console.error('Out of bounds');
        }

        const node = new Node(value);

        if (index === 0) {
            node.next = this.head;
            this.head = node;
            this.size++;
            return;
        }


        let current = this.head;
        let count = 0;
        while (count < index - 1) {
            current = current.next;
            count++;
        }

        node.next = current.next;
        current.next = node;
        this.size++;
    }

    // Removes at given index
    removeAt(index) {
        if (index > this.size || index < 0) {
            return console.error('Out of bounds');
        }

        if (index === 0) {
            this.head = this.head.next;
            this.size--;
            return;
        }

        let current = this.head;
        let count = 0;
        while (count < index - 1) {
            current = current.next;
            count++;
        }

        if (current.next) {
            current.next = current.next.next;
            this.size--;
        }
    }

    log(method) {
        console.log(method);
    }
};
