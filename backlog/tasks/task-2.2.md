---
id: task-2.2
title: Extract DMS theme to design token format
status: To Do
created_date: 2025-01-18
milestone: milestone-2
assignees: []
labels: [design-system, theme]
dependencies: [task-2.1]
---

## Description

Extract all theme values from DankMaterialShell's QML theme system and convert them into the design token JSON format. This creates the bridge between existing QML theming and the new unified token system.

## Acceptance Criteria

- [ ] All DMS color roles extracted and mapped
- [ ] Typography scale captured (font families, sizes, weights)
- [ ] Spacing scale documented
- [ ] Elevation/shadow system preserved
- [ ] Border radii captured
- [ ] Animation timings extracted
- [ ] Token file validates against schema (task-2.1)
- [ ] Documentation of QML→Token mappings

## Implementation Plan

1. **Analyze DMS Theme Structure**
   - Study `quickshell/Common/Theme.qml`
   - Review `docs/CUSTOM_THEMES.md`
   - Map Appearance.colors.* properties
   - Document all theme singletons

2. **Extract Color System**
```json
{
  "colors": {
    "surface": {
      "value": "{{colSurfaceContainer}}",
      "qmlPath": "Appearance.colors.colSurfaceContainer"
    },
    "primary": {
      "value": "{{colPrimary}}",
      "qmlPath": "Appearance.colors.colPrimary"
    }
  }
}
```

3. **Extract Typography**
   - Font families from Appearance.font.*
   - Pixel sizes for each scale
   - Weight mappings

4. **Extract Spacing & Layout**
   - Standard margins
   - Padding scales
   - Gap values

5. **Create Conversion Script**
   - Python/Node script to parse QML
   - Output valid JSON matching schema
   - Validate output

## Technical Notes

**Key DMS Properties to Extract**:
```qml
// Colors
Appearance.colors.colPrimary
Appearance.colors.colSurfaceContainer
Appearance.colors.colOnSurface
// ... etc

// Typography
Appearance.font.family
Appearance.font.pixelSize.*

// Rounding
Appearance.rounding.normal
Appearance.rounding.large
Appearance.rounding.full
```

**Mapping Strategy**:
- Semantic names take priority over concrete values
- Preserve Material 3 color role naming
- Document any DMS-specific extensions

**Matugen Integration**:
DMS uses matugen for wallpaper→color generation.
Ensure token structure supports dynamic updates.

## Reference Material

Study these DMS files:
```bash
cd DankMaterialShell/quickshell
cat Common/Theme.qml
cat docs/CUSTOM_THEMES.md
grep -r "Appearance\." Modules/ | head -50
```

## Definition of Done

- Design token JSON file created with all DMS theme values
- Validation passes against schema
- QML→Token mapping documented
- Script to regenerate tokens from QML exists
- Git commit: "task-2.2: Extract DMS theme to token format"
