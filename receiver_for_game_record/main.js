let userProperty = PropertiesService.getUserProperties()

// line bot channel access token
// userProperty.setProperty('good_helper_token', 'token')
let channel_access_token = userProperty.getProperty('good_helper_token')

function isCurrentScoreInput(string) {
  return /^目前分數$/.test(string)
}

function isChangeScoreInput(string) {
  return /^[a-zA-Z]*(\+|-){1}\d{1}$/.test(string)
}

function isMissionStartInput(string) {
  return /^任務開始$/.test(string)
}

function isMissionEndInput(string) {
  return /^任務結束$/.test(string)
}

function isGameRuleInput(string) {
  return /^(德|智|體|群|美|歡迎)(\!|！)$/.test(string)
}

function sendErrorMessage(replyToken) {
  let replyText = `使用方式：
顯示目前分數：目前分數
顯示遊戲規則: ex. 德!/智!/體!/群!/美!
開始送小任務：任務開始
停止送小任務：任務結束
加減分：ex. Anthony+5 / Neila-5
`
  replyLineMessage(replyText, replyToken)
}

function doPost(e) {
  let msg = JSON.parse(e.postData.contents)
  let events = msg.events[0]
  let replyToken = events.replyToken // 回覆的 token
  let line_text = events.message.text // 抓取使用者傳的訊息內容

  if (isCurrentScoreInput(line_text)) {
    respondCurrentScore(replyToken)
  } else if (isChangeScoreInput(line_text)) {
    changeScoreHandler(line_text, replyToken)
  } else if (isMissionStartInput(line_text)) {
    startMissionHandler(replyToken)
  } else if (isMissionEndInput(line_text)) {
    endMissionHandler(replyToken)
  } else if (isGameRuleInput(line_text)) {
    gameRuleHandler(line_text, replyToken)
  } else {
    sendErrorMessage(replyToken)
  }
}
