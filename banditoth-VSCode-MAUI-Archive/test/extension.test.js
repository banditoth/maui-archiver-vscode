const assert = require('assert');
const manifest = require('../package.json');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
// const myExtension = require('../extension');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('MacCatalyst publishing command is available', async () => {
		const contributedCommand = manifest.contributes.commands.find(
			command => command.command === 'banditoth-maui-archive.publishMacCatalyst'
		);

		assert.ok(contributedCommand);
		assert.strictEqual(contributedCommand.title, 'MAUI Archive: Publish macOS');
		assert.ok(manifest.activationEvents.includes('onCommand:banditoth-maui-archive.publishMacCatalyst'));

		const extension = vscode.extensions.getExtension('banditoth.VSCode-MAUI-Archive');
		await extension.activate();

		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes('banditoth-maui-archive.publishMacCatalyst'));
	});
});
