export class OTPTooManyAttemptsException<T> extends Error {
  public data?: T;
  constructor(options?: { message?: string; data?: T }) {
    super(options?.message);
    this.data = options?.data;
  }
}

export class InvalidOTPException<T> extends Error {
  public data?: T;
  constructor(options?: { message?: string; data?: T }) {
    super(options?.message);
    this.data = options?.data;
  }
}

export class OTPExpiredException<T> extends Error {
  public data?: T;
  constructor(options?: { message?: string; data?: T }) {
    super(options?.message);
    this.data = options?.data;
  }
}
