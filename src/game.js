import * as hangman from "./hangman.js";
import * as hangmanDOM from "./hangmanDOM.js";
import * as keyboard from "./keyboard.js";

let guesses = "";
function init(area) {
	area.innerHTML = "";
	guesses = ""
	let guessArea = document.createElement("div")
	function onKeyPress(key) {
		console.log(key);
		guesses += key;
		guessArea.innerHTML = "";
		hangmanDOM.display(hangman.guess(guesses), guessArea);
		if (hangman.isWin(guesses)) {
			alert("YOU WIN!!!!!");
			hangman.nextWord();
			init(area);
		}
		let wrongCount = hangman.countWrongInputs(guesses);
		hangmanDOM.draw(wrongCount, guessArea);
		if (wrongCount >= 6) {alert("YOU LOSE!!!!")} // Janky I know, I just want to get this done for assignment
	}
	let keyboardDOM = keyboard.keyboard(onKeyPress);
	hangmanDOM.display(hangman.guess(""), guessArea);
	area.appendChild(guessArea)
	area.appendChild(keyboardDOM)
}

export default init;
