const jokeBtn = document.getElementById("joke-btn");
const jokeElement = document.getElementById("joke");


function addStyle(){
    jokeElement.classList.add("styling")

}

function getJoke() {
    const xhr = new XMLHttpRequest();
    
    xhr.open("GET", "https://api.chucknorris.io/jokes/random");
    
    xhr.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 200) {
                jokeElement.innerHTML = JSON.parse(this.responseText).value;

                addStyle();
            } else {
                jokeElement.innerHTML = "Oops... something went wrong!"
            }
        }
    }
    
    xhr.send();
}

jokeBtn.addEventListener('click', getJoke);