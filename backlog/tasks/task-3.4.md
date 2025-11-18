---
id: task-3.4
title: Create app loader component
status: To Do
created_date: 2025-01-18
milestone: milestone-3
assignees: []
labels: [qml, loader]
dependencies: [task-3.2, task-3.3]
---

## Description

Build a QML component that discovers, loads, and manages WebShell applications. This is the orchestrator that brings together manifest parsing, permission management, and WebView instantiation.

## Acceptance Criteria

- [ ] WebShellLoader component created
- [ ] App discovery from filesystem
- [ ] Dynamic WebView creation
- [ ] Permission registration
- [ ] Error handling for load failures
- [ ] Hot reload support for dev mode
- [ ] App lifecycle management

## Implementation Plan

1. **Create WebShellLoader Component**
````qml
// qs/modules/webshell/WebShellLoader.qml
import QtQuick
import QtWebEngine
import QtWebChannel
import qs.modules.webshell

Item {
    id: root
    
    property url appsDirectory: "file:///path/to/webshell/apps"
    property bool devMode: false
    
    property var loadedApps: ({})
    property var activeViews: ([])
    
    signal appLoaded(string appName)
    signal appFailed(string appName, string error)
    
    Component.onCompleted: {
        discoverApps();
    }
    
    function discoverApps() {
        console.log("[WebShellLoader] Discovering apps in:", appsDirectory);
        
        // Use Process to list directories
        const lsProcess = Quickshell.Process.exec([
            "find", appsDirectory.toString().replace("file://", ""),
            "-name", "webshell.json",
            "-type", "f"
        ]);
        
        lsProcess.finished.connect(() => {
            const output = lsProcess.readAllStandardOutput();
            const manifestPaths = output.split('\n').filter(p => p.length > 0);
            
            console.log(`[WebShellLoader] Found ${manifestPaths.length} apps`);
            
            manifestPaths.forEach(path => {
                loadApp(path);
            });
        });
    }
    
    function loadApp(manifestPath) {
        console.log("[WebShellLoader] Loading app:", manifestPath);
        
        const parser = manifestParserComponent.createObject(root, {
            manifestPath: "file://" + manifestPath
        });
        
        parser.manifestLoaded.connect(() => {
            registerApp(parser);
        });
        
        parser.manifestError.connect((error) => {
            console.error("[WebShellLoader] Failed to load:", manifestPath, error);
            appFailed(parser.appName || "unknown", error);
        });
        
        parser.load(parser.manifestPath);
    }
    
    function registerApp(parser) {
        const appName = parser.appName;
        
        // Register permissions
        PermissionManager.registerApp(appName, parser.permissions);
        
        // Store app metadata
        loadedApps[appName] = {
            name: appName,
            displayName: parser.displayName,
            manifest: parser.manifest,
            entrypoint: parser.entrypoint,
            windowConfig: parser.windowConfig,
            manifestPath: parser.manifestPath.toString()
        };
        
        console.log("[WebShellLoader] Registered app:", appName);
        appLoaded(appName);
    }
    
    function launchApp(appName) {
        const app = loadedApps[appName];
        if (!app) {
            console.error("[WebShellLoader] Unknown app:", appName);
            return null;
        }
        
        console.log("[WebShellLoader] Launching:", appName);
        
        // Create WebShellView instance
        const view = webShellViewComponent.createObject(root, {
            appName: appName,
            source: getAppEntrypoint(app),
            windowConfig: app.windowConfig,
            permissions: app.manifest.permissions
        });
        
        activeViews.push(view);
        return view;
    }
    
    function getAppEntrypoint(app) {
        const manifestDir = app.manifestPath.substring(0, app.manifestPath.lastIndexOf('/'));
        
        if (devMode && app.manifest.devServer) {
            // Use dev server URL
            return app.manifest.devServer;
        }
        
        // Use bundled entrypoint
        return `${manifestDir}/${app.entrypoint}`;
    }
    
    function closeApp(appName) {
        const index = activeViews.findIndex(v => v.appName === appName);
        if (index >= 0) {
            const view = activeViews[index];
            view.destroy();
            activeViews.splice(index, 1);
            console.log("[WebShellLoader] Closed app:", appName);
        }
    }
    
    function reloadApp(appName) {
        closeApp(appName);
        launchApp(appName);
    }
    
    // Components
    Component {
        id: manifestParserComponent
        ManifestParser {}
    }
    
    Component {
        id: webShellViewComponent
        WebShellView {}
    }
}
````

