import cds from '@sap/cds';
export default class IdentityService extends cds.ApplicationService {
    async init() {
        this.on('READ', ['UserPrincipal', 'TechPrincipal'], async (req) => {
            const isTechnical = req.user.is('system-user');

            if (req.target.name.endsWith('.UserPrincipal') && isTechnical) {
                req.reject(403, 'Business principal required');
            }

            if (req.target.name.endsWith('.TechPrincipal') && !isTechnical) {
                req.reject(403, 'Technical principal required');
            }

            const token = req.user.authInfo?.token;
            const payload = token?.payload || {};
            const clientId = payload.client_id || payload.azp;
            return [{
                ID: 1,
                PrincipalID: isTechnical ? clientId : req.user.id,
                PrincipalType: isTechnical ? 'Technical' : 'User'
            }];
        });
        return super.init();
    }
};