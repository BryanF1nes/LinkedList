import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

const animals = ['Dog', 'Cat', 'Parrot', 'Lion', 'Snake', 'Elephant'];

animals.forEach((animal) => list.append(animal));

list.log(list.toString());
