// Actual logic for the hangman
// Has a wordlist which functions will iterate for the current word
// guess(chrs) function will take which chars have been guessed (no repeats) and return the wordlist in order, if not the character will be replaced with _
// getIncorrectGuesses(chrs) function will take a list of chars and count how many do not show up in the current word
// isWin(chrs) will take the list of chrs,  use the guess function and if the *wrong* character shows up then false else true
let wordlist = ["paella", "valencia", "pan"]
let i = 0;

function guess(chrs) {
	let string = "";
	for (const chr of wordlist[i]) {
		if (chrs.includes(chr)) {
			string += chr;
		} else {
			string += "%";
		}
	}
	return string
}
function countWrongInputs(chrs) {
	let incorrect = 0;
	for (const chr of chrs) {
		if (!wordlist[i].includes(chr)){
			incorrect += 1;
		}
	}
	return incorrect
}
function isWin(chrs) {
	if (guess(chrs).includes("%")) {
		return false;
	}
	return true;
}
function getWord() {
	return wordlist[i];
}
function nextWord() {
	i += 1;
}

export {guess, countWrongInputs, isWin, getWord, nextWord};