2. **Create WebShellView Component**
````qml
// WebShellView.qml
import QtQuick
import QtWebEngine
import QtWebChannel

Item {
    id: root
    
    property string appName: ""
    property url source
    property var windowConfig: ({})
    property var permissions: ({})
    
    width: windowConfig.width || 800
    height: windowConfig.height || 600
    
    // Container with blur
    WebShellContainer {
        id: container
        anchors.fill: parent
        containerType: windowConfig.type || "widget"
        enableBlur: windowConfig.blur || false
        
        WebEngineView {
            id: webView
            anchors.fill: parent
            url: root.source
            
            backgroundColor: "transparent"
            
            settings.javascriptEnabled: true
            settings.localContentCanAccessRemoteUrls: false
            
            profile: WebEngineProfile {
                id: webProfile
                storageName: `webshell-${appName}`
                offTheRecord: false
            }
            
            webChannel: WebChannel {
                id: channel
                registeredObjects: ({
                    shell: shellApi
                })
            }
            
            onLoadingChanged: (loadRequest) => {
                if (loadRequest.status === WebEngineView.LoadSucceededStatus) {
                    console.log("[WebShellView] Loaded:", appName);
                } else if (loadRequest.status === WebEngineView.LoadFailedStatus) {
                    console.error("[WebShellView] Load failed:", appName, loadRequest.errorString);
                }
            }
        }
    }
    
    // API object for this app
    WebShellApi {
        id: shellApi
        appName: root.appName
    }
}
````

3. **Add Hot Reload Support**
````qml
// In WebShellLoader
FileSystemWatcher {
    id: appWatcher
    enabled: devMode
    
    paths: Object.keys(loadedApps).map(name => {
        return loadedApps[name].manifestPath.replace("webshell.json", "");
    })
    
    onDirectoryChanged: (path) => {
        console.log("[WebShellLoader] App changed:", path);
        
        // Find which app changed
        const changedApp = Object.keys(loadedApps).find(name => {
            return loadedApps[name].manifestPath.startsWith(path);
        });
        
        if (changedApp) {
            reloadApp(changedApp);
        }
    }
}
````

4. **Create App Registry**
````qml
// WebShellRegistry.qml
pragma Singleton
import QtQuick

Singleton {
    id: root
    
    property var apps: ({})
    property var views: ([])
    
    signal appRegistered(string appName)
    signal appLaunched(string appName)
    signal appClosed(string appName)
    
    function register(appName, metadata) {
        apps[appName] = metadata;
        appRegistered(appName);
    }
    
    function launch(appName) {
        const view = loader.launchApp(appName);
        if (view) {
            views.push(view);
            appLaunched(appName);
        }
        return view;
    }
    
    function close(appName) {
        loader.closeApp(appName);
        views = views.filter(v => v.appName !== appName);
        appClosed(appName);
    }
    
    function listApps() {
        return Object.keys(apps).map(name => apps[name]);
    }
}
````

## Technical Notes

**App Directory Structure**:
````
/home/user/.config/webshell/apps/
├── calendar/
│   ├── webshell.json
│   ├── index.html
│   ├── dist/
│   └── assets/
├── email/
│   ├── webshell.json
│   └── ...
└── crm/
    ├── webshell.json
    └── ...
````

**Dev Mode Features**:
````qml
// Support dev server URLs
"devServer": "http://localhost:5173"

// Hot reload on file changes
FileSystemWatcher monitors app directories
````

**Error Recovery**:
````qml
function handleLoadError(appName, error) {
    console.error(`[WebShellLoader] ${appName} failed:`, error);
    
    // Show error notification
    NotificationService.send({
        title: "App Load Failed",
        message: `${appName}: ${error}`,
        urgency: "critical"
    });
    
    // Remove from active views
    closeApp(appName);
}
````

## Reference Material

Study DMS plugin loading:
````bash
cd DankMaterialShell/quickshell
cat Services/PluginService.qml
grep -r "Component.createObject" .
````

## Definition of Done

- WebShellLoader implemented
- App discovery working
- Dynamic loading functional
- Hot reload working in dev mode
- Error handling robust
- Git commit: "task-3.4: Create app loader component"
