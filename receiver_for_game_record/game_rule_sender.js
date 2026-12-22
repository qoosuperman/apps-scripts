function gameRuleHandler(line_text, replyToken) {
  let gameName = line_text.match(/^(德|智|體|群|美|歡迎)/)[0]
  let imageMapping = {
    "德": "https://i.imgur.com/nVFQPjQ.jpg",
    "智": "https://i.imgur.com/bGopvsu.jpg",
    "體": "https://i.imgur.com/vVBcEZS.jpg",
    "群": "https://i.imgur.com/MpIEE91.jpg",
    "美": "https://i.imgur.com/VsTN8uu.jpg",
    "歡迎": "https://i.imgur.com/UNALvsQ.jpg"
  }
  replyImage(imageMapping[gameName], replyToken)
}

function  replyImage(url, replyToken) {
  let payload = {
    replyToken: replyToken,
    messages: [{
      'type': 'image',
      'originalContentUrl': url,
      'previewImageUrl': url
    }]
  }
  replyWithPayloadAndToken(payload, replyToken)
}