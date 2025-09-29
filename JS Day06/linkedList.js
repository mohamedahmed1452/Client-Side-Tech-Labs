


function Node(value) {
  this.value = value;
  this.next = null;
}
function LinkedList() {
  this.head = null;
  this.size = 0;

  this.push = function(value) {
  const newNode = new Node(value);

  if (this.head === null) {
    this.head = newNode;
  } else {
    let current = this.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode;
  }
  this.size++;
  }


this.remove = function(value) {
  if (this.head === null) {
    return ;
  }
  if (this.head.value === value) {
    this.head = this.head.next;
    this.size--;
    return ;
  }
  let current = this.head;
  while (current.next !== null && current.next.value !== value) {
    current = current.next;
  }

  if (current.next !== null) {
    current.next = current.next.next;
    this.size--;
  }
}

this.print = function() {
  let current = this.head;
  let cartona = "";
  while (current !== null) {
    cartona += current.value + " ";
    current = current.next;
  }
  cartona += "null";
  console.log(cartona);
}


}

const lst = new LinkedList();

lst.push(10);
lst.push(20);
lst.push(30);
lst.print();

lst.remove(20);
lst.print();


