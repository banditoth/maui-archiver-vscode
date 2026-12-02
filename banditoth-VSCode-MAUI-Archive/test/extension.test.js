const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
// const myExtension = require('../extension');
const appleFeatures = require('../Platforms/appleFeatures');
const commonFeatures = require('../Platforms/commonFeatures');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('Lists all unexpired provisioning profiles', () => {
		const provisioningProfilesPath = fs.mkdtempSync(path.join(os.tmpdir(), 'maui-archive-profiles-'));
		const originalGetFolder = commonFeatures.getCurrentProvisioningProfilesFolder;
		commonFeatures.getCurrentProvisioningProfilesFolder = () => provisioningProfilesPath;

		const addProfile = (fileName, name, expirationDate) => fs.writeFileSync(
			path.join(provisioningProfilesPath, fileName),
			`<plist><dict><key>Name</key><string>${name}</string><key>ExpirationDate</key><date>${expirationDate}</date></dict></plist>`
		);

		try {
			addProfile('current-year.mobileprovision', 'Current year', '2025-10-10T00:00:00Z');
			addProfile('next-year.mobileprovision', 'Next year', '2026-01-10T00:00:00Z');
			addProfile('expired.mobileprovision', 'Expired', '2025-07-17T00:00:00Z');
			addProfile('invalid.mobileprovision', 'Invalid', 'not-a-date');

			const profiles = appleFeatures.getProvisioningProfiles(new Date('2025-07-18T00:00:00Z'));

			assert.deepStrictEqual(profiles.map(profile => profile.name), ['Current year', 'Next year']);
		} finally {
			commonFeatures.getCurrentProvisioningProfilesFolder = originalGetFolder;
			fs.rmSync(provisioningProfilesPath, { recursive: true, force: true });
		}
	});
});
