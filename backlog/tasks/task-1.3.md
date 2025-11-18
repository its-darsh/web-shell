---
id: task-1.3
title: Implement WebEngineView wrapper component
status: To Do
created_date: 2025-01-18
milestone: milestone-1
assignees: []
labels: [qml, webengine]
dependencies: [task-1.2]
---

## Description

Create a QML component that wraps QtWebEngine's WebEngineView with WebShell-specific configuration. This is the container that renders the React web app.

## Acceptance Criteria

- [ ] `WebShellView.qml` component created
- [ ] Loads web content (test with simple HTML)
- [ ] Transparent background enabled
- [ ] Proper size and positioning
- [ ] DevTools accessible for debugging
- [ ] Error handling for load failures

## Implementation Plan

1. **Create WebShellView.qml**
```qml
   import QtQuick
   import QtWebEngine
   
   WebEngineView {
       id: webview
       // Configuration here
   }
```

2. **Configure WebEngine**
   - Set transparent background
   - Enable DevTools
   - Configure user agent
   - Handle load events

3. **Add Properties**
   - `source`: URL to load
   - `devMode`: Enable dev tools
   - `ready`: Signal when loaded

4. **Test Loading**
   - Create test HTML file
   - Verify rendering
   - Test transparent background

## Technical Notes

**Critical WebEngine Settings**:
```qml
WebEngineView {
    backgroundColor: "transparent"
    
    settings.javascriptEnabled: true
    settings.localContentCanAccessRemoteUrls: true
    
    profile: WebEngineProfile {
        offTheRecord: false
        persistentStoragePath: "..."
    }
}
```

**Reference DMS WebView Pattern**:
DMS doesn't use WebEngine, but study their widget patterns:
- `quickshell/Widgets/` - component patterns
- Focus on: property bindings, signals, lifecycle

**Testing HTML** (create `test.html`):
```html
<!DOCTYPE html>
<html>
<body style="background: transparent;">
  <h1 style="color: white;">WebShell Test</h1>
</body>
</html>
```

## Reference Material

Qt Documentation:
- QtWebEngine QML Types
- WebEngineView properties
- WebEngineProfile configuration

Study DMS:
```bash
cd DankMaterialShell/quickshell
grep -r "Component {" Widgets/
# Study component patterns
```

## Definition of Done

- WebShellView.qml loads HTML successfully
- Transparent background works
- DevTools accessible via right-click
- Integrated into WebShell.qml
- Git commit: "task-1.3: Implement WebEngineView wrapper"
