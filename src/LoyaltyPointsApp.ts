import { parseArgs } from 'node:util';
import InMemoryCustomerRepository from "./CustomerManagement/InMemoryCustomerRepository";
import LoyaltyPointsRedemptionUseCase from "./LoyaltyPointsProcessing/LoyaltyPointsRedemptionUseCase";

const { positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {},
    allowPositionals: true
});

const customerRepository = new InMemoryCustomerRepository();

switch (positionals[0]) {
    case 'redeem':
        if (positionals.length !== 3) {
            console.error('Incomplete command, to redeem points you need to provide: redeem <accountId> <pointsToRedeem>');

            process.exit(1);
        }

        const accountId = positionals[1].trim();
        const pointsToRedeem = Number.parseInt(positionals[2]);

        const useCase = new LoyaltyPointsRedemptionUseCase(customerRepository);
        const result = useCase.execute(accountId, pointsToRedeem);

        break;
    case 'earn':
        break;
    default: console.error('Invalid command - ' + positionals[0]);
        process.exit(1);
}