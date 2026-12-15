import cds from '@sap/cds';
export default class IdentityService extends cds.ApplicationService {
    async init() {
        this.on('READ', 'CurrentPrincipal', async (req) => {
            const isTechnical = req.user.is('system-user');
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