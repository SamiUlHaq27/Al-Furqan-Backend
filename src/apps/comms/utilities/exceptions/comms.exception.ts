export class EmailTemplateNotDefinedException<T> extends Error {
  public data?: T;
  constructor(options?: { message?: string; data?: T }) {
    super(options?.message);
    this.data = options?.data;
  }
}
