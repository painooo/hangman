import state0 from "./states/state0.png";
import state1 from "./states/state1.png";
import state2 from "./states/state2.png";
import state3 from "./states/state3.png";
import state4 from "./states/state4.png";
import state5 from "./states/state5.png";
import state6 from "./states/state6.png";

function draw(i, area) {
	let states = [state0, state1, state2, state3, state4, state5, state6];
	let state = document.createElement("img");
	state.src = states[i];
	area.appendChild(state);
}

function display(guess, area) {
	let disp = document.createElement("h1");
	disp.textContent = guess;
	disp.className = "guess"
	area.appendChild(disp);
}

export {draw, display};
