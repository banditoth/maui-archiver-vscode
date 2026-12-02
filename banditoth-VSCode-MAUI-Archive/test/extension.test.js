const assert = require('assert');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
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
});
