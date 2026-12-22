let userProperty = PropertiesService.getUserProperties()
// userProperty.setProperty('poo_pee_sheet_id', '<my sheet id>')
let sheetId= userProperty.getProperty('poo_pee_sheet_id')
let spreadSheet = SpreadsheetApp.openById(sheetId)

function GetMilkAmountAndSendToN8N() {
  Logger.log(sheetId)  
}
