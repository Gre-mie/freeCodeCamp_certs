var inventoryBody = document.querySelector("#inventory-body")
var inventoryForm = document.getElementById("inventory-form")

// Adds a row with form information on form submission
inventoryForm.addEventListener("submit", (event) => {
  event.preventDefault()
  var formTitle = document.getElementById("form-book-title").value
  var formAuthor = document.getElementById("form-book-author").value
  var formCategory = document.getElementById("form-book-category").value

  // check form data values are not empty strings
  if (formTitle == "" || formAuthor == "" || formCategory == "") {
    console.log("WARNING: Form data incomplete upon submission")
  } else {
    addLineItem(formTitle, formAuthor, formCategory)
    inventoryForm.reset()
  }
})


// Appends a line item with info from inventory form on submit
function addLineItem(bookTitle, bookAuthor, bookCategory) { 
  var tableRow = document.createElement("tr")
  tableRow.classList.add("to-read")

  // Add title to row
  var title = document.createElement("td")
  var titleText = document.createTextNode(bookTitle)
  title.appendChild(titleText)
  tableRow.appendChild(title)

  // Add author to row
  var author = document.createElement("td")
  var authorText = document.createTextNode(bookAuthor)
  author.appendChild(authorText)
  tableRow.appendChild(author)
  
  // Add category to row
  var category = document.createElement("td")
  switch (bookCategory) {
    case "autobiography": 
      category.appendChild(document.createTextNode("Autobiography"))
      break;
    case "education":
      category.appendChild(document.createTextNode("Education"))
      break
    case "entertainment":
      category.appendChild(document.createTextNode("Entertainment"))
      break;
    case "other":
      category.appendChild(document.createTextNode("Other"))
      break;
    default:
      console.log("WARNING: Category could not be found")
  }
  tableRow.appendChild(category)

  // Add status to row (default status)
  var status = document.createElement("td")
  var statusChild = document.createElement("span")
  statusChild.classList.add("status")
  statusChild.appendChild(document.createTextNode("To Read"))
  status.appendChild(statusChild)
  tableRow.appendChild(status)

  // Add rate to row (default rate)
  var rate = document.createElement("td")
  var rateChild = document.createElement("span")
  rateChild.classList.add("rate")
  for (var i = 0; i < 3; i++) {
    rateChild.appendChild(document.createElement("span"))
  }
  rate.appendChild(rateChild)
  tableRow.appendChild(rate)

  inventoryBody.appendChild(tableRow)
}

