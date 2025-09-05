import { parseArgs } from 'node:util';
import InMemoryCustomerRepository from "./CustomerManagement/InMemoryCustomerRepository";
import LoyaltyPointsRedemptionUseCase from "./LoyaltyPointsProcessing/LoyaltyPointsRedemptionUseCase";
import LoyaltyPointsAwardUseCase from "./LoyaltyPointsProcessing/LoyaltyPointsAwardUseCase";
import Customer from "./CustomerManagement/Customer";

const { positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {},
    allowPositionals: true
});

const customerRepository = new InMemoryCustomerRepository();

customerRepository.add(new Customer('1', 100));
customerRepository.add(new Customer('2', 400));
customerRepository.add(new Customer('3', 400));


if (typeof positionals[0] === 'undefined') {
    console.error('No command provided, please use redeem <accountId> <pointsToRedeem> or earn <accountId> <pointsToEarn>');
    process.exit(1);
}

switch (positionals[0]) {
    case 'redeem': {
        if (positionals.length !== 3) {
            console.error('Incomplete command, to redeem points you need to provide: redeem <accountId> <pointsToRedeem>');

            process.exit(1);
        }

        if (!/\d/.test(positionals[2])) {
            console.error('Invalid <pointsToRedeem> argument, only digits allowed');
            process.exit(1);
        }

        const accountId = positionals[1].trim();
        const pointsToRedeem = Number.parseInt(positionals[2]);

        const useCase = new LoyaltyPointsRedemptionUseCase(customerRepository);
        const result = useCase.execute(accountId, pointsToRedeem);

        if (result.isSuccess) {
            for (const notice of result.details.notices) {
                console.log(notice);
            }

            console.log(`New account balance: ${result.details.newBalance}`);
        }

        for (const error of result.errors) {
            console.error(error.message);
        }
    }
    break;
    case 'earn': {
        if (positionals.length !== 3) {
            console.error('Incomplete command, to earn points you need to provide: earn <accountId> <pointsToEarn>');
        }

        if (!/\d/.test(positionals[2])) {
            console.error('Invalid <pointsToEarn> argument, only digits allowed');
            process.exit(1);
        }

        const accountId = positionals[1].trim();
        const pointsToRedeem = Number.parseInt(positionals[2]);

        const useCase = new LoyaltyPointsAwardUseCase(customerRepository);
        const result = useCase.execute(accountId, pointsToRedeem);

        if (result.isSuccess) {
            console.log(`New account balance: ${result.details.newBalance}`);
        }

        for (const error of result.errors) {
            console.error(error.message);
        }
    }
    break;
    default: console.error('Invalid command - ' + positionals[0]);
        process.exit(1);
}