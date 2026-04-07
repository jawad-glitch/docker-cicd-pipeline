const http = require('http');
const options = { hostname: 'localhost', port: 3000, path: '/health', method: 'GET' };
const req = http.request(options, (res) => {
let data = '';
res.on('data', chunk => { data += chunk; });
res.on('end', () => {
const response = JSON.parse(data);
if (response.status === 'healthy') { console.log('✅ Health check passed!'); process.exit(0); }
else { console.log('❌ Health check failed!'); process.exit(1); }
});
});
req.on('error', (err) => { console.log('❌ Test failed:', err.message); process.exit(1); });
req.end();
