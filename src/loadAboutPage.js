import steakImage from './steak.png';
import {loadMenuPage} from "./loadMenuPage.js";
import {loadHomePage} from "./loadHomePage.js";

export function loadAboutPage () {
    const nav = document.querySelector("nav");
    const mydiv = document.getElementById("content");

    const buttonNames = ["Home", "Menu", "About"];
    for (let i = 0; i < 3; i++) {
        const navButton = document.createElement("button");
        navButton.textContent = buttonNames[i];
        nav.appendChild(navButton);
        navButton.addEventListener("click", (e) => {
            // empty page
            nav.textContent = "";
            mydiv.textContent = "";
            // call new function
            if (e.target.textContent === "Home") {
                loadHomePage();
            } else if (e.target.textContent === "Menu") {
                loadMenuPage();
            } else if (e.target.textContent === "About") {
                loadAboutPage();
            }
        });
    }
    const title = document.createElement("h1");
    const paragraph = document.createElement("div");
    const image = document.createElement("img");
    title.textContent = "This is not a restaurant about page";
    paragraph.textContent = "3 - Even though this is called a \"Restaurant page\", I am actually just putting plane text here, this is because I am making this\n            for the Odin project and the main point of this is to practise using webpack and also adding HTML with javascript. So there is \n            no point me writing and designing a load of stuff for this";
    image.src = steakImage;
    image.alt = "Steak Picture";
    mydiv.appendChild(title);
    mydiv.appendChild(paragraph);
    mydiv.appendChild(image);
}