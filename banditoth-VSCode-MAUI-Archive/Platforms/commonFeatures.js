const vscode = require('vscode');
const path = require('path');
const fs = require('fs');
const os = require('os');

module.exports = {
    executeCommandInTerminal: executeCommandInTerminal,
    isMacOS: isMacOS,
    isLinux: isLinux,
    isWindows: isWindows,
    getRuntimePlatform: getRuntimePlatform,
    getCurrentKeystoreFolder: getCurrentKeystoreFolder,
    getDefaultKeystoreFolder: getDefaultKeystoreFolder,
    getCurrentProvisioningProfilesFolder: getCurrentProvisioningProfilesFolder,
    selectCsprojFile: selectProjectOrSolution,
    getBuildConfiguration: getBuildConfigurationFromSettings,
    getDotnetVersion: getDotnetVersionFromSettings,
    getKeytoolPath: getKeytoolPath
};

/// <summary>
/// Executes the passed command in a new terminal window.
/// </summary>
function executeCommandInTerminal(command) {
    const terminal = vscode.window.createTerminal('NET MAUI - Archive / Publish tool');
    terminal.sendText(command);
    terminal.show();
}

/// <summary>
/// Returns whether the current platform is macOS.
/// </summary>
function isMacOS() {
    return getRuntimePlatform() === 'macOS';
}

/// <summary>
/// Returns whether the current platform is Windows.
/// </summary>
function isWindows() {
    return getRuntimePlatform() === 'Windows';
}

/// <summary>
/// Returns whether the current platform is Linux.
/// </summary>
function isLinux() {
    return getRuntimePlatform() === 'Linux';
}

/// <summary>
/// Returns the current platform.
/// </summary>
/// <returns>macOS, Windows, Linux</returns>
function getRuntimePlatform() {
    switch (process.platform) {
        case 'darwin':
            return 'macOS';
        case 'win32':
            return 'Windows';
        case 'linux':
            return 'Linux';
        default:
            throw new Error(`Unsupported platform: ${process.platform}`);
    }
}

/// <summary>
/// Returns the path to the default Xamarin folder.
/// </summary>
function getCurrentKeystoreFolder() {
    let customFolder = vscode.workspace.getConfiguration('VSCode-MAUI-Archive').get('androidKeystoreDirectory');
    if (customFolder) {
        return customFolder;
    }

    return getDefaultKeystoreFolder(getRuntimePlatform(), os.homedir());
}

function getDefaultKeystoreFolder(platform, homeDirectory) {
    if (platform === 'Windows') {
        return path.win32.join(homeDirectory, 'AppData', 'Local', 'Xamarin', 'Mono for Android', 'Keystore');
    } else if (platform === 'macOS') {
        return path.posix.join(homeDirectory, 'Library', 'Developer', 'Xamarin', 'Keystore');
    } else {
        throw new Error(`Unsupported platform: ${platform}`);
    }
}

function getCurrentProvisioningProfilesFolder() {
    let customFolder = vscode.workspace.getConfiguration('VSCode-MAUI-Archive').get('iOSProvisioningProfilesPath');
    if (customFolder) {
        return customFolder;
    }

    return path.join(require('os').homedir(), 'Library', 'Developer', 'Xcode', 'UserData', 'Provisioning Profiles');
}

function getKeytoolPath(){
    let customPath = vscode.workspace.getConfiguration('VSCode-MAUI-Archive').get('androidKeytoolPath');
    if (customPath) {
        return customPath;
    }

    // use it from %PATH%
    return 'keytool';

}

function getBuildConfigurationFromSettings(){
    let buildConfig = vscode.workspace.getConfiguration('VSCode-MAUI-Archive').get('buildConfiguration');
        return buildConfig;
}

function getDotnetVersionFromSettings(){
    let dotnetVersion = vscode.workspace.getConfiguration('VSCode-MAUI-Archive').get('dotnetVersion');
    return dotnetVersion;
}

/// <summary>
/// Displays a selection dialog with the available csproj files.
/// </summary>
/// <returns>The path to the selected csproj file.</returns>
async function selectProjectOrSolution() {
    const workspacePath = vscode.workspace.rootPath;

    if (!workspacePath) {
        vscode.window.showErrorMessage('No workspace opened.');
        return;
    }

    const solutionOrProjectFiles = [];

    function findSolutionOrProjectFiles(dir) {
        let enableSln = vscode.workspace.getConfiguration('VSCode-MAUI-Archive').get('enableSolutionFileFormat', false);

        const files = fs.readdirSync(dir);

        files.forEach(file => {
            const filePath = path.join(dir, file);

            if (fs.statSync(filePath).isDirectory()) {
                findSolutionOrProjectFiles(filePath);
            } else if (file.endsWith('.csproj') || (enableSln && file.endsWith('.sln'))) {
                solutionOrProjectFiles.push(path.relative(workspacePath, filePath));
            }
        });
    }

    findSolutionOrProjectFiles(workspacePath);

    if (solutionOrProjectFiles.length === 0) {
        vscode.window.showErrorMessage('No .csproj or .sln files in the current workspace');
        return;
    }

    const quickPickItems = solutionOrProjectFiles.map(file => ({
        label: file
    }));

    let selectedPath;

    await vscode.window.showQuickPick(quickPickItems, {
        placeHolder: 'Select a .csproj or .sln file'
    }).then(selectedItem => {
        if (selectedItem) {
            selectedPath = path.join(workspacePath, selectedItem.label);
        }
    });

    return selectedPath;
}
