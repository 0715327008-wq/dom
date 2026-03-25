console.log("Script started");

function start() {
    console.log("click");

    // Create heading h1
    let heading = document.createElement("h1");
   
    // Set the text of the heading
    heading.innerText = "Attendance";

   // Set some styles
   heading.style.color = "blue";
   heading.style.textDecoration = "underline";

    // Add heading to the page
    document.body.appendChild(heading);

    // Prompt for name
    let userName = prompt("Enter your name");
    console.log(userName);
}

function addName(newName) {
    
    //Create heading h2
    let heading = document.createElement("h2");
   
    // Set the text of the heading
    heading.innerText = "newName";

    // Set some styles
    heading.style.color = "lightblue"
    heading.style.textDecoration = "underline"

    // Add heading to page
    document.body.appendChild(heading);

}