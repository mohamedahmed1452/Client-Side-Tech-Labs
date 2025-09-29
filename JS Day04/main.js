//1. Select the first <div> on the page using getElementsByTagName and log its innerHTML.
var divs = document.getElementsByTagName("div");
if (divs.length > 0) {
  console.log(divs[0].innerHTML);
}
//2. Using getElementById change the text of #my-p to "Hello DOM".
var element = document.getElementById("my-p");
if (element) {
  element.textContent = "Hello DOM";
}
//3. Use querySelector to select the element with class "target-div" and log its nodeName.
var element = document.querySelector(".target-div");
console.log(element.nodeName);

//4. Use querySelectorAll to count how many <div> elements exist; log the count.
var divs = document.querySelectorAll("div");
console.log(divs.length);

//5. Use getElementsByName on the email input (name="user-email") and set its value to "user@test.com".

var inputs = document.getElementsByName("user-email");
inputs[0].setAttribute("value", "user@test.com");

//6. Check if the text input has a "name" attribute; if not add name="user-name" via setAttribute.
var input = document.querySelector('input[type="text"]');
if (!input.hasAttribute("name")) {
  input.setAttribute("name", "user-name");
}

//7. Append the string " - UPDATED" to the existing innerText of #my-p (keep original text).
var element = document.getElementById("my-p");
element.innerText = element.innerText + " - UPDATED";

//8. Create Images slider that work automatically and with next/prev/start/stop buttons.

document.addEventListener("DOMContentLoaded", function () {
  var slider = document.getElementById("slider");
  var images = slider.getElementsByTagName("img");
  var currentIndex = 0;
  var intervalId = null;

  function showSlide(index) {
    for (var i = 0; i < images.length; i++) {
      images[i].className = "";
    }
    images[index].className = "active";
  }

  function nextSlide() {
    currentIndex++;
    if (currentIndex >= images.length) {
      currentIndex = 0;
    }
    showSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = images.length - 1;
    }
    showSlide(currentIndex);
  }

  function startSlider() {
    if (!intervalId) {
      intervalId = setInterval(nextSlide, 2000);
    }
  }

  function stopSlider() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  document.getElementById("next").onclick = function () {
    nextSlide();
  };

  document.getElementById("prev").onclick = function () {
    prevSlide();
  };

  document.getElementById("start").onclick = function () {
    startSlider();
  };

  document.getElementById("stop").onclick = function () {
    stopSlider();
  };

  startSlider();
});

//9. Set the placeholder of the text input to "Type your full name" using setAttribute.
document.addEventListener("DOMContentLoaded", function () {
  var input = document.querySelector('input[type="text"]');
  if (input) {
    input.setAttribute("placeholder", "Type your full name");
  }
});

//10. Log whether the email input has attribute "required"; if missing add it.

document.addEventListener("DOMContentLoaded", function () {
  var emailInput = document.querySelector('input[type="email"]');
  if (emailInput) {
    if (emailInput.hasAttribute("required")) {
      console.log("Email input is already required.");
    } else {
      console.log('Email input is NOT required. Adding "required" attribute.');
      emailInput.setAttribute("required", "");
    }
  }
});

//11. Write function getSelectedValue(selectId) returning the current selected option value.
function getSelectedValue(selectId) {
  var select = document.getElementById(selectId);
  if (select) {
    return select.value;
  }
  return null;
}
//12. Loop through all options of the select and log each option's text and value.
function logAllOptions(selectId) {
  var select = document.getElementById(selectId);
  if (select) {
    var options = select.options;
    for (var i = 0; i < options.length; i++) {
      console.log("Text: " + options[i].text + ", Value: " + options[i].value);
    }
  }
}
//13. Programmatically select the option with value "EG".
function selectOptionByValue(selectId, value) {
  var select = document.getElementById(selectId);
  if (select) {
    select.value = value;
  }
}

