export const yansenEndpoints = {
    auth: {
        login: 'auth/microsoft/login',
        logout: 'auth/microsoft/logout',
        callback: 'auth/microsoft/callback',
        refreshToken: 'auth/microsoft/refresh-token',
    },
    user: {
        managerDropdown: 'user/manager-dropdown',
        superintendentDropdown: 'user/superintendent-dropdown',
        manageUser: 'user-management',
        self: 'user/me',
    },
    vessel: {
        chart: 'vessel/chart',
        list: 'vessel/list',
        details: 'vessel/details',
        vesselTypeDetails: {
            Safety: 'vessel/safety-details',
            Cost: 'vessel/cost-details',
            Reliability: 'vessel/reliability-details',
            Quality: 'vessel/quality-details',
        },
        series: {
            user: 'user/series-dropdown',
            vessel: 'vessel/series-dropdown',
        },
        vesselNameDropdown: 'vessel/vessel-name-dropdown',
        vesselTypeDropdown: 'vessel/vessel-type-dropdown',
        shipyardDropdown: 'vessel/shipyard-dropdown',
        fleetGroup: 'vessel/fleet-group-dropdown',
        sisterGroup: 'vessel/sister-vessel-dropdown',
    },
    filter: 'global-filter',
    template: 'template',
    reports: { excel: 'reports/excel', pdf: 'reports/pdf' },
    setting: 'user-settings',
    theme: 'chart-theme',
}
