@path: '/Identity'
@requires: ['API_IDENTITY']
service IdentityService {
    @readonly
    @cds.persistence.skip
    entity CurrentPrincipal {
        key ID        : Integer;
        PrincipalID   : String(255);
        PrincipalType : String(20);
    }
}