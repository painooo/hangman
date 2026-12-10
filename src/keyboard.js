function keyButton(chr, onClick) {
	let btn = document.createElement("button");
	btn.textContent = chr
	btn.addEventListener("click", (event) => {
		onClick(chr.toLowerCase());
		btn.disabled = true;
	})
	return btn
}

function keyboard(onKeyPress) {
	let topRow = "QWERTYUIOP";
	let middleRow = "ASDFGHJKL";
	let bottomRow = "ZXCVBNM";
	let keyboardDOM = document.createElement("div");
	keyboardDOM.className = "keyboard";
	let topRowDOM = document.createElement("div");
	topRowDOM.className = "topRow";
	let middleRowDOM = document.createElement("div");
	middleRowDOM.className = "middleRow";
	let bottomRowDOM = document.createElement("div");
	bottomRowDOM.className = "bottomRow";
	keyboardDOM.appendChild(topRowDOM);
	keyboardDOM.appendChild(middleRowDOM);
	keyboardDOM.appendChild(bottomRowDOM);

	for (let c of topRow) {
		topRowDOM.appendChild(keyButton(c, onKeyPress))
	}
	for (let c of middleRow) {
		middleRowDOM.appendChild(keyButton(c, onKeyPress))
	}
	for (let c of bottomRow) {
		bottomRowDOM.appendChild(keyButton(c, onKeyPress))
	}
	return keyboardDOM
}

export {keyboard}
