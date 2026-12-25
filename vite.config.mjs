import { defineConfig } from 'vite';
import { config } from 'dotenv';

function getServerPort() {
	const result = config({ quiet: true });

	if (result.error) {
		throw new Error('.env not readable, copy .env.template to .env');
	}

	const port = parseInt(process.env.SERVER_PORT ?? '', 10);

	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		throw new Error('SERVER_PORT in .env must be an integer between 1 and 65535');
	}

	return port;
}

getServerPort();

export default defineConfig(({ mode }) => ({
	root: 'src/client',
	base: './',
	envPrefix: ['VITE_', 'SERVER_PORT'],
	build: {
		outDir: '../../client',
		emptyOutDir: true,
		minify: mode === 'production',
		sourcemap: mode === 'development'
	}
}));
