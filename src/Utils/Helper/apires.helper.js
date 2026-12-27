class APIRES {
  constructor(statusCode, message, data, success = true) {
    ((this.statusCode = statusCode),
      (this.data = data),
      (this.message = message),
      (this.success = success));
  }
}

export { APIRES };
