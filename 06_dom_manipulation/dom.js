const title = document.getElementById("title");// and also expand like .id/.class/.classname/.getAtrribute('id')/setAtrribute("class",'test')

title.style.backgroundColor = 'green'//is just a syntax you can use so many attributes like paddin and all
title.textContent // you get all the text inside the element if there is any other element has the text that will be also shown 

title.innerHTML // it will show text and if any element is present that will also be shown
title.innerText //it will give the text which is shown on the web page

document.getElementsByClassName("test");// it return html collections it is different from the nodelist 
document.querySelector('h1') // so it will return the first h1 of the page
document.querySelector('#title')//this for the class selector
document.querySelector('.heading')//this for the id selector
const nodelist = document.querySelectorAll('li');//it will return all the li and return al nodelist which is look like and array