//14. Create function selectByText(selectId, text) that selects the first option whose text matches exactly.
function selectByText(selectId, text) {
  var select = document.getElementById(selectId);
  if (select) {
    var options = select.options;
    for (var i = 0; i < options.length; i++) {
      if (options[i].text === text) {
        select.selectedIndex = i;
        break;
      }
    }
  }
}

//15. Replace innerHTML of #div-2 with a <p><b>Bold Text</b></p> (ensure bold renders, not printed literally).
document.addEventListener("DOMContentLoaded", function () {
  var div2 = document.getElementById("div-2");
  if (div2) {
    div2.innerHTML = "<p><b>Bold Text</b></p>";
  }
});

//16. Add classes class-a and class-b to #div-2 then remove class-b (using classList).
document.addEventListener("DOMContentLoaded", function () {
  var div2 = document.getElementById("div-2");
  if (div2) {
    div2.classList.add("class-a", "class-b");
    div2.classList.remove("class-b");
  }
});

//17. Toggle class "hidden" on #div-2 twice; comment final visibility.

document.addEventListener("DOMContentLoaded", function () {
  var div2 = document.getElementById("div-2");

  div2.classList.toggle("hidden");

  div2.classList.toggle("hidden");

  // After toggling twice the hidden class is removed so #div-2 is visible
});

//18. Create function insertAfter(refNode, newNode) that inserts newNode immediately after refNode.
function insertAfter(refNode, newNode) {
  var parent = refNode.parentNode;
  if (parent) {
    if (refNode.nextSibling) {
      parent.insertBefore(newNode, refNode.nextSibling);
    } else {
      parent.appendChild(newNode);
    }
  }
}

//19. Create a new <div> saying "Dynamic Box" with yellow background and append inside #div-2.

document.addEventListener("DOMContentLoaded", function () {
  var div2 = document.getElementById("div-2");
  var newDiv = document.createElement("div");
  newDiv.innerText = "Dynamic Box";
  newDiv.style.backgroundColor = "yellow";
  newDiv.style.padding = "8px";
  newDiv.style.marginTop = "10px";
  div2.appendChild(newDiv);
});

//20. Insert a new <p> BEFORE the first child of #div-2 (insertBefore).

document.addEventListener("DOMContentLoaded", function () {
  var div2 = document.getElementById("div-2");

  var newP = document.createElement("p");
  newP.innerText = "MOHAMED AHMED SAYED.";

  div2.insertBefore(newP, div2.firstChild);
});

//21. Insert a <span> with text "AFTER END" right after #div-2 using insertAdjacentHTML.
document.addEventListener("DOMContentLoaded", function () {
  var div2 = document.getElementById("div-2");
  if (div2) {
    div2.insertAdjacentHTML("afterend", "<span>AFTER END</span>");
  }
});

//22. Form onsubmit: prevent default and log values of text, email, and select inputs.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("my-form");

  form.onsubmit = function (event) {
    event.preventDefault();

    var textInput = form.querySelector('input[type="text"]');
    var emailInput = form.querySelector('input[type="email"]');
    var selectInput = form.querySelector("select");

    console.log("Text:", textInput ? textInput.value : "");
    console.log("Email:", emailInput ? emailInput.value : "");
    console.log("Select:", selectInput ? selectInput.value : "");
  };
});

//23. Add input event on the text input that logs its length whenever it changes.
document.addEventListener("DOMContentLoaded", function () {
  var textInput = document.querySelector('input[type="text"]');
  if (textInput) {
    textInput.addEventListener("input", function () {
      console.log("Length:", this.value.length);
    });
  }
});
//24. Write validateEmailSimple(value) returning true if value contains both '@' and '.'; add 2 passing / 2 failing examples (comments).

function validateEmailSimple(value) {
  return value.indexOf("@") !== -1 && value.indexOf(".") !== -1;
}

console.log(validateEmailSimple("user@example.com"));
console.log(validateEmailSimple("abc.def@xyz.co"));

console.log(validateEmailSimple("userexample.com"));
console.log(validateEmailSimple("user@examplecom"));

