import LoyaltyPointsRedemptionUseCase from "../../src/LoyaltyPointsProcessing/LoyaltyPointsRedemptionUseCase";
import InMemoryCustomerRepository from "../../src/CustomerManagement/InMemoryCustomerRepository";
import CustomerRepository from "../../src/CustomerManagement/CustomerRepository";
import Customer from "../../src/CustomerManagement/Customer";

describe('Test loyalty points redemption', () => {
    const withUsersFixtures= <T extends CustomerRepository>(repository: T) => {
        return repository
            .add(new Customer('1', 100))
        ;
    }

    test('Balance is reduced correctly to 0', () => {
        // Arrange
        const customerRepository = withUsersFixtures(new InMemoryCustomerRepository());
        const useCase = new LoyaltyPointsRedemptionUseCase(customerRepository);

        // Act
        const result = useCase.execute('1', 100);

        // Assert
        expect(result.details.newBalance).toEqual(0);
        expect(result.details.notices).toEqual([]);
    });

    test('Balance was reduced below 10 points and notice were shown', () => {
        // Arrange
        const customerRepository = withUsersFixtures(new InMemoryCustomerRepository());
        const useCase = new LoyaltyPointsRedemptionUseCase(customerRepository);

        // Act
        const result = useCase.execute('1', 95);

        // Assert
        expect(result.details.newBalance).toEqual(5);
        expect(result.details.notices).toEqual(['Warning: Customer user123 has a low balance: 5 points.']);
    });

    test('Balance cannot be reduced under 0', () => {
        // Arrange
        const customerRepository = withUsersFixtures(new InMemoryCustomerRepository());
        const useCase = new LoyaltyPointsRedemptionUseCase(customerRepository);

        // Act
        const result = useCase.execute('1', 200);

        // Assert
        expect(result.errors.map(e => e.message)).toEqual(['Customer does not have enough points, available: 100']);
        expect(customerRepository.findById('1')!.balance).toEqual(100);
    });

    test('User cannot redeem negative points', () => {
        // Arrange
        const customerRepository = withUsersFixtures(new InMemoryCustomerRepository());
        const useCase = new LoyaltyPointsRedemptionUseCase(customerRepository);

        // Act
        const result = useCase.execute('1', -50);

        // Assert
        expect(result.errors.map(e => e.message)).toEqual(['Cannot spend negative points']);
        expect(customerRepository.findById('1')!.balance).toEqual(100);
    });
});