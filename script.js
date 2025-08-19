var turn = 0;
var run = true;

var playground = [
    [-1, -1, -1],
    [-1, -1, -1],
    [-1, -1, -1]
]


function toggle() {
    let new_value = !turn;
    turn = new_value;
}




function playTurn(row, col) {


    if (run == false) {
        console.log("game is already over");
        return;
    }

    if (playground[row][col] != -1) {
        console.log("Error you connot put your symbol here. its already filled!!");
        return;
    }


    var id = String(row) + "," + String(col);
    var box = document.getElementById(id);

    if (turn == 0) {
        box.innerHTML = `<img src="assets/zero.jpg" style=" height: 100px;
                width: 100px;">`;
    } else {
        box.innerHTML = `<img src="assets/cross.png"  style=" height: 100px;
                width: 100px;">`;
    }

    playground[row][col] = turn;
    toggle();
    console.log(playground);

    let winner = decideWinner();


    if (winner != -1) {
        run = false;

    }
    const winnerr = document.getElementById("loseWon");
    
    if (winner == 0) {
        
        winnerr.innerHTML = `<div style="background-color:green">Zero  Win</div>`;
    } else if (winner == 1) {
        
        winnerr.innerHTML = `<div style="background-color:green">cross  Win</div>`;
    }


    if (turn) {
        document.getElementById("player1").classList.remove("giveTurn");
        document.getElementById("player2").classList.add("giveTurn");
    } else {
        document.getElementById("player1").classList.add("giveTurn");
        document.getElementById("player2").classList.remove("giveTurn");
    }
}

function Tie() {

}

function decideWinner() {

    //columns

    if (playground[0][0] != -1 && playground[0][0] == playground[0][1] && playground[0][0] == playground[0][2]) {
        return playground[0][0];
    }
    else if (playground[0][1] != -1 && playground[0][1] == playground[1][1] && playground[0][1] == playground[2][1]) {

        return playground[0][1];
    }
    else if (playground[0][2] != -1 && playground[0][2] == playground[1][2] && playground[0][2] == playground[2][2]) {
        return playground[0][2];
    }

    else if (playground[0][0] != -1 && playground[0][0] == playground[1][0] && playground[0][0] == playground[2][0]) {
        return playground[0][0];
    }

    else if (playground[1][0] != -1 && playground[1][0] == playground[1][1] && playground[1][0] == playground[1][2]) {
        return playground[1][0];
    }

    else if (playground[2][0] != -1 && playground[2][0] == playground[2][1] && playground[2][0] == playground[2][2]) {
        return playground[2][0];
    }
    else if (playground[0][0] != -1 && playground[0][0] == playground[1][1] && playground[0][0] == playground[2][2]) {
        return playground[0][0];
    }
    else if (playground[2][0] != -1 && playground[2][0] == playground[1][1] && playground[2][0] == playground[0][2]) {
        return playground[2][0];
    } else {
        return -1;
    }
}


function refreshGame() {
    playground = [
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1]
    ]

    let matrix = document.getElementById("matrix");

    matrix.innerHTML = `<table border="1" <tr>
            <td class="box" id="0,0" onclick="playTurn(0,0)"></td>
            <TD class="box" id="0,1" onclick="playTurn(0,1)"></TD>
            <td class="box" id="0,2" onclick="playTurn(0,2)"></td>
            </tr>
            <tr>

                <td class="box" id="1,0" onclick="playTurn(1,0)"></td>
                <td class="box" id="1,1" onclick="playTurn(1,1)"></td>
                <td class="box" id="1,2" onclick="playTurn(1,2)"></td>
            </tr>
            <tr>
                <td class="box" id="2,0" onclick="playTurn(2,0)"></td>
                <td class="box" id="2,1" onclick="playTurn(2,1)"></td>
                <td class="box" id="2,2" onclick="playTurn(2,2)"></td>
            </tr>
        </table>
        <br>
`


    document.getElementById("inputHolders").innerHTML = `
        <input type="text" placeholder="First user" class="user" id="user1" ><br>
        <input type="text" placeholder="Second user" class="user" id="user2">
    `

    let turnbox = document.getElementById("nameTurnBox");
    turnbox.innerHTML = `<div id="player1" class="turn giveTurn">Player 1</div>
            <div id="player2" class="turn">Player 2</div>`


}



function gameStart() {
    
    let input_p1_name = document.getElementById("user1").value;
    let input_p2_name = document.getElementById("user2").value;

    document.getElementById("player1").innerHTML = input_p1_name;
    document.getElementById("player2").innerHTML = input_p2_name;

}
function Restart(){
    run = true;
    playground = [
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1]
    ]
    let restart  = document.getElementById("matrix");
    restart.innerHTML = `<table border="1" <tr>
            <td class="box" id="0,0" onclick="playTurn(0,0)"></td>
            <TD class="box" id="0,1" onclick="playTurn(0,1)"></TD>
            <td class="box" id="0,2" onclick="playTurn(0,2)"></td>
            </tr>
            <tr>

                <td class="box" id="1,0" onclick="playTurn(1,0)"></td>
                <td class="box" id="1,1" onclick="playTurn(1,1)"></td>
                <td class="box" id="1,2" onclick="playTurn(1,2)"></td>
            </tr>
            <tr>
                <td class="box" id="2,0" onclick="playTurn(2,0)"></td>
                <td class="box" id="2,1" onclick="playTurn(2,1)"></td>
                <td class="box" id="2,2" onclick="playTurn(2,2)"></td>
            </tr>
        </table>
        <br>
`
}