//25. Create an element, append it to <div id="wrapper">
//   <p id="first">First</p>
//   <p id="second">Second</p>
// </div>

document.addEventListener("DOMContentLoaded", function () {
  var wrapper = document.getElementById("wrapper");
  if (wrapper) {
    var newP = document.createElement("p");
    newP.innerText = "Third";
    wrapper.appendChild(newP);
  }
});

//26. Clone #div-2 , set clone id="div-2-clone", and insert it after original using insertAfter.

function insertAfter(refNode, newNode) {
  var parent = refNode.parentNode;
  if (parent) {
    if (refNode.nextSibling) {
      parent.insertBefore(newNode, refNode.nextSibling);
    } else {
      parent.appendChild(newNode);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var originalDiv = document.getElementById("div-2");
  if (originalDiv) {
    var clone = originalDiv.cloneNode(true);
    clone.id = "div-2-clone";

    insertAfter(originalDiv, clone);
  }
});

//27. Highlight all text & email inputs (green border) in a function highlightInputs(form) and call it on DOMContentLoaded.
function highlightInputs(form) {
  if (!form) return;
  var inputs = form.querySelectorAll('input[type="text"], input[type="email"]');
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].style.border = "2px solid green";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var form = document.querySelector("form");
  highlightInputs(form);
});

//28. Build function buildCard(title, content) returning <div class="card"> with an <h3> and <p>; append two cards to body.
function buildCard(title, content) {
  var card = document.createElement("div");
  card.className = "card";

  var h3 = document.createElement("h3");
  h3.innerText = title;

  var p = document.createElement("p");
  p.innerText = content;

  card.appendChild(h3);
  card.appendChild(p);

  return card;
}

document.addEventListener("DOMContentLoaded", function () {
  var card1 = buildCard("Card One", "This is the content of card one.");
  var card2 = buildCard("Card Two", "This is the content of card two.");

  document.body.appendChild(card1);
  document.body.appendChild(card2);
});

//29. Add delegated click listener on body logging when a .card is clicked.
document.addEventListener("DOMContentLoaded", function () {
  document.body.addEventListener("click", function (event) {
    var target = event.target;
    while (target && target !== document.body) {
      if (target.classList && target.classList.contains("card")) {
        console.log("A .card was clicked:", target);
        break;
      }
      target = target.parentNode;
    }
  });
});

//30. Reflection (comment): Which two tasks were most challenging and why?

/*

The hardest tasks were the automatic image slider and the delegated click event.
The slider was tricky because I had to control timing and buttons smoothly.
The delegated event was hard because I had to understand event bubbling and how to detect clicks on dynamic elements.
Both helped me learn important JavaScript concepts for real projects.
*/

//31. create and unordered list dynamically with at 10 items, the odd list items should have class "odd" and even items "even", -create the two classes in your CSS file-

document.addEventListener("DOMContentLoaded", function () {
  var ul = document.createElement("ul");

  for (var i = 1; i <= 10; i++) {
    var li = document.createElement("li");
    li.innerText = "Item " + i;

    // Assign classes based on odd/even
    if (i % 2 === 1) {
      li.className = "odd";
    } else {
      li.className = "even";
    }

    ul.appendChild(li);
  }

  document.body.appendChild(ul);
});

//33-form contains 3 input name ,email and city and at click on button submit appear three div first contain my names and second contain my email and third contain my city

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("info-form");
  var output = document.getElementById("output");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    output.innerHTML = "";

    var name = form.elements["name"].value;
    var email = form.elements["email"].value;
    var city = form.elements["city"].value;

    var nameDiv = document.createElement("div");
    nameDiv.innerText = name;

    var emailDiv = document.createElement("div");
    emailDiv.innerText = email;

    var cityDiv = document.createElement("div");
    cityDiv.innerText = city;

    output.appendChild(nameDiv);
    output.appendChild(emailDiv);
    output.appendChild(cityDiv);
  });
});
