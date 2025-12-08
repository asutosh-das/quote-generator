const quote = document.getElementById("qutoe");
const author = document.getElementById("author");

const api_url = "https://cors-anywhere.herokuapp.com/https://stoic.tekloon.net/stoic-quote";

async function getQuote(url) {
    const response = await fetch(url);
    var data = await response.json();
    // console.log(data); //see the JSON format of the quote
    quote.innerHTML = data.data.quote;
    author.innerHTML = data.data.author;
}
getQuote(api_url);

function tweet(){
    window.open("https://twitter.com/intent/tweet?text="+quote.innerHTML + "-----by"+author.innerHTML ,"Tweet Window","width=600,height=400");
}