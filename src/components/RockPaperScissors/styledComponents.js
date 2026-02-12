import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #223a5f;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
  font-family: 'Bree Serif';
`

export const ScoreBoard = styled.div`
  width: 100%;
  max-width: 600px;
  background-color: transparent;
  border: 2px solid #ffffff;
  border-radius: 10px;
  padding: 20px;
  color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const ScoreText = styled.p`
  font-size: 18px;
  margin: 0;
`

export const ScoreValue = styled.p`
  font-size: 32px;
  margin: 0;
  font-family: 'Roboto';
  color: #223a5f;
  background-color: #ffffff;
  padding: 10px 15px;
  border-radius: 6px;
`

export const ChoicesContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 400px;
  margin-top: 60px;
  gap: 30px;
`

export const ChoiceButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
`

export const ChoiceImage = styled.img`
  width: 120px;
`

export const ResultContainer = styled.div`
  text-align: center;
  margin-top: 40px;
`

export const ResultImages = styled.div`
  display: flex;
  justify-content: center;
  gap: 60px;
  color: #ffffff;
`

export const ResultText = styled.p`
  font-size: 28px;
  color: #ffffff;
  margin-top: 30px;
`

export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  border: none;
  padding: 10px 25px;
  margin-top: 15px;
  cursor: pointer;
  border-radius: 6px;
  font-weight: bold;
`

export const RulesButton = styled.button`
  align-self: flex-end;
  margin-top: auto;
  background-color: transparent;
  border: 2px solid #ffffff;
  color: #ffffff;
  padding: 8px 20px;
  cursor: pointer;
  border-radius: 6px;
`

export const PopupContainer = styled.div`
  background-color: #ffffff;
  padding: 20px;
  position: relative;
`

export const CloseButton = styled.button`
  background: transparent;
  border: none;
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
`

export const RulesImage = styled.img`
  width: 300px;
`
