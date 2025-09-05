import CustomerRepository from "../CustomerManagement/CustomerRepository";
import UseCaseResult from "../Shared/UseCaseResult";

class LoyaltyPointsRedemptionUseCase {
    readonly #customerRepository: CustomerRepository;

    public constructor(
        CustomerRepository: CustomerRepository
    ) {
        this.#customerRepository = CustomerRepository;
    }

    public execute(customerId: string, howManyPointsToSpend: number): UseCaseResult<{ newBalance: Number, notices: string[] }> {
        if (howManyPointsToSpend < 0) {
            return UseCaseResult.failure([new Error('Cannot spend negative points')]);
        }

        const customer = this.#customerRepository.findById(customerId);

        if (customer === null) {
            return UseCaseResult.failure([new Error('Customer not found')]);
        }

        if (customer.balance < howManyPointsToSpend) {
            return UseCaseResult.failure([new Error('Customer does not have enough points, available: ' + customer.balance)]);
        }

        const newBalance = customer.balance - howManyPointsToSpend;
        customer.updateBalance(newBalance);

        const notices: string[] = [];

        if (newBalance > 0 && newBalance <= 10) {
            notices.push(`Warning: Customer user123 has a low balance: ${newBalance} points.`);
        }

        return UseCaseResult.success({ newBalance, notices });
    }
}

export default LoyaltyPointsRedemptionUseCase;