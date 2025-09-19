import Square from './Square'
import { useState } from 'react'
import Greetings  from './winner';
export default function Board() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext,setXIsNext]=useState(true);
  function handleClick(i) {
    
    if(board[i] || calculateWinner(board))
    {
        return;
    }

    const tempBoard = board.slice();
    if(xIsNext){
        tempBoard[i] = 'X';
        setBoard(tempBoard);
    }else{
        tempBoard[i] = 'O';
        setBoard(tempBoard);
    }
    if(calculateWinner(board))
    {
        if(xIsNext){
            return (<Greetings person='X'/>);
        }else{
            return (<Greetings person='O'/>);
        }
        
    }
    setXIsNext(!xIsNext);
  }

  function calculateWinner(board){
    console.log('hi');
    const testBoard=[
         [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
    ];

    for(let i=0;i<testBoard.length;i++){
        const [a,b,c]=testBoard[i];
        if(board[a]&&board[a]==board[b]&&board[a]==board[c]){
            return true;
        }
    }
    return false;
  }

  return (
    <>
      <div className='board-row'>
        <Square value={board[0]} onSquareClick={() => handleClick(0)} />
        <Square value={board[1]} onSquareClick={() => handleClick(1)} />
        <Square value={board[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className='board-row'>
        <Square value={board[3]} onSquareClick={() => handleClick(3)} />
        <Square value={board[4]} onSquareClick={() => handleClick(4)} />
        <Square value={board[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className='board-row'>
        <Square value={board[6]} onSquareClick={() => handleClick(6)} />
        <Square value={board[7]} onSquareClick={() => handleClick(7)} />
        <Square value={board[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}
