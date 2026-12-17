"""
Hangman game implemented with functions.

- Chooses a random word/phrase from a list
- Masks alphabetic characters with '*', leaving spaces/punctuation visible
- Accepts single-letter guesses and an optional full-word guess
- Prevents repeated guesses
- Shows ASCII gallows for up to 6 incorrect guesses
"""

import random
import string

WORDS = [
    'correction', 'childish', 'beach', 'python', 'assertive',
    'interference', 'complete', 'share', 'credit card', 'rush', 'south'
]

HANGMAN_PICS = [
    """
     +---+
     |   |
         |
         |
         |
         |
    ========""",
    """
     +---+
     |   |
     O   |
         |
         |
         |
    ========""",
    """
     +---+
     |   |
     O   |
     |   |
         |
         |
    ========""",
    """
     +---+
     |   |
     O   |
    /|   |
         |
         |
    ========""",
    """
     +---+
     |   |
     O   |
    /|\\  |
         |
         |
    ========""",
    """
     +---+
     |   |
     O   |
    /|\\  |
    /    |
         |
    ========""",
    """
     +---+
     |   |
     O   |
    /|\\  |
    / \\  |
         |
    ========"""
]
MAX_WRONG = len(HANGMAN_PICS) - 1


def choose_word(words_list):
    """Return a random choice from the provided list."""
    return random.choice(words_list)


def init_mask(word):
    """Return masked list for the word: letters->'*', others unchanged."""
    return ['*' if ch.isalpha() else ch for ch in word]


def display_hangman(wrong_guesses):
    """Print the ASCII hangman stage for the given number of wrong guesses."""
    print(HANGMAN_PICS[wrong_guesses])


def display_state(masked, wrong_guesses, guessed):
    """Show current game state to the player."""
    display_hangman(wrong_guesses)
    print("\nWord: ", " ".join(masked))
    if guessed:
        print("Guessed letters:", ", ".join(sorted(guessed)))
    print(f"Remaining incorrect guesses: {MAX_WRONG - wrong_guesses}\n")


def get_guess(guessed):
    """
    Prompt the player for a guess.
    Returns the guess in lowercase. Accepts:
      - single letter
      - multi-letter attempt (treated as a full-word guess)
    """
    while True:
        guess = input(
            "Guess a letter (or try the full word): ").strip().lower()
        if not guess:
            print("Please enter something.")
            continue
        # single letter validation
        if len(guess) == 1:
            if guess not in string.ascii_lowercase:
                print("Please enter a single alphabetic character (a-z).")
                continue
            if guess in guessed:
                print("You already guessed that letter. Try another.")
                continue
        return guess


def reveal_letters(word, word_lower, masked, letter):
    """
    Reveal all occurrences of letter in masked based on word_lower;
    preserve original casing.
    """
    revealed = False
    for i, ch in enumerate(word_lower):
        if ch == letter and masked[i] == '*':
            masked[i] = word[i]  # preserve original character from `word`
            revealed = True
    return revealed


def is_solved(masked):
    """Return True if there are no masked letters left."""
    return '*' not in masked


def main():
    word = choose_word(WORDS)
    word_lower = word.lower()
    masked = init_mask(word)
    guessed = set()
    wrong_guesses = 0

    print("Welcome to Hangman!")
    print(f"You have {MAX_WRONG} incorrect guesses allowed.\n")

    while True:
        display_state(masked, wrong_guesses, guessed)

        # Check end conditions
        if is_solved(masked):
            print("Congratulations — you solved it! The word was:", word)
            break
        if wrong_guesses >= MAX_WRONG:
            print("Game over. You've been hanged!")
            print("The correct word was:", word)
            break

        guess = get_guess(guessed)

        # Full-word attempt
        if len(guess) > 1:
            if guess == word_lower:
                print("\nCorrect! You guessed the full word!")
                print("The word was:", word)
                break
            else:
                print("That's not the word.")
                wrong_guesses += 1
                continue

        # Single-letter guess
        if reveal_letters(word, word_lower, masked, guess):
            guessed.add(guess)
            print("Good guess!\n")
        else:
            guessed.add(guess)
            wrong_guesses += 1
            print("Oops! That letter is not in the word.\n")


if __name__ == "__main__":
    main()
