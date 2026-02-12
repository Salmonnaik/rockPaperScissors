import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import {
  AppContainer,
  ScoreBoard,
  ScoreText,
  ScoreValue,
  ChoicesContainer,
  ChoiceButton,
  ChoiceImage,
  ResultContainer,
  ResultImages,
  ResultText,
  PlayAgainButton,
  RulesButton,
  PopupContainer,
  CloseButton,
  RulesImage,
} from './styledComponents'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class RockPaperScissors extends Component {
  state = {
    score: 0,
    isResultView: false,
    myChoice: null,
    opponentChoice: null,
    resultText: '',
  }

  getResult = (my, opponent) => {
    if (my === opponent) return 'IT IS DRAW'
    if (
      (my === 'ROCK' && opponent === 'SCISSORS') ||
      (my === 'SCISSORS' && opponent === 'PAPER') ||
      (my === 'PAPER' && opponent === 'ROCK')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  onClickChoice = id => {
    const myChoice = choicesList.find(each => each.id === id)

    const randomIndex = Math.floor(Math.random() * choicesList.length)
    const opponentChoice = choicesList[randomIndex]

    const result = this.getResult(myChoice.id, opponentChoice.id)

    this.setState(prevState => {
      let updatedScore = prevState.score
      if (result === 'YOU WON') updatedScore += 1
      else if (result === 'YOU LOSE') updatedScore -= 1

      return {
        score: updatedScore,
        isResultView: true,
        myChoice,
        opponentChoice,
        resultText: result,
      }
    })
  }

  onPlayAgain = () => {
    this.setState({isResultView: false})
  }

  renderPlayingView = () => (
    <ChoicesContainer>
      {choicesList.map(each => (
        <ChoiceButton
          key={each.id}
          data-testid={`${each.id.toLowerCase()}Button`}
          onClick={() => this.onClickChoice(each.id)}
        >
          <ChoiceImage src={each.imageUrl} alt={each.id} />
        </ChoiceButton>
      ))}
    </ChoicesContainer>
  )

  renderResultView = () => {
    const {myChoice, opponentChoice, resultText} = this.state

    return (
      <ResultContainer>
        <ResultImages>
          <div>
            <p>YOU</p>
            <ChoiceImage src={myChoice.imageUrl} alt="your choice" />
          </div>

          <div>
            <p>OPPONENT</p>
            <ChoiceImage src={opponentChoice.imageUrl} alt="opponent choice" />
          </div>
        </ResultImages>

        <ResultText>{resultText}</ResultText>
        <PlayAgainButton onClick={this.onPlayAgain}>PLAY AGAIN</PlayAgainButton>
      </ResultContainer>
    )
  }

  render() {
    const {score, isResultView} = this.state

    return (
      <AppContainer>
        <ScoreBoard>
          <h1>Rock Paper Scissors</h1>
          <div>
            <ScoreText>Score</ScoreText>
            <ScoreValue>{score}</ScoreValue>
          </div>
        </ScoreBoard>

        {isResultView ? this.renderResultView() : this.renderPlayingView()}

        <Popup modal trigger={<RulesButton>Rules</RulesButton>}>
          {close => (
            <PopupContainer>
              <CloseButton onClick={close}>
                <RiCloseLine />
              </CloseButton>
              <RulesImage
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
              />
            </PopupContainer>
          )}
        </Popup>
      </AppContainer>
    )
  }
}

export default RockPaperScissors
