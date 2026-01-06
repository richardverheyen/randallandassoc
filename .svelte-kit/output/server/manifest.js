export const manifest = {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".DS_Store","favicon.ico","robots.txt","smui.css"]),
	mimeTypes: {".ico":"image/vnd.microsoft.icon",".txt":"text/plain",".css":"text/css"},
	_: {
		entry: {"file":"_app/immutable/start-e1f32935.js","imports":["_app/immutable/start-e1f32935.js","_app/immutable/chunks/index-172a28f8.js","_app/immutable/chunks/singletons-18a96f93.js"],"stylesheets":[],"fonts":[]},
		nodes: [
			() => import('./nodes/0.js'),
			() => import('./nodes/1.js')
		],
		routes: [
			
		],
		matchers: async () => {
			
			return {  };
		}
	}
};
