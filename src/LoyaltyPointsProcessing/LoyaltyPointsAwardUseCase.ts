import CustomerRepository from "../CustomerManagement/CustomerRepository";
import UseCaseResult from "../Shared/UseCaseResult";

class LoyaltyPointsAwardUseCase {
    readonly #customerRepository: CustomerRepository;

    public constructor(
        CustomerRepository: CustomerRepository
    ) {
        this.#customerRepository = CustomerRepository;
    }

    public execute(customerId: string, howManyPointsToCharge: number): UseCaseResult<{ newBalance: Number }> {
        if (howManyPointsToCharge < 0) {
            return UseCaseResult.failure([new Error('Cannot charge negative points')]);
        }

        const customer = this.#customerRepository.findById(customerId);

        if (customer === null) {
            return UseCaseResult.failure([new Error('Customer not found')]);
        }

        const newBalance = customer.balance + howManyPointsToCharge;
        customer.updateBalance(newBalance);

        return UseCaseResult.success({ newBalance });
    }
}

export default LoyaltyPointsAwardUseCase;