aspect Principal {
    key ID          : Integer;
    PrincipalID     : String(255);
    PrincipalType   : String(20);
}

@path: '/CurrentIdentity'
@requires: 'authenticated-user'
service CurrentIdentity {

    @readonly
    @cds.persistence.skip
    @requires: 'API.user'
    entity UserPrincipal : Principal {};

    @readonly
    @cds.persistence.skip
    @requires: 'API.tech'
    entity TechPrincipal : Principal {};
}