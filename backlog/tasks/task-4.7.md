---
id: task-4.7
title: Create example apps demonstrating SDK usage
status: To Do
created_date: 2025-01-18
milestone: milestone-4
assignees: []
labels: [examples, documentation]
dependencies: [task-4.6]
---

## Description

Build three complete example applications that demonstrate WebShell SDK usage and serve as templates for developers. Each should showcase different aspects of the SDK and follow best practices.

## Acceptance Criteria

- [ ] "Hello World" - minimal viable app
- [ ] "Calendar Widget" - full calendar app using calendar service
- [ ] "System Monitor" - dashboard using system/power services
- [ ] Each example has complete webshell.json manifest
- [ ] Each example uses TypeScript
- [ ] Each example styled with design tokens
- [ ] README for each example with setup instructions
- [ ] All examples work in both dev and production mode

## Implementation Plan

1. **Hello World Example**
   
   **Purpose**: Absolute minimum WebShell app
   
   **Features**:
   - Single HTML file
   - Display app name from manifest
   - Show current theme color
   - One button that sends notification
   - Demonstrates: basic SDK setup, theme access, notifications
   
   **Structure**:
```
   examples/hello-world/
   ├── webshell.json
   ├── index.html
   ├── main.ts
   └── README.md
```

2. **Calendar Widget Example**
   
   **Purpose**: Real-world app using Go backend
   
   **Features**:
   - React + TypeScript
   - Display events for current week
   - Add/edit/delete events
   - Use design token styling
   - Window configuration (blur, sizing)
   - Demonstrates: calendar service, forms, CRUD operations, theme integration
   
   **Structure**:
```
   examples/calendar/
   ├── webshell.json
   ├── package.json
   ├── vite.config.ts
   ├── src/
   │   ├── main.tsx
   │   ├── App.tsx
   │   ├── components/
   │   └── styles/
   └── README.md
```

3. **System Monitor Example**
   
   **Purpose**: Dashboard showing system resources
   
   **Features**:
   - Svelte + TypeScript
   - Display CPU, memory, disk usage
   - Battery status with charging indicator
   - Real-time updates via subscriptions
   - Clipboard operations demo
   - Demonstrates: system service, power service, subscriptions, real-time data
   
   **Structure**:
```
   examples/system-monitor/
   ├── webshell.json
   ├── package.json
   ├── vite.config.ts
   ├── src/
   │   ├── main.ts
   │   ├── App.svelte
   │   └── components/
   └── README.md
```

4. **Shared Setup**
   - Each example includes complete setup instructions
   - Document required permissions in README
   - Provide both dev and build scripts
   - Include screenshots in docs

5. **Testing**
   - Manually test each example in WebShell
   - Verify hot reload works in dev mode
   - Verify production builds work
   - Test permission denials behave correctly

## Technical Notes

**Common Patterns to Demonstrate**:
- SDK initialization and ready callback
- Error handling with try/catch
- Permission request patterns
- Event subscription cleanup
- Using design tokens for styling
- Window management
- Theme change reactions

**Build Scripts** (package.json):
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

**Manifest Patterns**:
Each example should request only necessary permissions to demonstrate permission minimization.

## Reference Material

Study example patterns:
- Electron example apps
- Tauri examples
- Raycast extension examples

## Definition of Done

- All three examples functional
- Each example documented
- Examples work in dev and prod mode
- Can be used as templates
- Git commit: "task-4.7: Create example apps"
