/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/states/state0.png"
/*!*******************************!*\
  !*** ./src/states/state0.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"1004c181327683aeb9d0.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state0.png?\n}");

/***/ },

/***/ "./src/states/state1.png"
/*!*******************************!*\
  !*** ./src/states/state1.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"b5bf5c337c774153ec2f.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state1.png?\n}");

/***/ },

/***/ "./src/states/state2.png"
/*!*******************************!*\
  !*** ./src/states/state2.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"fba80b2ac5a5a2e11c2c.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state2.png?\n}");

/***/ },

/***/ "./src/states/state3.png"
/*!*******************************!*\
  !*** ./src/states/state3.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"1c646be6820ab4fb2d59.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state3.png?\n}");

/***/ },

/***/ "./src/states/state4.png"
/*!*******************************!*\
  !*** ./src/states/state4.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"24aec61c0a4591055ac6.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state4.png?\n}");

/***/ },

/***/ "./src/states/state5.png"
/*!*******************************!*\
  !*** ./src/states/state5.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"091708c8afa3cc8f8a08.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state5.png?\n}");

/***/ },

/***/ "./src/states/state6.png"
/*!*******************************!*\
  !*** ./src/states/state6.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"60cdb4eec7f58152a983.png\";\n\n//# sourceURL=webpack://hangman/./src/states/state6.png?\n}");

/***/ },

/***/ "./src/game.js"
/*!*********************!*\
  !*** ./src/game.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _hangman_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./hangman.js */ \"./src/hangman.js\");\n/* harmony import */ var _hangmanDOM_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./hangmanDOM.js */ \"./src/hangmanDOM.js\");\n/* harmony import */ var _keyboard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./keyboard.js */ \"./src/keyboard.js\");\n\n\n\n\nlet guesses = \"\";\nfunction init(area) {\n\tarea.innerHTML = \"\";\n\tguesses = \"\"\n\tlet guessArea = document.createElement(\"div\")\n\tfunction onKeyPress(key) {\n\t\tconsole.log(key);\n\t\tguesses += key;\n\t\tguessArea.innerHTML = \"\";\n\t\t_hangmanDOM_js__WEBPACK_IMPORTED_MODULE_1__.display(_hangman_js__WEBPACK_IMPORTED_MODULE_0__.guess(guesses), guessArea);\n\t\tif (_hangman_js__WEBPACK_IMPORTED_MODULE_0__.isWin(guesses)) {\n\t\t\talert(\"YOU WIN!!!!!\");\n\t\t\t_hangman_js__WEBPACK_IMPORTED_MODULE_0__.nextWord();\n\t\t\tinit(area);\n\t\t}\n\t\tlet wrongCount = _hangman_js__WEBPACK_IMPORTED_MODULE_0__.countWrongInputs(guesses);\n\t\t_hangmanDOM_js__WEBPACK_IMPORTED_MODULE_1__.draw(wrongCount, guessArea);\n\t\tif (wrongCount >= 6) {alert(\"YOU LOSE!!!!\")} // Janky I know, I just want to get this done for assignment\n\t}\n\tlet keyboardDOM = _keyboard_js__WEBPACK_IMPORTED_MODULE_2__.keyboard(onKeyPress);\n\t_hangmanDOM_js__WEBPACK_IMPORTED_MODULE_1__.display(_hangman_js__WEBPACK_IMPORTED_MODULE_0__.guess(\"\"), guessArea);\n\tarea.appendChild(guessArea)\n\tarea.appendChild(keyboardDOM)\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (init);\n\n\n//# sourceURL=webpack://hangman/./src/game.js?\n}");

/***/ },

/***/ "./src/hangman.js"
/*!************************!*\
  !*** ./src/hangman.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   countWrongInputs: () => (/* binding */ countWrongInputs),\n/* harmony export */   getWord: () => (/* binding */ getWord),\n/* harmony export */   guess: () => (/* binding */ guess),\n/* harmony export */   isWin: () => (/* binding */ isWin),\n/* harmony export */   nextWord: () => (/* binding */ nextWord)\n/* harmony export */ });\n// Actual logic for the hangman\n// Has a wordlist which functions will iterate for the current word\n// guess(chrs) function will take which chars have been guessed (no repeats) and return the wordlist in order, if not the character will be replaced with _\n// getIncorrectGuesses(chrs) function will take a list of chars and count how many do not show up in the current word\n// isWin(chrs) will take the list of chrs,  use the guess function and if the *wrong* character shows up then false else true\nlet wordlist = [\"paella\", \"valencia\", \"pan\"]\nlet i = 0;\n\nfunction guess(chrs) {\n\tlet string = \"\";\n\tfor (const chr of wordlist[i]) {\n\t\tif (chrs.includes(chr)) {\n\t\t\tstring += chr;\n\t\t} else {\n\t\t\tstring += \"%\";\n\t\t}\n\t}\n\treturn string\n}\nfunction countWrongInputs(chrs) {\n\tlet incorrect = 0;\n\tfor (const chr of chrs) {\n\t\tif (!wordlist[i].includes(chr)){\n\t\t\tincorrect += 1;\n\t\t}\n\t}\n\treturn incorrect\n}\nfunction isWin(chrs) {\n\tif (guess(chrs).includes(\"%\")) {\n\t\treturn false;\n\t}\n\treturn true;\n}\nfunction getWord() {\n\treturn wordlist[i];\n}\nfunction nextWord() {\n\ti += 1;\n}\n\n;\n\n\n//# sourceURL=webpack://hangman/./src/hangman.js?\n}");

