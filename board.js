const PLAYER_01 = 1;
const PLAYER_02 = 2;

class GameBoard {
    constructor(cols, rows) {
        this.cols = cols;
        this.rows = rows;
        this.cells = [];
        this.turn = PLAYER_01;
        this.gameOver = false;
    }

    draw(){
        let html = ''
        for (let row = 0; row < this.rows; row++) {
            html += '<tr>';
            this.cells[row] = [];
            for (let col = 0; col < this.cols; col++) {
                this.cells[row][col] = new Cell(row, col);
                html += '<td onclick="gameBoard.play('+row+','+ col+')" id="cell-'+row+'-'+col+'">';
                html += '</td>';
            }
            html += '</tr>';
        }
        document.getElementById('gameBoard').innerHTML = html;
    }
    play(x,y){
        if (this.gameOver){return;}
        if (this.cells[x][y].content === '*'){
            let html = ''
            if (this.turn === PLAYER_01){
                html = 'X';
                this.turn = PLAYER_02;
            } else {
                html = 'O';
                this.turn = PLAYER_01;
            }
            this.cells[x][y].setContent(html);
            document.getElementById('cell-'+x+'-'+y).innerHTML = html;
            if (this.checkWin(x, y)) {
                this.gameOver = true;
                setTimeout(() => {
                    alert("Người chơi " + html + " thắng!");
                }, 100);
            }
        } else {
            alert("ô đã được chọn");
        }
    }
    checkWin(x, y) {
        const html = this.cells[x][y].content;
        const directions = [
            [0, 1],
            [1, 0],
            [1, 1],
            [1, -1]
        ];

        for (let [dx, dy] of directions) {
            let count = 1;
            count += this.countSymbols(x, y, dx, dy, html);
            count += this.countSymbols(x, y, -dx, -dy, html);
            if (count >= 5) return true;
        }
        return false;
    }

    countSymbols(x, y, dx, dy, html) {
        let count = 0;
        let curX = x + dx;
        let curY = y + dy;

        while (
            curX >= 0 && curX < this.rows &&
            curY >= 0 && curY < this.cols &&
            this.cells[curX][curY].content === html
            ) {
            count++;
            curX += dx;
            curY += dy;
        }
        return count;
    }
}