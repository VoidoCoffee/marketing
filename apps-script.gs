// Lưu dữ liệu KPI vào một file kpi-data.json trong Google Drive của bạn.
function file_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('fileId');
  if (id) return DriveApp.getFileById(id);
  var f = DriveApp.createFile('kpi-data.json', '{}');
  props.setProperty('fileId', f.getId());
  return f;
}
function doGet() {
  return ContentService.createTextOutput(file_().getBlob().getDataAsString())
    .setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  file_().setContent(e.postData.contents);
  return ContentService.createTextOutput('ok');
}
