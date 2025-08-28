var turn = 0;
var run = false;
let player1_wins = 0;
let player2_wins = 0;

var playground = [
    [-1, -1, -1],
    [-1, -1, -1],
    [-1, -1, -1]
]


function toggle() {
    let new_value = !turn;
    turn = new_value;

    const player1 = document.getElementById("player1");
    const player2 = document.getElementById("player2");

    if(turn){
        player1.classList.remove("giveTurn");
        player2.classList.add("giveTurn");
    }else{
        player2.classList.remove("giveTurn");
        player1.classList.add("giveTurn");
    }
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
        player1_wins++;
        winnerr.innerHTML = `<div style="background-color:blue">Zero  Win</div>`;
    } else if (winner == 1) {
        player2_wins++;
              
        winnerr.innerHTML = `<div style="background-color:pink;
       ">cross  Win</div>`;
    }
    else if(winner == -1)
    {
        winnerr.innerHTML = `<div style ="background-color:blue"> Game Tie</div>`
    }

    const wins1 = document.getElementById("count1");
    wins1.innerHTML = `${player1_wins}`;
    var wins2 = document.getElementById("count2");
    wins2.innerHTML = `${player2_wins}`

    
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
        //TODO: tie logic is wrong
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
    turnbox.innerHTML = `<div id="player1" class="turn giveTurn" >Player 1
            <br>
            <p id="count1">0</p>
        </div>
        <div id="player2" class="turn">Player 2 <br>
            <p id="count2">0</p>
        </div>`


}



function gameStart() {
run = true;
    let input_p1_name = document.getElementById("user1").value;
    let input_p2_name = document.getElementById("user2").value;
    let turnbox = document.getElementById("nameTurnBox");
    turnbox.innerHTML = `<div id="player1" class="turn giveTurn" >${input_p1_name}
            <br>
            <p id="count1">0</p>
        </div>
    <div id="player2" class="turn">${input_p2_name} <br>
            <p id="count2">0</p>
        </div>`

    

}
function Restart() {
    run = true;
    playground = [
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1]
    ]
    let restart = document.getElementById("matrix");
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







