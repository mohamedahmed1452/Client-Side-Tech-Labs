//1. Open a new window with a specific URL and size, then close it after 3 seconds using JavaScript.

var newWindow;
function openAndClose() {
  newWindow = window.open(
    "https://www.google.com/",
    "google",
    "width=600,height=400"
  );
  setTimeout(function () {
    if (newWindow && !newWindow.closed) newWindow.close();
  }, 3000);
}

//2. Display the browser's user agent string in an alert.
function showUserAgent() {
  alert(navigator.userAgent);
}

//3. Use `navigator` to detect if the browser is online or offline and log the result.
if (navigator.onLine) {
  console.log("Browser is online");
} else {
  console.log("Browser is offline");
}

//4. Write code to reload the current page after 5 seconds.

function reloadAfter5Seconds() {
  setTimeout(function () {
    location.reload();
  }, 5000);
}

//5. Get the current page URL, protocol, and hostname using `location` and log them.
function logLocationInfo() {
  console.log("URL:", location.href);
  console.log("Protocol:", location.protocol);
  console.log("Hostname:", location.hostname);
}
//6. Use `history` to go back one page, then forward one page (write the code, don't actually run /it).

function goBack() {
  history.back();
}

function goForward() {
  history.forward();
}

//7. Show the screen width and height in a div -change the div content- on the page.
function showScreenSize() {
  var width = screen.width;
  var height = screen.height;
  var div = document.getElementById("screenSize");
  div.innerHTML = "Width: " + width + "px, Height: " + height + "px";
}

//8. Use `setTimeout` to change the content of a hyperlink -a- with a new content after 2 seconds, and provide a button to cancel it.

var timeoutId;

function startChange() {
  timeoutId = setTimeout(function () {
    var link = document.getElementById("myLink");
    link.textContent = "FaceBook";
    link.href = "https://www.facebook.com/?locale=ar_AR";
  }, 2000);
}

function cancelChange() {
  clearTimeout(timeoutId);
}

//9. Use `setInterval` to update the time  on the page title every second, and a button to stop it.

var intervalId = setInterval(function () {
  var now = new Date();
  document.title = now.toLocaleTimeString();
}, 1000);

function stopTime() {
  clearInterval(intervalId);
}

//10. Show a confirm dialog asking "Do you want to continue?" and log the user's choice("user said yes", "user said no").
function askToContinue() {
  if (confirm("Do you want to continue?")) {
    console.log("user said yes");
  } else {
    console.log("user said no");
  }
}

//11. Select the first `<ul>` in the document and log its `childNodes` and `children` properties. Explain the difference in a comment.
function logUlChildren() {
  var ul = document.querySelector("ul");
  console.log(ul.childNodes);
  console.log(ul.children);
}

var ul = document.querySelector("ul");
console.log("childNodes:", ul.childNodes);
console.log("children:", ul.children);
//12. Write a function that logs the tag names of all direct child elements of `<body>`.
function logBodyChildTags() {
  var body = document.body;
  var children = body.children;
  for (var i = 0; i < children.length; i++) {
    console.log(children[i].tagName);
  }
}

logBodyChildTags();
//13. Given a parent element, loop through its `childNodes` and log only the nodes that are elements (not text/comments).

function logElementChildNodes(parent) {
  var nodes = parent.childNodes;
  for (var i = 0; i < nodes.length; i++) {
    if (nodes[i].nodeType === 1) {
      console.log(nodes[i]);
    }
  }
}
logElementChildNodes(document.body);
//14. Use `firstChild` and `firstElementChild` on a container and explain the difference in a comment.

document.addEventListener("DOMContentLoaded", function () {
  var container = document.querySelector("#container");

  console.log("firstChild:", container.firstChild);
  console.log("firstElementChild:", container.firstElementChild);
});

//15. Write code to get all `<li>` elements inside a `<ul>` using `children` and explain the difference.

var ul = document.querySelector("ul");
var liElements = ul.children;

for (var i = 0; i < liElements.length; i++) {
  console.log(liElements[i]);
}

//17. Write a function that logs all sibling elements of a given element (excluding itself).

function logSiblingElements(element) {
  var parent = element.parentNode;
  if (!parent) return;

  var siblings = parent.children;
  for (var i = 0; i < siblings.length; i++) {
    if (siblings[i] !== element) {
      console.log(siblings[i]);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var myElement = document.querySelector("li");
  logSiblingElements(myElement);
});

//18. Use `nextSibling` and `nextElementSibling` to traverse from the first child to the last child of a `<ul>`, logging each node.

var ul = document.querySelector("ul");

var node = ul.firstChild;
console.log("Using nextSibling:");
while (node) {
  console.log(node);
  node = node.nextSibling;
}

var elem = ul.firstElementChild;
console.log("Using nextElementSibling:");
while (elem) {
  console.log(elem);
  elem = elem.nextElementSibling;
}

//19. Count how many element children a given node has (not using `children.length`).
function countElementChildren(node) {
  var count = 0;
  var child = node.firstChild;
  while (child) {
    if (child.nodeType === 1) {
      count++;
    }
    child = child.nextSibling;
  }
  return count;
}

var ul = document.querySelector("ul");
console.log(countElementChildren(ul));

//20. Write a function that takes the first form element and logs the names and values of all its input fields using the `elements` collection.

function logFormInputs() {
  var form = document.forms[0];
  if (!form) return;

  var elements = form.elements;
  for (var i = 0; i < elements.length; i++) {
    var el = elements[i];
    if (el.name) {
      console.log("Name:", el.name, ", Value:", el.value);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  logFormInputs();
});

//21. Access all forms in the document using `document.forms` and log their names.
var forms = document.forms;
console.log(forms.length);
for (var i = 0; i < forms.length; i++) {
  console.log(forms[i].name || "(no name)");
}

//22. Access all images in the document using `document.images` and log their `src` attributes.
var images = document.images;
console.log(images.length);
for (var i = 0; i < images.length; i++) {
  console.log(images[i].src);
}
//23. Write a function that takes a form and disables all its input fields using the `elements` collection.

function disableFormInputs(form) {
  var elements = form.elements;
  for (var i = 0; i < elements.length; i++) {
    if (elements[i].tagName === "INPUT") {
      elements[i].disabled = true;
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var form = document.forms["myForm"];
  disableFormInputs(form);
});

//24. Use `Array.from` to convert `document.images` to an array and filter images with width > 100px.

var imagesArray = Array.from(document.images);
var filteredImages = imagesArray.filter(function (img) {
  return img.width > 100;
});

console.log(filteredImages);
