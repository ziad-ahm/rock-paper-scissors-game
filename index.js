document.title = "Rock Paper Scissors";

    const score = JSON.parse(localStorage.getItem('score')) || {
        wins : 0 ,
        losses : 0 ,
        ties : 0,
    };
    saveScore();


    function playGame(playerMove){

        const moves = {
            rock: '✊',
            paper: '✋',
            scissors: '✌️'
        };

        let randomNum = Math.random();
        let computerMove = '';
        let result = '';

        if(randomNum >= 0 && randomNum < 1/3){
            computerMove = 'rock';
        }
        else if(randomNum >= 1/3 && randomNum < 2/3){
            computerMove = 'paper';
        }
        else if(randomNum >= 2/3 && randomNum < 1){
            computerMove = 'scissors';
            
        }

        console.log('Player:' + playerMove);
        console.log('Computer:' + computerMove);

        if(playerMove === computerMove){
            result = 'Tie ⚠️';
        }
        else if(playerMove==='paper' && computerMove ==='rock' ||     
                playerMove==='rock' && computerMove ==='scissors' ||
                playerMove==='scissors' && computerMove ==='paper'){
            result = 'You win! ✅';
        }else{
            result = 'You Lose! ❌';
        }


        
        if (result === 'You win! ✅') {
            score.wins += 1;    
        }
        else if(result === 'Tie ⚠️'){
            score.ties += 1;
        }
        else if(result === 'You Lose! ❌'){
            score.losses += 1;
        }
        saveScore();

        console.log(`The Result: ${result}`);
        console.log(score);






        document.querySelector('.result').innerHTML =`
            ${result}<br><br>
            
            You ${moves[playerMove]}
            Computer ${moves[computerMove]}`;

    }
    
    function restartScore(){
        score.wins = 0;
        score.losses = 0 ;
        score.ties = 0 ;

        saveScore();
        document.querySelector('.result').innerHTML = '';

        console.log(score);

    }

    function saveScore(){
        localStorage.setItem('score', JSON.stringify(score));  
        document.querySelector('.score').innerHTML=`
        <p>Wins: ${score.wins}, Losses:${score.losses}, Ties:${score.ties}</p>`;

    }