"""Simple 2-player Tic Tac Toe game (command-line).

Players take turns entering row and column numbers (1-3).
The first player to get three in a row (horizontal, vertical, diagonal) wins.
If the board fills with no winner, the game is a tie.
"""


def display_board(board):
    """Print the 3x3 board with row/column indices."""
    print("\n  1   2   3")
    for i, row in enumerate(board, start=1):
        print(i, " " + " | ".join(row))
        if i < 3:
            print("  ---+---+---")
    print()


def player_input(player, board):
    """
    Prompt the player for a move and validate input.
    Returns a tuple (row_index, col_index).
    """
    while True:
        raw = input(
            f"Player {player}, enter row and column (e.g. '2 3'): ").strip()
        parts = raw.split()
        if len(parts) != 2:
            print("Please enter two numbers separated by space (row col).")
            continue
        try:
            r = int(parts[0])
            c = int(parts[1])
        except ValueError:
            print("Please enter valid integers for row and column.")
            continue
        if not (1 <= r <= 3 and 1 <= c <= 3):
            print("Row and column must be between 1 and 3.")
            continue
        if board[r-1][c-1] != " ":
            print("That cell is already taken. Choose another one.")
            continue
        return r-1, c-1


def check_win(board, player):
    """Return True if `player` has a winning line on the board."""
    # Check rows
    for row in board:
        if all(cell == player for cell in row):
            return True
    # Check columns
    for col in range(3):
        if all(board[row][col] == player for row in range(3)):
            return True
    # Check diagonals
    if all(board[i][i] == player for i in range(3)):
        return True
    if all(board[i][2 - i] == player for i in range(3)):
        return True
    return False


def check_tie(board):
    """Return True if the board is full and there is no winner."""
    return all(cell != " " for row in board for cell in row)


def switch_player(player):
    """Return the other player symbol."""
    return "O" if player == "X" else "X"


def play():
    """Main game loop."""
    board = [[" " for _ in range(3)] for _ in range(3)]
    current = "X"  # X starts; change to "O" to let O start
    print("Welcome to Tic Tac Toe!")
    while True:
        display_board(board)
        row, col = player_input(current, board)
        board[row][col] = current

        if check_win(board, current):
            display_board(board)
            print(f"Player {current} wins! Congratulations!")
            break

        if check_tie(board):
            display_board(board)
            print("It's a tie!")
            break

        current = switch_player(current)


if __name__ == "__main__":
    play()
