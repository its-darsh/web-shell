---
id: task-4.5
title: Implement system services API
status: To Do
created_date: 2025-01-18
milestone: milestone-4
assignees: []
labels: [sdk, implementation]
dependencies: [task-4.2]
---

## Description

Implement the system services module providing access to calendar, notifications, power, system info, and clipboard. This connects WebShell apps to the Go backend services.

## Acceptance Criteria

- [ ] CalendarModule with full CRUD operations
- [ ] NotificationModule with send/update/close
- [ ] PowerModule with battery status and power actions
- [ ] SystemModule with info, resources, clipboard
- [ ] All modules use permission enforcement
- [ ] Event subscriptions working (onEventCreated, onBatteryChange, etc.)
- [ ] Error handling with specific error codes
- [ ] Tests for each module

## Implementation Plan

1. **Calendar Module**
   - Implement CRUD methods: listEvents, getEvent, createEvent, updateEvent, deleteEvent
   - Add convenience queries: eventsToday, eventsThisWeek, eventsThisMonth
   - Set up event subscriptions: onEventCreated, onEventUpdated, onEventDeleted
   - Connect to QML CalendarService via bridge
   - Map between JS Date objects and QML date formats

2. **Notification Module**
   - Implement send() with NotificationOptions
   - Add update() and close() methods
   - Support notification actions/buttons
   - Handle click/close events
   - Connect to QML NotificationService

3. **Power Module**
   - Implement getBatteryStatus() returning level, charging state, time remaining
   - Add battery change subscription
   - Implement power actions: shutdown, restart, suspend, hibernate
   - Require appropriate permissions for power actions

4. **System Module**
   - Add getInfo() for OS, hostname, uptime
   - Implement resource monitoring: getCPUUsage, getMemoryUsage, getDiskUsage
   - Create clipboard sub-module: readText, writeText, clear
   - Add exec() for process spawning (requires permission)

5. **QML Bridge Interfaces**
   - Add corresponding functions in WebShellApi.qml
   - Connect to existing Go backend services (CalendarService, etc.)
   - Implement proper JSON serialization/deserialization
   - Set up signal forwarding for events

6. **Permission Integration**
   - Check permissions before each operation
   - Throw PermissionDenied errors when appropriate
   - Log permission checks for audit

## Technical Notes

**Date Handling**:
Convert between JS Date and QML date formats consistently across all methods.

**Error Codes**:
Define standard error codes:
- `PERMISSION_DENIED`
- `NOT_FOUND`
- `INVALID_INPUT`
- `SERVICE_UNAVAILABLE`

**Event Pattern**:
All event subscriptions should return unsubscribe functions:
```typescript
const unsubscribe = calendar.onEventCreated(handler);
// Later: unsubscribe();
```

**Battery Polling**:
If QML doesn't provide battery events, implement polling with configurable interval.

## Reference Material

Study existing services:
```bash
cd DankMaterialShell/quickshell/Services
cat CalendarService.qml
cat NotificationService.qml
```

Review Go backend API surface to understand available methods.

## Definition of Done

- All four modules implemented and functional
- Permission checks in place
- Event subscriptions working
- Error handling comprehensive
- Integration tests passing
- Git commit: "task-4.5: Implement system services API"