/***/ },

/***/ "./src/hangmanDOM.js"
/*!***************************!*\
  !*** ./src/hangmanDOM.js ***!
  \***************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   display: () => (/* binding */ display),\n/* harmony export */   draw: () => (/* binding */ draw)\n/* harmony export */ });\n/* harmony import */ var _states_state0_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./states/state0.png */ \"./src/states/state0.png\");\n/* harmony import */ var _states_state1_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./states/state1.png */ \"./src/states/state1.png\");\n/* harmony import */ var _states_state2_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./states/state2.png */ \"./src/states/state2.png\");\n/* harmony import */ var _states_state3_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./states/state3.png */ \"./src/states/state3.png\");\n/* harmony import */ var _states_state4_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./states/state4.png */ \"./src/states/state4.png\");\n/* harmony import */ var _states_state5_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./states/state5.png */ \"./src/states/state5.png\");\n/* harmony import */ var _states_state6_png__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./states/state6.png */ \"./src/states/state6.png\");\n\n\n\n\n\n\n\n\nfunction draw(i, area) {\n\tlet states = [_states_state0_png__WEBPACK_IMPORTED_MODULE_0__, _states_state1_png__WEBPACK_IMPORTED_MODULE_1__, _states_state2_png__WEBPACK_IMPORTED_MODULE_2__, _states_state3_png__WEBPACK_IMPORTED_MODULE_3__, _states_state4_png__WEBPACK_IMPORTED_MODULE_4__, _states_state5_png__WEBPACK_IMPORTED_MODULE_5__, _states_state6_png__WEBPACK_IMPORTED_MODULE_6__];\n\tlet state = document.createElement(\"img\");\n\tstate.src = states[i];\n\tarea.appendChild(state);\n}\n\nfunction display(guess, area) {\n\tlet disp = document.createElement(\"h1\");\n\tdisp.textContent = guess;\n\tdisp.className = \"guess\"\n\tarea.appendChild(disp);\n}\n\n;\n\n\n//# sourceURL=webpack://hangman/./src/hangmanDOM.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _game_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./game.js */ \"./src/game.js\");\n\n\nroot = document.getElementById(\"root\");\n(0,_game_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(root)\n\n\n//# sourceURL=webpack://hangman/./src/index.js?\n}");

/***/ },

/***/ "./src/keyboard.js"
/*!*************************!*\
  !*** ./src/keyboard.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   keyboard: () => (/* binding */ keyboard)\n/* harmony export */ });\nfunction keyButton(chr, onClick) {\n\tlet btn = document.createElement(\"button\");\n\tbtn.textContent = chr\n\tbtn.addEventListener(\"click\", (event) => {\n\t\tonClick(chr.toLowerCase());\n\t\tbtn.disabled = true;\n\t})\n\treturn btn\n}\n\nfunction keyboard(onKeyPress) {\n\tlet topRow = \"QWERTYUIOP\";\n\tlet middleRow = \"ASDFGHJKL\";\n\tlet bottomRow = \"ZXCVBNM\";\n\tlet keyboardDOM = document.createElement(\"div\");\n\tkeyboardDOM.className = \"keyboard\";\n\tlet topRowDOM = document.createElement(\"div\");\n\ttopRowDOM.className = \"topRow\";\n\tlet middleRowDOM = document.createElement(\"div\");\n\tmiddleRowDOM.className = \"middleRow\";\n\tlet bottomRowDOM = document.createElement(\"div\");\n\tbottomRowDOM.className = \"bottomRow\";\n\tkeyboardDOM.appendChild(topRowDOM);\n\tkeyboardDOM.appendChild(middleRowDOM);\n\tkeyboardDOM.appendChild(bottomRowDOM);\n\n\tfor (let c of topRow) {\n\t\ttopRowDOM.appendChild(keyButton(c, onKeyPress))\n\t}\n\tfor (let c of middleRow) {\n\t\tmiddleRowDOM.appendChild(keyButton(c, onKeyPress))\n\t}\n\tfor (let c of bottomRow) {\n\t\tbottomRowDOM.appendChild(keyButton(c, onKeyPress))\n\t}\n\treturn keyboardDOM\n}\n\n;\n\n\n//# sourceURL=webpack://hangman/./src/keyboard.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			const currentScript = document.currentScript;
/******/ 			if (!currentScript || /^script$/i.test(currentScript.tagName)) {
/******/ 				scriptUrl = currentScript?.src;
/******/ 				if (!scriptUrl) {
/******/ 					const scripts = document.getElementsByTagName("script");
/******/ 					let i = scripts.length;
/******/ 					while (i && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[--i].src;
/******/ 				}
/******/ 			}
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;