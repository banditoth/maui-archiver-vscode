const assert = require('assert');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
const commonFeatures = require('../Platforms/commonFeatures');
const appleCommands = require('../Commands/appleCommands');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('iOS publish explicitly builds an IPA', () => {
		const command = appleCommands.createiOSPublishCommand(
			'/workspace/App.csproj',
			'net9.0',
			'',
			'Release',
			'ios-arm64',
			'Apple Distribution: Test User',
			'App Store'
		);

		assert.ok(command.includes('-p:ArchiveOnBuild=true'));
		assert.ok(command.includes('-p:BuildIpa=true'));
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
