const assert = require('assert');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
const androidCommands = require('../Commands/androidCommands');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('Quotes Android signing values containing spaces', () => {
		const platforms = [
			{
				platform: 'linux',
				keystorePath: '/home/Joe Blogs/signing key.keystore',
				expected: ' -p:AndroidKeyStore=true -p:AndroidSigningKeyStore="/home/Joe Blogs/signing key.keystore" -p:AndroidSigningKeyAlias="Joe Blogs" -p:AndroidSigningKeyPass="key password" -p:AndroidSigningStorePass="key password"'
			},
			{
				platform: 'darwin',
				keystorePath: '/Users/Joe Blogs/signing key.keystore',
				expected: ' -p:AndroidKeyStore=true -p:AndroidSigningKeyStore="/Users/Joe Blogs/signing key.keystore" -p:AndroidSigningKeyAlias="Joe Blogs" -p:AndroidSigningKeyPass="key password" -p:AndroidSigningStorePass="key password"'
			},
			{
				platform: 'win32',
				keystorePath: 'C:\\Users\\Joe Blogs\\signing key.keystore',
				expected: ' "-p:AndroidKeyStore=true" "-p:AndroidSigningKeyStore=C:\\Users\\Joe Blogs\\signing key.keystore" "-p:AndroidSigningKeyAlias=Joe Blogs" "-p:AndroidSigningKeyPass=key password" "-p:AndroidSigningStorePass=key password"'
			}
		];

		platforms.forEach(({ platform, keystorePath, expected }) => {
			const signingArguments = androidCommands.buildAndroidSigningArguments(
				keystorePath,
				'Joe Blogs',
				'key password',
				platform
			);

			assert.strictEqual(signingArguments, expected);
		});
	});
});
