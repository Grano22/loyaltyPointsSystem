abstract class UseCaseResult<T> {
    public static success<T>(details: T) { return new SuccessResult<T>(details); }
    public static failure(errors: Error[]) { return new FailureResult(errors); }

    get isSuccess() { return false; }
    get isFailure() { return false; }
    get details(): never|T { throw new Error("Cannot access details of a failure result."); }
    get errors(): Error[] { return []; }

    protected constructor() {
    }
}

class SuccessResult<T> extends UseCaseResult<T> {
    readonly #details: T;

    get isSuccess() { return true; }
    get details() { return this.#details; }

    constructor(details: T) {
        super();

        this.#details = details;
    }
}

class FailureResult extends UseCaseResult<any> {
    readonly #errors: Error[];

    get isFailure() { return true; }
    get errors() { return this.#errors; }

    constructor(errors: Error[]) {
        super();

        this.#errors = errors;
    }
}

export default UseCaseResult;