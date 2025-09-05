import Customer from "./Customer";

interface CustomerRepository {
    add(customer: Customer): CustomerRepository;
    findById(id: string): Customer|null;
}

export default CustomerRepository;