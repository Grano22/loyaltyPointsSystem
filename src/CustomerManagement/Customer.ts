class Customer {
    readonly #id: string;
    #balance;

    constructor(id: string, balance: number) {
        this.#id = id;
        this.#balance = balance;
    }

    get id() {
        return this.#id;
    }

    get balance() {
        return this.#balance;
    }

    updateBalance(amount: number) {
        this.#balance = amount;
    }
}

export default Customer;