"use strict";

const websiteBody = document.body;

const headingOne = document.querySelector("h1");

websiteBody.style.background = "yellow";

headingOne.style.fontSize = "3rem";
headingOne.style.color = "Maroon";

const paragraph = document.querySelector("p");

/* Find <p>-elementet og gem det i en variabel */

paragraph.style.fontSize = "2rem"
paragraph.style.fontWeight = "700"

/* Find de tre <li>-elementer ved hjælp af deres id */

const listItemOne = document.querySelector('#list-item-one');
const listItemTwo = document.querySelector('#list-item-two');
const listItemThree = document.querySelector('#list-item-three');

/*Giv hvert listeelement sin egen list-style-type */

listItemOne.style.listStyleType = 'circle';
listItemTwo.style.listStyleType = 'dics';
listItemThree.style.listStyleType = 'square';

/* Find <ul>-elementet og gem det i en variabel */

const ulElement = document.querySelector("ul");

ulElement.style.fontSize = "22px";


