import InMemoryCustomerRepository from "../../src/CustomerManagement/InMemoryCustomerRepository";
import CustomerRepository from "../../src/CustomerManagement/CustomerRepository";
import Customer from "../../src/CustomerManagement/Customer";
import LoyaltyPointsAwardUseCase from "../../src/LoyaltyPointsProcessing/LoyaltyPointsAwardUseCase";

describe('Test loyalty points awarding', () => {
    const withUsersFixtures= <T extends CustomerRepository>(repository: T) => {
        return repository
            .add(new Customer('1', 0))
        ;
    }

    test('Points are charged up correctly', () => {
        // Arrange
        const customerRepository = withUsersFixtures(new InMemoryCustomerRepository());
        const useCase = new LoyaltyPointsAwardUseCase(customerRepository);

        // Act
        const result = useCase.execute('1', 100);

        // Assert
        expect(result.details.newBalance).toEqual(100);
        expect(customerRepository.findById('1')!.balance).toEqual(100);
    });

    test('Negative points are not allowed to charge', () => {
        // Arrange
        const customerRepository = withUsersFixtures(new InMemoryCustomerRepository());
        const useCase = new LoyaltyPointsAwardUseCase(customerRepository);

        // Act
        const result = useCase.execute('1', -50);

        // Assert
        expect(result.errors.map(e => e.message)).toEqual(['Cannot charge negative points']);
        expect(customerRepository.findById('1')!.balance).toEqual(0);
    });
});