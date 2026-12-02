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
		const keystorePaths = [
			'/home/Joe Blogs/signing key.keystore',
			'/Users/Joe Blogs/signing key.keystore',
			'C:\\Users\\Joe Blogs\\signing key.keystore'
		];

		keystorePaths.forEach(keystorePath => {
			const signingArguments = androidCommands.buildAndroidSigningArguments(
				keystorePath,
				'Joe Blogs',
				'key password'
			);

			assert.strictEqual(
				signingArguments,
				` -p:AndroidKeyStore=true -p:AndroidSigningKeyStore="${keystorePath}" -p:AndroidSigningKeyAlias="Joe Blogs" -p:AndroidSigningKeyPass="key password" -p:AndroidSigningStorePass="key password"`
			);
		});
	});
});
