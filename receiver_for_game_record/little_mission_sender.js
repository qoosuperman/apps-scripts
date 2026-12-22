// userProperty.setProperty('yearEndlineNotifyToken','<your line notify token>')
let token = userProperty.getProperty('yearEndlineNotifyToken')
// missionStart 用來控制任務開關
// userProperty.setProperty('missionStart','true')

let littleMissionsSheet = spreadSheet.getSheetByName('little_missions')

function sendLineNotify(messageText) {
  var options = {
    "method" : "post",
    "headers" : { "Authorization" : "Bearer " + token },
    "payload" : {
      "message" : `${messageText}`
    }
  }
  UrlFetchApp.fetch("https://notify-api.line.me/api/notify", options)
}

// 目前換打亂原本的 array 未來想換掉這行為
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function startMissionHandler(replyToken) {
  userProperty.setProperty('missionStart','true')
  replyLineMessage('已開始送任務', replyToken)
}

function endMissionHandler(replyToken) {
  userProperty.setProperty('missionStart','false')
  replyLineMessage('已關閉送任務', replyToken)
}

function missionSender() {
  if (userProperty.getProperty('missionStart') === 'false') { return }
  // 2/3 的機率不執行 => 每 10 分鐘執行的話平均半小時會有一題
  if (Math.floor(Math.random()*100)+1 > 33) { return }

  // 在任務中選擇沒有被標記 sended 的任務，隨機選出一個，送出後標記 sended
  let lastRow = littleMissionsSheet.getLastRow()
  let missionAndStates  = littleMissionsSheet.getRange(1,1, lastRow, 2).getValues()
  let missionsAndStateAndIndex = missionAndStates.map(function(missionAndState, i) {
    return [...missionAndState, i+1]
  })
  let possibleMiissions = missionsAndStateAndIndex.filter(missionAndStateAndIndex => missionAndStateAndIndex[1] !== 'sended')
  shuffle(possibleMiissions)
  let targetMissionAndStateAndIndex = possibleMiissions[0]
  sendLineNotify(targetMissionAndStateAndIndex[0])
  littleMissionsSheet.getRange(targetMissionAndStateAndIndex[2], 2).setValue('sended')
}
