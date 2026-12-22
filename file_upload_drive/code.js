function doGet(e) {
  return HtmlService.createTemplateFromFile('form')
                    .evaluate()
                    .setTitle("檔案上傳 Anthony's drive")
}

// 讓 template 可以 include css / js 檔案
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent()
}

function uploadFilesAndRecord(form) {
  try {
    var sheetName = 'FileUploadedList'
    var foldername = 'UploadedFiles'

    let folder = getFolderOrCreateFolderByName(foldername)

    let blob = form.uploadFile;  // 拿到 form 夾帶過來的檔案，uploadFile 是屬性不是 function
    let subFolderName = form.id +'_'+ Utilities.formatDate(new Date(), 'GMT+8', 'yyyyMMdd\'TT\'HHmmss\'Z\'');
    let file = folder.createFolder(subFolderName).createFile(blob);
    file.setDescription('上傳者： ' + form.id + ' - ' + form.phone + ' - ' + form.email + ' - ' + form.dept);
    let fileUrl = file.getUrl();
    let fileName = file.getName();
    let DownloadUrl = 'https://docs.google.com/uc?export=download&confirm=no_antivirus&id=' + file.getId()

    let spreadSheet = getSheetOrCreateFolderByName(sheetName)

    let sheet = spreadSheet.getSheets()[0]
    let lastRow = sheet.getLastRow()
    let targetRange = sheet.getRange(lastRow + 1, 1, 1, 5).setValues([[new Date().toLocaleString(),form.id,fileName,fileUrl,DownloadUrl]])
    return '檔案上傳成功！'
  } catch (error) {
    return '檔案上傳失敗！ 原因：'+error.toString()
  }  
}

// The following are not public APIs

function getFolderOrCreateFolderByName(foldername) {
  // 使用 name 搜尋 folder 只有 getFoldersByName 可以用
  // 所以採用較不直觀的用法，如果有 next 表示有這個 folder 存在
  let folder_iterator = DriveApp.getFoldersByName(foldername)
  let folder
  if (folder_iterator.hasNext()) {
    folder = folder_iterator.next();
  } else {
    folder = DriveApp.createFolder(foldername);
  }
  return folder
}

let driveFolderId = '1B4W7d0Xr7XS6Gw5SdGXsaBdPqSdwigVj'
var driveFolder = DriveApp.getFolderById(driveFolderId)

function getSheetOrCreateFolderByName(sheetName) {
  let fileIterator = DriveApp.getFilesByName(sheetName);
  let sheetApp = ''
  while (fileIterator.hasNext())
  {
    var sheetFile = fileIterator.next();
    sheetApp = SpreadsheetApp.open(sheetFile);
  }
  if(sheetApp === '')
  {
    sheetApp = SpreadsheetApp.create(sheetName);
    sheetApp.getSheets()[0]
            .getRange(1, 1, 1, 5)
            .setValues([['上傳時間','姓名','檔案名稱','檔案網址','下載網址']]);

    let driveFolderId = '1B4W7d0Xr7XS6Gw5SdGXsaBdPqSdwigVj'
    var driveFolder = DriveApp.getFolderById(driveFolderId)

    // 上面還沒 create sheet，但這一步就會 create sheet 在自己的根目錄中
    var driveFile = DriveApp.getFileById(sheetApp.getId());
    driveFolder.addFile(driveFile);
    // 把根目錄的 sheet 移除
    DriveApp.getRootFolder().removeFile(driveFile);
  }
  return sheetApp
}
