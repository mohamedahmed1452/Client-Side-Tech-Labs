// Node class
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// LinkedList class
class LinkedList {
  constructor() {
    this.head = null;
  }

  insertAtEnd(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = newNode;
    }
  }

  insertAtStart(value) {
    let newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  deleteValue(value) {
    if (!this.head) return;
    if (this.head.value == value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next && current.next.value != value) {
      current = current.next;
    }
    if (current.next) {
      current.next = current.next.next;
    }
  }

  search(value) {
    let current = this.head;
    while (current) {
      if (current.value == value) return true;
      current = current.next;
    }
    return false;
  }

  clear() {
    this.head = null;
  }

  toArray() {
    let arr = [];
    let current = this.head;
    while (current) {
      arr.push(current.value);
      current = current.next;
    }
    return arr;
  }
}

// LinkedList instance
let list = new LinkedList();

// DOM elements
const input = document.getElementById("valueInput");
const container = document.getElementById("listContainer");

function renderList() {
  container.innerHTML = "";
  let current = list.head;
  while (current) {
    let nodeDiv = document.createElement("div");
    nodeDiv.className = "node";
    nodeDiv.textContent = current.value;
    container.appendChild(nodeDiv);

    if (current.next) {
      let arrow = document.createElement("div");
      arrow.className = "arrow";
      arrow.innerHTML = "→";
      container.appendChild(arrow);
    }

    current = current.next;
  }
}

function insertAtEnd() {
  if (input.value) {
    list.insertAtEnd(input.value);
    input.value = "";
    renderList();
  }
}

function insertAtStart() {
  if (input.value) {
    list.insertAtStart(input.value);
    input.value = "";
    renderList();
  }
}

function deleteValue() {
  if (input.value) {
    list.deleteValue(input.value);
    input.value = "";
    renderList();
  }
}

function searchValue() {
  if (input.value) {
    let found = list.search(input.value);
    alert(
      found ? `Value ${input.value} found ` : `Value ${input.value} not found `
    );
    input.value = "";
  }
}

function clearList() {
  list.clear();
  renderList();
}
