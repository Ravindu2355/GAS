const BOT_TOKEN = PropertiesService.getScriptProperties()
  .getProperty("BOT_TOKEN");

const TG_URL = "https://api.telegram.org/bot" + BOT_TOKEN;


// ======================================================
// CORE
// ======================================================

function telegram(method, args) {
  args = args || {};

  const res = UrlFetchApp.fetch(
    TG_URL + "/" + method,
    {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(args),
      muteHttpExceptions: true
    }
  );

  const text = res.getContentText();

  try {
    return JSON.parse(text);
  } catch (e) {
    return {
      ok: false,
      error_code: res.getResponseCode(),
      description: text
    };
  }
}


// ======================================================
// TELEGRAM COMMANDS
// ======================================================

const tg = {

  // ----------------------------------------------------
  // GENERIC
  // ----------------------------------------------------

  raw: function(method, args) {
    return telegram(method, args);
  },


  // ----------------------------------------------------
  // GETTING UPDATES
  // ----------------------------------------------------

  getUpdates: function(args) {
    return telegram("getUpdates", args);
  },

  getWebhookInfo: function() {
    return telegram("getWebhookInfo", {});
  },

  setWebhook: function(url, args) {
    return telegram("setWebhook", Object.assign({
      url: url
    }, args || {}));
  },

  deleteWebhook: function(args) {
    return telegram("deleteWebhook", args);
  },


  // ----------------------------------------------------
  // BASIC
  // ----------------------------------------------------

  getMe: function() {
    return telegram("getMe", {});
  },

  logOut: function() {
    return telegram("logOut", {});
  },

  close: function() {
    return telegram("close", {});
  },


  // ----------------------------------------------------
  // MESSAGES
  // ----------------------------------------------------

  sendMessage: function(chatId, text, args) {
    return telegram("sendMessage", Object.assign({
      chat_id: chatId,
      text: text
    }, args || {}));
  },

  forwardMessage: function(chatId, fromChatId, messageId, args) {
    return telegram("forwardMessage", Object.assign({
      chat_id: chatId,
      from_chat_id: fromChatId,
      message_id: messageId
    }, args || {}));
  },

  forwardMessages: function(chatId, fromChatId, messageIds, args) {
    return telegram("forwardMessages", Object.assign({
      chat_id: chatId,
      from_chat_id: fromChatId,
      message_ids: messageIds
    }, args || {}));
  },

  copyMessage: function(chatId, fromChatId, messageId, args) {
    return telegram("copyMessage", Object.assign({
      chat_id: chatId,
      from_chat_id: fromChatId,
      message_id: messageId
    }, args || {}));
  },

  copyMessages: function(chatId, fromChatId, messageIds, args) {
    return telegram("copyMessages", Object.assign({
      chat_id: chatId,
      from_chat_id: fromChatId,
      message_ids: messageIds
    }, args || {}));
  },

  editMessageText: function(chatId, messageId, text, args) {
    return telegram("editMessageText", Object.assign({
      chat_id: chatId,
      message_id: messageId,
      text: text
    }, args || {}));
  },

  editMessageCaption: function(chatId, messageId, caption, args) {
    return telegram("editMessageCaption", Object.assign({
      chat_id: chatId,
      message_id: messageId,
      caption: caption
    }, args || {}));
  },

  editMessageMedia: function(chatId, messageId, media, args) {
    return telegram("editMessageMedia", Object.assign({
      chat_id: chatId,
      message_id: messageId,
      media: media
    }, args || {}));
  },

  editMessageReplyMarkup: function(chatId, messageId, replyMarkup) {
    return telegram("editMessageReplyMarkup", {
      chat_id: chatId,
      message_id: messageId,
      reply_markup: replyMarkup
    });
  },

  deleteMessage: function(chatId, messageId) {
    return telegram("deleteMessage", {
      chat_id: chatId,
      message_id: messageId
    });
  },

  deleteMessages: function(chatId, messageIds) {
    return telegram("deleteMessages", {
      chat_id: chatId,
      message_ids: messageIds
    });
  },


  // ----------------------------------------------------
  // CALLBACK
  // ----------------------------------------------------

  answerCallbackQuery: function(callbackQueryId, args) {
    return telegram("answerCallbackQuery", Object.assign({
      callback_query_id: callbackQueryId
    }, args || {}));
  },


  // ----------------------------------------------------
  // PHOTOS
  // ----------------------------------------------------

  sendPhoto: function(chatId, photo, args) {
    return telegram("sendPhoto", Object.assign({
      chat_id: chatId,
      photo: photo
    }, args || {}));
  },


  // ----------------------------------------------------
  // AUDIO
  // ----------------------------------------------------

  sendAudio: function(chatId, audio, args) {
    return telegram("sendAudio", Object.assign({
      chat_id: chatId,
      audio: audio
    }, args || {}));
  },


  // ----------------------------------------------------
  // DOCUMENT
  // ----------------------------------------------------

  sendDocument: function(chatId, document, args) {
    return telegram("sendDocument", Object.assign({
      chat_id: chatId,
      document: document
    }, args || {}));
  },


  // ----------------------------------------------------
  // VIDEO
  // ----------------------------------------------------

  sendVideo: function(chatId, video, args) {
    return telegram("sendVideo", Object.assign({
      chat_id: chatId,
      video: video
    }, args || {}));
  },


  // ----------------------------------------------------
  // ANIMATION
  // ----------------------------------------------------

  sendAnimation: function(chatId, animation, args) {
    return telegram("sendAnimation", Object.assign({
      chat_id: chatId,
      animation: animation
    }, args || {}));
  },


  // ----------------------------------------------------
  // VOICE
  // ----------------------------------------------------

  sendVoice: function(chatId, voice, args) {
    return telegram("sendVoice", Object.assign({
      chat_id: chatId,
      voice: voice
    }, args || {}));
  },


  // ----------------------------------------------------
  // VIDEO NOTE
  // ----------------------------------------------------

  sendVideoNote: function(chatId, videoNote, args) {
    return telegram("sendVideoNote", Object.assign({
      chat_id: chatId,
      video_note: videoNote
    }, args || {}));
  },


  // ----------------------------------------------------
  // STICKER
  // ----------------------------------------------------

  sendSticker: function(chatId, sticker, args) {
    return telegram("sendSticker", Object.assign({
      chat_id: chatId,
      sticker: sticker
    }, args || {}));
  },


  // ----------------------------------------------------
  // LOCATION
  // ----------------------------------------------------

  sendLocation: function(chatId, latitude, longitude, args) {
    return telegram("sendLocation", Object.assign({
      chat_id: chatId,
      latitude: latitude,
      longitude: longitude
    }, args || {}));
  },


  // ----------------------------------------------------
  // VENUE
  // ----------------------------------------------------

  sendVenue: function(
    chatId,
    latitude,
    longitude,
    title,
    address,
    args
  ) {
    return telegram("sendVenue", Object.assign({
      chat_id: chatId,
      latitude: latitude,
      longitude: longitude,
      title: title,
      address: address
    }, args || {}));
  },


  // ----------------------------------------------------
  // CONTACT
  // ----------------------------------------------------

  sendContact: function(
    chatId,
    phoneNumber,
    firstName,
    args
  ) {
    return telegram("sendContact", Object.assign({
      chat_id: chatId,
      phone_number: phoneNumber,
      first_name: firstName
    }, args || {}));
  },


  // ----------------------------------------------------
  // CHAT
  // ----------------------------------------------------

  getChat: function(chatId) {
    return telegram("getChat", {
      chat_id: chatId
    });
  },

  getChatAdministrators: function(chatId) {
    return telegram("getChatAdministrators", {
      chat_id: chatId
    });
  },

  getChatMember: function(chatId, userId) {
    return telegram("getChatMember", {
      chat_id: chatId,
      user_id: userId
    });
  },

  getChatMemberCount: function(chatId) {
    return telegram("getChatMemberCount", {
      chat_id: chatId
    });
  },

  leaveChat: function(chatId) {
    return telegram("leaveChat", {
      chat_id: chatId
    });
  },


  // ----------------------------------------------------
  // ADMIN
  // ----------------------------------------------------

  banChatMember: function(chatId, userId, args) {
    return telegram("banChatMember", Object.assign({
      chat_id: chatId,
      user_id: userId
    }, args || {}));
  },

  unbanChatMember: function(chatId, userId, args) {
    return telegram("unbanChatMember", Object.assign({
      chat_id: chatId,
      user_id: userId
    }, args || {}));
  },

  restrictChatMember: function(chatId, userId, permissions, args) {
    return telegram("restrictChatMember", Object.assign({
      chat_id: chatId,
      user_id: userId,
      permissions: permissions
    }, args || {}));
  },

  promoteChatMember: function(chatId, userId, args) {
    return telegram("promoteChatMember", Object.assign({
      chat_id: chatId,
      user_id: userId
    }, args || {}));
  },

  setChatAdministratorCustomTitle: function(
    chatId,
    userId,
    customTitle
  ) {
    return telegram("setChatAdministratorCustomTitle", {
      chat_id: chatId,
      user_id: userId,
      custom_title: customTitle
    });
  },

  setChatPermissions: function(chatId, permissions) {
    return telegram("setChatPermissions", {
      chat_id: chatId,
      permissions: permissions
    });
  },

  setChatTitle: function(chatId, title) {
    return telegram("setChatTitle", {
      chat_id: chatId,
      title: title
    });
  },

  setChatDescription: function(chatId, description) {
    return telegram("setChatDescription", {
      chat_id: chatId,
      description: description
    });
  },

  setChatPhoto: function(chatId, photo) {
    return telegram("setChatPhoto", {
      chat_id: chatId,
      photo: photo
    });
  },

  deleteChatPhoto: function(chatId) {
    return telegram("deleteChatPhoto", {
      chat_id: chatId
    });
  },

  pinChatMessage: function(chatId, messageId, args) {
    return telegram("pinChatMessage", Object.assign({
      chat_id: chatId,
      message_id: messageId
    }, args || {}));
  },

  unpinChatMessage: function(chatId, messageId) {
    return telegram("unpinChatMessage", {
      chat_id: chatId,
      message_id: messageId
    });
  },

  unpinAllChatMessages: function(chatId) {
    return telegram("unpinAllChatMessages", {
      chat_id: chatId
    });
  },


  // ----------------------------------------------------
  // BOT COMMANDS
  // ----------------------------------------------------

  setMyCommands: function(commands, args) {
    return telegram("setMyCommands", Object.assign({
      commands: commands
    }, args || {}));
  },

  getMyCommands: function(args) {
    return telegram("getMyCommands", args);
  },

  deleteMyCommands: function(args) {
    return telegram("deleteMyCommands", args);
  },

  setMyName: function(name, args) {
    return telegram("setMyName", Object.assign({
      name: name
    }, args || {}));
  },

  getMyName: function(args) {
    return telegram("getMyName", args);
  },

  setMyDescription: function(description, args) {
    return telegram("setMyDescription", Object.assign({
      description: description
    }, args || {}));
  },

  getMyDescription: function(args) {
    return telegram("getMyDescription", args);
  },

  setMyShortDescription: function(shortDescription, args) {
    return telegram("setMyShortDescription", Object.assign({
      short_description: shortDescription
    }, args || {}));
  },

  getMyShortDescription: function(args) {
    return telegram("getMyShortDescription", args);
  },


  // ----------------------------------------------------
  // FILE
  // ----------------------------------------------------

  getFile: function(fileId) {
    return telegram("getFile", {
      file_id: fileId
    });
  },


  // ----------------------------------------------------
  // STICKERS
  // ----------------------------------------------------

  getStickerSet: function(name) {
    return telegram("getStickerSet", {
      name: name
    });
  },

  getCustomEmojiStickers: function(customEmojiIds) {
    return telegram("getCustomEmojiStickers", {
      custom_emoji_ids: customEmojiIds
    });
  },


  // ----------------------------------------------------
  // FORUM
  // ----------------------------------------------------

  createForumTopic: function(chatId, name, args) {
    return telegram("createForumTopic", Object.assign({
      chat_id: chatId,
      name: name
    }, args || {}));
  },

  closeForumTopic: function(chatId, messageThreadId) {
    return telegram("closeForumTopic", {
      chat_id: chatId,
      message_thread_id: messageThreadId
    });
  },

  reopenForumTopic: function(chatId, messageThreadId) {
    return telegram("reopenForumTopic", {
      chat_id: chatId,
      message_thread_id: messageThreadId
    });
  },

  deleteForumTopic: function(chatId, messageThreadId) {
    return telegram("deleteForumTopic", {
      chat_id: chatId,
      message_thread_id: messageThreadId
    });
  },

  editForumTopic: function(chatId, messageThreadId, args) {
    return telegram("editForumTopic", Object.assign({
      chat_id: chatId,
      message_thread_id: messageThreadId
    }, args || {}));
  },


  // ----------------------------------------------------
  // REACTION
  // ----------------------------------------------------

  setMessageReaction: function(chatId, messageId, args) {
    return telegram("setMessageReaction", Object.assign({
      chat_id: chatId,
      message_id: messageId
    }, args || {}));
  },


  // ----------------------------------------------------
  // GENERIC MESSAGE ACTION
  // ----------------------------------------------------

  sendChatAction: function(chatId, action, args) {
    return telegram("sendChatAction", Object.assign({
      chat_id: chatId,
      action: action
    }, args || {}));
  }

};
