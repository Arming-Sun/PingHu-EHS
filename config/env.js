const ENV_CONFIG = {
	sit: {
		portal: 'http://portal-gateway-sit.space.com/portal/v1',
		page: 'http://portal-dev.spaceplat.com',
		userCenter: 'http://backend.sit.svc.portal.local:8070/portal/v1/userCenter',
		space: 'http://space.sit.svc.portal.local:8071/space/v1',
		ability: 'http://pms-gateway-web-sit.space.com',
		estate: 'http://pms-gateway-web-sit.space.com',
		warehouse: 'http://pms-gateway-web-sit.space.com',
		iot: 'http://gateway-web.sit.svc.spaceiot.local:8000',
		workorder: 'http://spaas-sit.space.com',
		ibp: 'http://ibp-gateway-web-sit.space.com',
		dpGw: 'http://data-report-gateway-sit.space.com',
		projectmg: 'http://pm-gateway-sit.space.com',
	},
	dev: {
		portal: 'https://portal-gw-dev.spaceplat.com/portal/v1/',
		page: 'http://portal-sit.space.com',
		// portal: 'http://portal-gateway-sit.space.com/portal/v1/',
		userCenter: 'http://backend.idev.svc.portal.local:8070/portal/v1/userCenter',
		space: 'https://portal-gw-dev.spaceplat.com/space/v1',
		ability: 'http://pms-common-gateway-web.fat.svc.spaceiot.local:8000',
		estate: 'https://pms-gw-dev.spaceplat.com',
		warehouse: 'http://pms-common-gateway-web.fat.svc.spaceiot.local:8000',
		iot: 'http://gateway-web.fat.svc.spaceiot.local:8000',
		workorder: 'https://spaas-gw-dev.spaceplat.com',
		ibp: 'http://ibp-gateway-web-idev.space.com',
		dpGw: 'http://ydata-report-gateway-dev.space.com',
		projectmg: 'http://172.16.150.194:8700'
	}
};
// const env = 'dev';
const env = 'sit';
const port = 8010
const fontView = 'pmsDisplayBoradView' // 从门户那里获得
const ENVURL = ENV_CONFIG[env];
const useDynamicRouting = true // 是否使用动态路由（接口权限返回）

module.exports = {
	port,
	fontView,
	ENVURL,
	useDynamicRouting
};
