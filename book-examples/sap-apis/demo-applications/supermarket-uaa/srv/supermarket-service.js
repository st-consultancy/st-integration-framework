import cds from '@sap/cds';

export default class SupermarketService
    extends cds.ApplicationService {

    async init() {

        this.on('READ', 'bananas', () => [
            {
                ID: 1,
                name: 'Organic Banana',
                price: 0.49,
                currency: 'EUR'
            }
        ]);

        this.on('READ', 'breads', () => [
            {
                ID: 1,
                name: 'Whole Wheat Bread',
                price: 2.99,
                currency: 'EUR'
            }
        ]);

        this.on('READ', 'beers', () => [
            {
                ID: 1,
                name: 'Pilsner Beer',
                price: 1.49,
                currency: 'EUR'
            }
        ]);

        this.on('READ', 'CurrentUser', (req) => [
            {
                ID: 1,
                userId: req.user.id
            }
        ]);

        return super.init();
    }
}