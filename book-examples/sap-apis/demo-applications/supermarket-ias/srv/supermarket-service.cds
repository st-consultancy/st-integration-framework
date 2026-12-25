@path: '/supermarket'
@protocol: 'rest'
@requires: 'authenticated-user'
service SupermarketService {
    @readonly
    @cds.persistence.skip
    @requires: 'banana'
    entity bananas {
        key ID   : Integer;
        name     : String(100);
        price    : Decimal(10,2);
        currency : String(3);
    }

    @readonly
    @cds.persistence.skip
    @requires: 'bread'
    entity breads {
        key ID   : Integer;
        name     : String(100);
        price    : Decimal(10,2);
        currency : String(3);
    }

    @readonly
    @cds.persistence.skip
    @requires: 'beer'
    entity beers {
        key ID   : Integer;
        name     : String(100);
        price    : Decimal(10,2);
        currency : String(3);
    }
}