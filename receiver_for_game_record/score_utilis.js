// 設定 sheet 相關變數
// userProperty.setProperty('score_sheet_id', '<my-sheet-id>')
let sheetId= userProperty.getProperty('score_sheet_id')
let spreadSheet =  SpreadsheetApp.openById(sheetId)
let scoreSheet = spreadSheet.getSheetByName('score')

function respondCurrentScore(replyToken) {
  let lastRow = scoreSheet.getLastRow()
  let data  = scoreSheet.getRange(1,1, lastRow, 2).getValues()
  data = data.map(arr => arr.join(':')).join("\n")
  replyLineMessage(data, replyToken)
}

function changeScoreHandler(line_text, replyToken) {
  let name = line_text.match(/^[a-zA-Z]*/)[0]
  let symbol = line_text.match(/(\+|-)/)[0]
  let amount = parseInt(line_text.match(/\d{1}$/)[0])

  // 先知道這個名字在哪裡(index)
  let lastRow = scoreSheet.getLastRow()
  let data  = scoreSheet.getRange(1,1, lastRow, 1).getValues().map(arr => arr[0])
  let index = data.indexOf(name)
  let currentScore = parseInt(scoreSheet.getRange(index + 1, 2).getValue())
  let newScore
  
  if(symbol === '+') {
    newScore = currentScore + amount
  } else {
    newScore = Math.max(currentScore - amount, 0)
  }
  scoreSheet.getRange(index + 1, 2).setValue(newScore)
  replyLineMessage('更新成功！', replyToken)
}
