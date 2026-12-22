function sendTextOnceHourMatch() {
  var currentHour = parseInt(new Date().getHours())
  var speadSheet = SpreadsheetApp.openById('1qWyrQlANRSHS8Z1ZJGpry0-3Ezscv3mk0bfhG7sAoJw')
  var sheet = speadSheet.getSheetByName('schedule')

  // 有內容的列有幾列(包括 header)
  var lastRowIndex = sheet.getLastRow()
  // 拿從A1到最後一列第二欄之間所有的值
  var dataRange = sheet.getRange(1, 1, lastRowIndex, 2)
  var data = dataRange.getValues()
  for(let i = 1; i < lastRowIndex; i++) {
    let row = data[i]
    let targetHour =row[0]
    if(targetHour === currentHour) {
      let text =row[1]
      SendLineNotify.sendLineNotify(text)
    }
  }
}

