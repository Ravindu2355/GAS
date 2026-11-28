const BOT_TOKEN=PropertiesService.getScriptProperties().getProperty("BOT_TOKEN");
const TG_URL="https://api.telegram.org/bot"+BOT_TOKEN;

function telegram(method,args){
  const r=UrlFetchApp.fetch(TG_URL+"/"+method,{
    method:"post",
    contentType:"application/json",
    payload:JSON.stringify(args||{}),
    muteHttpExceptions:true
  });
  try{return JSON.parse(r.getContentText())}
  catch(e){return{ok:false,error_code:r.getResponseCode(),description:r.getContentText()}}
}

const tg={
  raw:(m,a)=>telegram(m,a||{}),

  getMe:()=>telegram("getMe"),
  getUpdates:a=>telegram("getUpdates",a),
  setWebhook:(url,a)=>telegram("setWebhook",{url,...a}),
  deleteWebhook:a=>telegram("deleteWebhook",a),
  getWebhookInfo:()=>telegram("getWebhookInfo"),
  logOut:()=>telegram("logOut"),
  close:()=>telegram("close"),

  sendMessage:(chatId,text,a)=>telegram("sendMessage",{chat_id:chatId,text,...a}),
  forwardMessage:(chatId,fromChatId,messageId,a)=>telegram("forwardMessage",{chat_id:chatId,from_chat_id:fromChatId,message_id:messageId,...a}),
  forwardMessages:(chatId,fromChatId,messageIds,a)=>telegram("forwardMessages",{chat_id:chatId,from_chat_id:fromChatId,message_ids:messageIds,...a}),
  copyMessage:(chatId,fromChatId,messageId,a)=>telegram("copyMessage",{chat_id:chatId,from_chat_id:fromChatId,message_id:messageId,...a}),
  copyMessages:(chatId,fromChatId,messageIds,a)=>telegram("copyMessages",{chat_id:chatId,from_chat_id:fromChatId,message_ids:messageIds,...a}),

  editMessageText:(chatId,messageId,text,a)=>telegram("editMessageText",{chat_id:chatId,message_id:messageId,text,...a}),
  editMessageCaption:(chatId,messageId,caption,a)=>telegram("editMessageCaption",{chat_id:chatId,message_id:messageId,caption,...a}),
  editMessageMedia:(chatId,messageId,media,a)=>telegram("editMessageMedia",{chat_id:chatId,message_id:messageId,media,...a}),
  editMessageReplyMarkup:(chatId,messageId,reply_markup)=>telegram("editMessageReplyMarkup",{chat_id:chatId,message_id:messageId,reply_markup}),
  deleteMessage:(chatId,messageId)=>telegram("deleteMessage",{chat_id:chatId,message_id:messageId}),
  deleteMessages:(chatId,messageIds)=>telegram("deleteMessages",{chat_id:chatId,message_ids:messageIds}),

  sendPhoto:(chatId,photo,a)=>telegram("sendPhoto",{chat_id:chatId,photo,...a}),
  sendAudio:(chatId,audio,a)=>telegram("sendAudio",{chat_id:chatId,audio,...a}),
  sendDocument:(chatId,document,a)=>telegram("sendDocument",{chat_id:chatId,document,...a}),
  sendVideo:(chatId,video,a)=>telegram("sendVideo",{chat_id:chatId,video,...a}),
  sendAnimation:(chatId,animation,a)=>telegram("sendAnimation",{chat_id:chatId,animation,...a}),
  sendVoice:(chatId,voice,a)=>telegram("sendVoice",{chat_id:chatId,voice,...a}),
  sendVideoNote:(chatId,video_note,a)=>telegram("sendVideoNote",{chat_id:chatId,video_note,...a}),
  sendSticker:(chatId,sticker,a)=>telegram("sendSticker",{chat_id:chatId,sticker,...a}),

  sendLocation:(chatId,latitude,longitude,a)=>telegram("sendLocation",{chat_id:chatId,latitude,longitude,...a}),
  sendVenue:(chatId,latitude,longitude,title,address,a)=>telegram("sendVenue",{chat_id:chatId,latitude,longitude,title,address,...a}),
  sendContact:(chatId,phone_number,first_name,a)=>telegram("sendContact",{chat_id:chatId,phone_number,first_name,...a}),
  sendChatAction:(chatId,action,a)=>telegram("sendChatAction",{chat_id:chatId,action,...a}),

  answerCallbackQuery:(id,a)=>telegram("answerCallbackQuery",{callback_query_id:id,...a}),

  getFile:file_id=>telegram("getFile",{file_id}),
  getChat:chat_id=>telegram("getChat",{chat_id}),
  getChatAdministrators:chat_id=>telegram("getChatAdministrators",{chat_id}),
  getChatMember:(chat_id,user_id)=>telegram("getChatMember",{chat_id,user_id}),
  getChatMemberCount:chat_id=>telegram("getChatMemberCount",{chat_id}),
  leaveChat:chat_id=>telegram("leaveChat",{chat_id}),

  banChatMember:(chat_id,user_id,a)=>telegram("banChatMember",{chat_id,user_id,...a}),
  unbanChatMember:(chat_id,user_id,a)=>telegram("unbanChatMember",{chat_id,user_id,...a}),
  restrictChatMember:(chat_id,user_id,permissions,a)=>telegram("restrictChatMember",{chat_id,user_id,permissions,...a}),
  promoteChatMember:(chat_id,user_id,a)=>telegram("promoteChatMember",{chat_id,user_id,...a}),

  setChatTitle:(chat_id,title)=>telegram("setChatTitle",{chat_id,title}),
  setChatDescription:(chat_id,description)=>telegram("setChatDescription",{chat_id,description}),
  setChatPermissions:(chat_id,permissions)=>telegram("setChatPermissions",{chat_id,permissions}),
  setChatPhoto:(chat_id,photo)=>telegram("setChatPhoto",{chat_id,photo}),
  deleteChatPhoto:chat_id=>telegram("deleteChatPhoto",{chat_id}),
  pinChatMessage:(chat_id,message_id,a)=>telegram("pinChatMessage",{chat_id,message_id,...a}),
  unpinChatMessage:(chat_id,message_id)=>telegram("unpinChatMessage",{chat_id,message_id}),
  unpinAllChatMessages:chat_id=>telegram("unpinAllChatMessages",{chat_id}),

  setMyCommands:(commands,a)=>telegram("setMyCommands",{commands,...a}),
  getMyCommands:a=>telegram("getMyCommands",a),
  deleteMyCommands:a=>telegram("deleteMyCommands",a),
  setMyName:(name,a)=>telegram("setMyName",{name,...a}),
  getMyName:a=>telegram("getMyName",a),
  setMyDescription:(description,a)=>telegram("setMyDescription",{description,...a}),
  getMyDescription:a=>telegram("getMyDescription",a),
  setMyShortDescription:(short_description,a)=>telegram("setMyShortDescription",{short_description,...a}),
  getMyShortDescription:a=>telegram("getMyShortDescription",a),

  getStickerSet:name=>telegram("getStickerSet",{name}),
  getCustomEmojiStickers:custom_emoji_ids=>telegram("getCustomEmojiStickers",{custom_emoji_ids}),

  createForumTopic:(chat_id,name,a)=>telegram("createForumTopic",{chat_id,name,...a}),
  closeForumTopic:(chat_id,message_thread_id)=>telegram("closeForumTopic",{chat_id,message_thread_id}),
  reopenForumTopic:(chat_id,message_thread_id)=>telegram("reopenForumTopic",{chat_id,message_thread_id}),
  deleteForumTopic:(chat_id,message_thread_id)=>telegram("deleteForumTopic",{chat_id,message_thread_id}),
  editForumTopic:(chat_id,message_thread_id,a)=>telegram("editForumTopic",{chat_id,message_thread_id,...a}),

  setMessageReaction:(chat_id,message_id,a)=>telegram("setMessageReaction",{chat_id,message_id,...a})
};
