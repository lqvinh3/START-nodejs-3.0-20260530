let COMMON = {
  chatRedisKey: "chat_tu_van:product:1",

  stopWords: () => {
    return new Set([
      "của",
      "và",
      "cho",
      "với",
      "là",
      "một",
      "những",
      "các",
      "đã",
      "được",
      "có",
      "tại",
      "theo",
      "từ",
      "về",
      "ra",
      "vào",
      "a",
      "an",
      "the",
      "and",
      "or",
      "but",
      "for",
      "of",
      "to",
    ]);
  },

  // input const input = "áo thấm hút mồ hôi";
  // Output : ['áo thấm', 'áo thấm hút', 'áo thấm hút mồ', 'áo thấm hút mồ hôi', 'thấm hút', 'thấm hút mồ', 'thấm hút mồ hôi', 'hút mồ', 'hút mồ hôi', 'mồ hôi']
  GenerateSubPhrases: function (str) {
    // 1. Tách chuỗi thành mảng các từ đơn, loại bỏ khoảng trắng thừa
    const words = str.trim().split(/\s+/);
    const result = [];

    // 2. Vòng lặp xác định điểm bắt đầu (áo, rồi đến thấm, rồi đến hút...)
    for (let i = 0; i < words.length; i++) {
      // 3. Vòng lặp bốc các từ kế tiếp để ghép thành cụm
      // j bắt đầu từ i + 1 để lấy ít nhất 2 chữ (theo ví dụ của bạn)
      for (let j = i + 1; j < words.length; j++) {
        // Cắt mảng từ vị trí i đến j + 1 và nối lại bằng dấu cách
        const phrase = words.slice(i, j + 1).join(" ");
        result.push(phrase);
      }
    }

    return result;
  },

  clearnWords: function (text) {
    if (!text) return "";

    // 1. Trim() và thay Tab bằng Space
    text = text.trim().replace(/\t/g, " ");

    // 2. Xoá ký tự đặc biệt (GIỮ LẠI chữ cái Unicode, chữ số, và khoảng trắng)
    // [^\p{L}\p{N}\s] : Khớp với bất kỳ thứ gì KHÔNG phải là Chữ cái (L), Số (N), hoặc Khoảng trắng (s)
    // Cần thêm flag 'u' (unicode) ở cuối regex
    text = text.replace(/[^\p{L}\p{N}\s]/gu, "");

    // 4. Chuyển chữ thường và lọc stopWords
    text = text.toLowerCase();
    const stopWords = this.stopWords();

    const words = text.split(/\s+/);
    const filteredWords = words.filter((word) => word && !stopWords.has(word));

    return filteredWords.join(" ");
  },

  chat_error_catch: (error, sessionId, question) => {
    let obj = {
      status: "error",
      message: error?.message,
      sessionId: sessionId || "no_sessionID",
    };
    if (question) {
      obj.question = question;
    }
    return obj;
  },
  chat_success: (sessionId, answer, question) => {
    let obj = {
      status: "success",
      answer,
      question,
      sessionId: sessionId || "no_sessionID",
    };

    return obj;
  },
};

module.exports = COMMON;
