# Hangman (:
- Prompt: create a hangman game
- What should it look like
    - The user types input through keyboard "buttons" (once button clicked, functionality should no longer exist for it)
    - Each time the user types an input that's wrong then part of the hangman is drawn (in order: post, head, body, left arm, right arm, left leg, right leg) as images (svgs, pngs, jpegs)
    - The status of the word should be displayed through boxes \[g\]\[o\]\[o\]\[\]\[b\]
- How should it work?
    - Hangman.js:
        - Have a local wordlist list and index variable
        - Have a function which returns the current word named "getWord()"
        - Have a function which takes all the inputs which it compares to the word and returns (ex: "goofball", input: "gol", output: "goo%%%ll") named "guess(chrs)"
        - Have a function which counts all the wrong inputs in the inputs named "countWrongInputs(chrs)"
        - Have a function which determines whether the player has won (if no % show up) named "isWin(chrs)"
        - Have a function which moves to the next word named "nextWord()"    
    - HangmanDOM.js:
        - Have a function which draws the parts of the hangman through iterating svgs with different states based on the number it recieves named "draw(num)"
        - Have a function which displays the boxes of the status of the current guess. named "display(guess)", Non-% characters are themselves, % is null/empty box
    - Keyboard.js:
        - Have a function which draws each key of the QWERTY keyboard in a div. Each key should call a callback with their inputs and disable themselves. Named "Keyboard(callback)"
    - Game.js:
        - Note: Imports all the other functions of the other files
        - Have a variable which stores the current guesses named "guesses"
        - Have a function which handles onKeyPress named "onKeyPress(key)"
            1. Add the key to guesses
            2. Redisplay guesses
            3. If isWin(guesses) then nextWord() and init()  
        - Have a function which intializes the game and takes in the "area" which keyboard and display are going to
            1. Clear the area
            2. keyboardDOM = Keyboard(onKeyPress)
            3. guessDOM = display(guess(""))
            4. Append elements to "area"
