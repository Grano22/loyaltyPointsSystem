import Customer from "./Customer";
import CustomerRepository from "./CustomerRepository";
import customer from "./Customer";

class InMemoryCustomerRepository implements CustomerRepository {
    readonly #customers: Map<String, Customer> = new Map();

    add(customer: Customer): this {
        this.#customers.set(customer.id, customer);

        return this;
    }

    findById(id: string): Customer|null {
        return this.#customers.get(id) || null;
    }
}

export default InMemoryCustomerRepository;