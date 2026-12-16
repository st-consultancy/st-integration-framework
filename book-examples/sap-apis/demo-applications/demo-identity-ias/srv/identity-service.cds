aspect Principal {
    key ID          : Integer;
    PrincipalID     : String(255);
    PrincipalType   : String(20);
}

@path: '/CurrentIdentity'
@requires: 'authenticated-user'
service CurrentIdentity {
    @cds.persistence.skip
    @restrict: [{ grant: 'READ', to: 'API.user' }]
    entity UserPrincipal : Principal {};

    @cds.persistence.skip
    @restrict: [{ grant: 'READ', to: 'API.tech' }]
    entity TechPrincipal : Principal {};
}