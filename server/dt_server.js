let dt = {
  // Lấy toàn bộ đối tượng Date hiện tại
  now: () => new Date(),

  // Lấy ISO String (Chuẩn quốc tế)
  getUTCNow: () => new Date().toISOString(),

  // Lấy giờ, phút, giây (định dạng 00:00:00)
  getTimeNow: () => {
    const d = new Date();
    return d.toTimeString().split(" ")[0];
  },

  // Lấy Ngày/Tháng/Năm (định dạng DD/MM/YYYY)
  getDateNow: () => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
  },

  // Lấy chi tiết từng thành phần
  getYearNow: () => new Date().getFullYear(),

  // Trả về tên tháng hoặc số tháng
  getMonthNow: (isName = false) => {
    const d = new Date();
    return isName
      ? d.toLocaleString("default", { month: "long" })
      : d.getMonth() + 1;
  },

  getDayNow: () => new Date().getDate(),
  getHoursNow: () => new Date().getHours(),
  getMinutesNow: () => new Date().getMinutes(),
  getSecondsNow: () => new Date().getSeconds(),

  // Lấy thứ trong tuần (Tên đầy đủ)
  getWeekdayNow: () =>
    new Date().toLocaleDateString("vi-VN", { weekday: "long" }),

  // Lấy Timestamp (miligiây)
  getTimestamp: () => Date.now(),

  getNow_dt: () => new Date(),
  getUTCNow_dt: () => {
    const now = new Date();
    return new Date(now.getTime() + now.getTimezoneOffset() * 60000);
  },

  getUTCNowWithFormat: (format = "yyyy-MM-dd hh:mm:ss") => {
    const now = new Date();

    // Các thành phần UTC
    const values = {
      yyyy: now.getUTCFullYear(),
      MM: String(now.getUTCMonth() + 1).padStart(2, "0"),
      dd: String(now.getUTCDate()).padStart(2, "0"),
      hh: String(now.getUTCHours()).padStart(2, "0"),
      mm: String(now.getUTCMinutes()).padStart(2, "0"),
      ss: String(now.getUTCSeconds()).padStart(2, "0"),
    };

    // Thay thế các từ khóa trong chuỗi format bằng giá trị tương ứng
    return format.replace(/yyyy|MM|dd|hh|mm|ss/g, (match) => values[match]);
  },

  getNowWithFormat: (format = "yyyy-MM-dd hh:mm:ss") => {
    const now = new Date();

    // Các thành phần UTC
    const values = {
      yyyy: now.getFullYear(),
      MM: String(now.getMonth() + 1).padStart(2, "0"),
      dd: String(now.getDate()).padStart(2, "0"),
      hh: String(now.getHours()).padStart(2, "0"),
      mm: String(now.getMinutes()).padStart(2, "0"),
      ss: String(now.getSeconds()).padStart(2, "0"),
    };

    // Thay thế các từ khóa trong chuỗi format bằng giá trị tương ứng
    return format.replace(/yyyy|MM|dd|hh|mm|ss/g, (match) => values[match]);
  },

  toString: (dateTime, format = "yyyy-MM-dd hh:mm:ss") => {
    if (!dateTime) return "";
    const d = new Date(dateTime);
    if (isNaN(d.getTime())) return "";

    const values = {
      yyyy: d.getFullYear(),
      MM: String(d.getMonth() + 1).padStart(2, "0"),
      dd: String(d.getDate()).padStart(2, "0"),
      hh: String(d.getHours()).padStart(2, "0"),
      mm: String(d.getMinutes()).padStart(2, "0"),
      ss: String(d.getSeconds()).padStart(2, "0"),
    };

    return format.replace(/yyyy|MM|dd|hh|mm|ss/g, (match) => values[match]);
  },

  toDateTime: (param1) => {
    if (!param1) return null;
    if (param1 instanceof Date) return param1;

    if (typeof param1 === "string") {
      // Handle yyyyMMdd format
      if (/^\d{8}$/.test(param1)) {
        const y = parseInt(param1.substring(0, 4));
        const m = parseInt(param1.substring(4, 6)) - 1;
        const day = parseInt(param1.substring(6, 8));
        return new Date(y, m, day);
      }

      // Extract all numbers from the string
      const parts = param1.match(/\d+/g);
      if (parts && parts.length >= 3) {
        const y = parseInt(parts[0]);
        const m = parseInt(parts[1]) - 1;
        const day = parseInt(parts[2]);
        const h = parts.length > 3 ? parseInt(parts[3]) : 0;
        const min = parts.length > 4 ? parseInt(parts[4]) : 0;
        const s = parts.length > 5 ? parseInt(parts[5]) : 0;
        return new Date(y, m, day, h, min, s);
      }
    }

    const d = new Date(param1);
    return isNaN(d.getTime()) ? null : d;
  },
};

module.exports = dt;

// Mở rộng kiểu Date để có thể gọi .toString('yyyy-MM-dd') trực tiếp
const nativeToString = Date.prototype.toString;
Date.prototype.toString = function (format = "yyyy-MM-dd hh:mm:ss") {
  if (typeof format === "string") {
    const values = {
      yyyy: this.getFullYear(),
      MM: String(this.getMonth() + 1).padStart(2, "0"),
      dd: String(this.getDate()).padStart(2, "0"),
      hh: String(this.getHours()).padStart(2, "0"),
      mm: String(this.getMinutes()).padStart(2, "0"),
      ss: String(this.getSeconds()).padStart(2, "0"),
    };
    return format.replace(/yyyy|MM|dd|hh|mm|ss/g, (match) => values[match]);
  }
  return nativeToString.call(this);
};

Date.prototype.toStringUTC = function (format = "yyyy-MM-dd hh:mm:ss") {
  const values = {
    yyyy: this.getUTCFullYear(),
    MM: String(this.getUTCMonth() + 1).padStart(2, "0"),
    dd: String(this.getUTCDate()).padStart(2, "0"),
    hh: String(this.getUTCHours()).padStart(2, "0"),
    mm: String(this.getUTCMinutes()).padStart(2, "0"),
    ss: String(this.getUTCSeconds()).padStart(2, "0"),
  };
  return format.replace(/yyyy|MM|dd|hh|mm|ss/g, (match) => values[match]);
};
