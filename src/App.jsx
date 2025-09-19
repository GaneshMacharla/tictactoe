import React from 'react';
import './App.css';

import Board from '/components/board';

function App() {
 
  return(
   
      
    <div className='body'>
      <div>
      <h1>Tic-Tac-Toe</h1>
    </div>
    
    <Board/>
    </div>
   
  );
}

export default App;
