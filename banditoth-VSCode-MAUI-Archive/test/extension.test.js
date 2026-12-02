const assert = require('assert');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
const commonFeatures = require('../Platforms/commonFeatures');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('Uses the Visual Studio for Mac signing keystore directory on macOS', () => {
		assert.strictEqual(
			commonFeatures.getDefaultKeystoreFolder('macOS', '/Users/test'),
			'/Users/test/Library/Developer/Xamarin/Keystore'
		);
	});

	test('Uses the existing Visual Studio keystore directory on Windows', () => {
		assert.strictEqual(
			commonFeatures.getDefaultKeystoreFolder('Windows', 'C:\\Users\\test'),
			'C:\\Users\\test\\AppData\\Local\\Xamarin\\Mono for Android\\Keystore'
		);
	});
});
