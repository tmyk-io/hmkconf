export const en = {
  // Common
  "common.cancel": "Cancel",
  "common.close": "Close",
  "common.warning": "Warning",
  "common.info": "Info",
  "common.active": "Active",
  "common.import": "Import",
  "common.export": "Export",
  "common.duplicateFrom": "Duplicate From",
  "common.restoreDefault": "Restore Default",
  "common.openMenu": "Open Menu",
  "common.selectAll": "Select All",
  "common.deselectAll": "Deselect All",
  "common.showKeymap": "Show Keymap",
  "common.resetSelected": "Reset Selected",
  "common.layer": "Layer",
  "common.configureLayout": "Configure Layout",
  "common.search": "Search...",
  "common.clearSearch": "Clear Search",
  "common.github": "GitHub",
  "common.profile": "Profile {n}",
  "common.currentActiveProfile": "Current Active Profile",
  "common.toggleSidebar": "Toggle Sidebar",
  "common.sidebar": "Sidebar",
  "common.sidebarDescription": "Displays the mobile sidebar.",
  "common.delete": "Delete",
  "common.edit": "Edit",
  "common.remove": "Remove",
  "common.done": "Done",
  "common.continue": "Continue",
  "common.assign": "Assign",
  "common.save": "Save",
  "common.keys": "Keys",
  "common.result": "Result",
  "common.bindings": "Bindings",
  "common.performance": "Performance",
  "common.advanced": "Advanced",
  "common.keyTester": "Key Tester",
  "common.loading": "Loading...",
  "common.required": "Required",
  "common.optional": "Optional",
  "common.key": "Key {n}",
  "common.layerNumber": "Layer {n}",
  "common.tap": "Tap",
  "common.hold": "Hold",
  "common.action": "Action",
  "common.delay": "Delay",

  // Keycode categories
  "keycodes.category.basic": "Basic",
  "keycodes.category.extended": "Extended",
  "keycodes.category.special": "Special",
  "keycodes.category.profiles": "Profiles",
  "keycodes.category.media": "Media",
  "keycodes.category.mouse": "Mouse",
  "keycodes.category.advancedKeys": "Advanced Keys",
  "keycodes.category.gamepad": "Gamepad",
  "keycodes.category.unknown": "Unknown",

  // Language and theme
  "language.label": "Language",
  "language.en": "English",
  "language.ja": "日本語",
  "theme.toggle": "Toggle theme",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.system": "System",

  // App and connection
  "app.metaDescription": "A web-based configurator for libhmk keyboards",
  "app.tagline":
    "A web-based configurator for libhmk keyboards. Customize keyboard bindings, adjust actuation points, enable Rapid Trigger, and more.",
  "app.connect": "Connect Keyboard",
  "app.tryDemo": "Try Demo",
  "app.screenshot": "Screenshot",
  "app.disconnect": "Disconnect",
  "app.exitDemo": "Exit Demo",
  "app.connected": "Successfully connected to {name}.",
  "app.disconnected": "{name} disconnected.",
  "app.newFirmware": "Newer version of the firmware is available.",
  "app.windowTooSmall":
    "Your window is too small. Please resize your window, or zoom out.",
  "error.notFound": "Page not found",
  "error.goHome": "Go Back Home",

  // Navigation
  "nav.group.profiles": "Profiles",
  "nav.group.keyboard": "Keyboard Configuration",
  "nav.group.settings": "Settings",
  "nav.profiles": "Profiles",
  "nav.remap": "Remap",
  "nav.performance": "Performance",
  "nav.advancedKeys": "Advanced Keys",
  "nav.combos": "Combos",
  "nav.gamepad": "Gamepad",
  "nav.calibration": "Calibration",
  "nav.settings": "Settings",

  // Settings
  "settings.polling.title": "8000Hz Polling Rate",
  "settings.polling.description":
    "Enable the 8000Hz polling rate for faster response times, but may increase the CPU usage of the host device. Restart the keyboard to apply changes. This setting applies globally across all profiles.",
  "settings.restart.title": "Restart Keyboard",
  "settings.restart.description":
    "The keyboard will disconnect and reconnect. No changes will be made to your keyboard settings.",
  "settings.restart.button": "Restart Keyboard",
  "settings.bootloader.title": "Enter Bootloader Mode",
  "settings.bootloader.description":
    "The keyboard will restart and enter bootloader mode if it is supported by the firmware. No changes will be made to your keyboard settings.",
  "settings.bootloader.button": "Enter Bootloader Mode",
  "settings.factoryReset.title": "Factory Reset",
  "settings.factoryReset.description":
    "Revert the keyboard to its factory settings defined by the firmware. All user data and settings will be lost.",
  "settings.factoryReset.button": "Factory Reset",
  "settings.factoryReset.dialogTitle": "Factory Reset?",
  "settings.factoryReset.dialogDescription":
    "Are you sure you want to factory reset your keyboard?",

  // Profiles
  "profiles.title": "Configure Profiles",
  "profiles.description":
    "Manage your keyboard profiles here. You can import, export, and customize them.",
  "profiles.imported": "Successfully imported Profile {profile}.",
  "profiles.exported": "Successfully exported Profile {profile}.",
  "profiles.invalidJson": "The selected file is not a valid JSON.",
  "profiles.invalidMetadata":
    "The selected file is not a valid keyboard metadata. See console for details.",
  "profiles.schemaError":
    "Unexpected keyboard configuration schema error. See console for details.",

  // Performance
  "performance.actuationPoint.title": "Actuation Point",
  "performance.actuationPoint.description":
    "Set the specific distance at which a key press and release is registered.",
  "performance.actuationPoint.descriptionRt":
    "Set the specific distance at which Rapid Trigger activates and deactivates.",
  "performance.rtSensitivity.title": "Rapid Trigger Sensitivity",
  "performance.rtSensitivity.description":
    "Set the minimum distance change required for Rapid Trigger to register a key press or release.",
  "performance.rtSensitivity.descriptionSeparated":
    "Set the minimum distance change required for Rapid Trigger to register a key press.",
  "performance.rtPressSensitivity.title": "Rapid Trigger Press Sensitivity",
  "performance.rtPressSensitivity.description":
    "Set the minimum distance change required for Rapid Trigger to register a key press.",
  "performance.rtReleaseSensitivity.title": "Rapid Trigger Release Sensitivity",
  "performance.rtReleaseSensitivity.description":
    "Set the minimum distance change required for Rapid Trigger to register a key release.",
  "performance.enableRt.title": "Enable Rapid Trigger",
  "performance.enableRt.description":
    "Rapid Trigger registers key presses and releases based on changes in key distance rather than absolute position. It activates and deactivates at the actuation point.",
  "performance.separateRt.title": "Separate Press/Release Sensitivity",
  "performance.separateRt.description":
    "Configure sensitivity for key presses and releases independently.",
  "performance.continuousRt.title": "Continuous Rapid Trigger",
  "performance.continuousRt.description":
    "Deactivates Rapid Trigger only when the key is fully released, instead of at the actuation point.",

  // Calibration
  "calibration.saveThreshold.title": "Save Bottom Out Threshold",
  "calibration.saveThreshold.description":
    "Periodically save the per-key bottom-out threshold values after some inactivity to be restored on next boot. The saved values will only be cleared on recalibration. This setting applies globally across all profiles.",
  "calibration.initialNoiseFloor.title": "Initial Noise Floor",
  "calibration.initialNoiseFloor.description":
    "The initial noise floor represents the estimated analog value when a key is at rest. It should be set slightly higher than the actual analog readings of all keys in their resting position to prevent deadzones. Recalibrate the keyboard to apply changes. This setting applies globally across all profiles.",
  "calibration.initialBottomOut.title": "Initial Bottom Out Threshold",
  "calibration.initialBottomOut.description":
    "The initial bottom out threshold represents the estimated change in analog value when a key is fully pressed. It should be set slightly lower than the actual change in analog readings when keys are fully pressed to prevent deadzones. Recalibrate the keyboard to apply changes. This setting applies globally across all profiles.",
  "calibration.recalibrate": "Recalibrate",
  "calibration.saveCurrent": "Save Current Threshold",
  "calibration.saved": "Successfully saved calibration threshold.",
  "calibration.pressedKeys": "Pressed Keys",
  "calibration.releasedKeys": "Released Keys",
  "calibration.warning": "Warning",
  "calibration.warningTooltip":
    "This tab requests data from the keyboard at a high frequency, which may impact performance. Please close this tab or switch to another one when performing other performance-sensitive tasks with your keyboard.",

  // Remap
  "remap.resetCurrentLayer": "Reset Current Layer",

  // Advanced Keys
  "advancedKeys.addTitle": "Add Advanced Key",
  "advancedKeys.activeCount": "Active Advanced Keys ({count}/{max})",
  "advancedKeys.empty": "No active advanced keys...",
  "advancedKeys.selectOneKey": "Select 1 key to assign {title} to.",
  "advancedKeys.selectKeys": "Select {count} keys to assign {title} to.",
  "advancedKeys.removeTitle": "Remove this {title} binding?",
  "advancedKeys.removeDescription":
    "Are you sure you want to remove this binding?",
  "advancedKeys.unknownTitle": "Unknown {type}",
  "advancedKeys.unknownDescription":
    "This Advanced Key type is not recognized.",
  "advancedKeys.nullBind.title": "Null Bind",
  "advancedKeys.nullBind.description":
    "Monitor 2 selected keys and register them according to your chosen behavior.",
  "advancedKeys.dks.title": "Dynamic Keystroke",
  "advancedKeys.dks.description":
    "Assign up to 4 bindings to a single key. Each binding can be configured with 4 different actions based on the key's position.",
  "advancedKeys.tapHold.title": "Tap-Hold",
  "advancedKeys.tapHold.description":
    "Register different bindings depending on whether the key is tapped or held.",
  "advancedKeys.toggle.title": "Toggle",
  "advancedKeys.toggle.description":
    "Toggle between key press and release states. Hold the key for a normal key behavior.",
  "advancedKeys.macro.title": "Macro",
  "advancedKeys.macro.description":
    "Run a sequence of configurable actions when the key is pressed.",
  "advancedKeys.nullBind.configureTitle":
    "Configure Null Bind Resolution Behavior",
  "advancedKeys.nullBind.configureDescription":
    "Select how Null Bind resolves key presses when both keys are pressed simultaneously.",
  "advancedKeys.nullBind.alternativeTitle":
    "Alternative Fully Pressed Behavior",
  "advancedKeys.nullBind.alternativeDescription":
    "Enable this option to register both key presses when keys are fully pressed simultaneously, bypassing the resolution behavior.",
  "advancedKeys.nullBind.last.title": "Last Input Priority",
  "advancedKeys.nullBind.last.description":
    "Activate the key that was pressed last.",
  "advancedKeys.nullBind.primary.title": "Absolute Priority (Key 1)",
  "advancedKeys.nullBind.primary.description":
    "Key 1 will take priority over Key 2.",
  "advancedKeys.nullBind.secondary.title": "Absolute Priority (Key 2)",
  "advancedKeys.nullBind.secondary.description":
    "Key 2 will take priority over Key 1.",
  "advancedKeys.nullBind.neutral.title": "Neutral",
  "advancedKeys.nullBind.neutral.description": "Neither key will be activated.",
  "advancedKeys.nullBind.distance.title": "Distance Priority (Rappy Snappy)",
  "advancedKeys.nullBind.distance.description":
    "Activate whichever key is pressed down further.",
  "advancedKeys.nullBind.unknownDescription":
    "This Null Bind behavior is not recognized.",
  "advancedKeys.nullBind.performanceTitle": "Performance",
  "advancedKeys.nullBind.rapidTriggerTitle": "Enable Rapid Trigger",
  "advancedKeys.nullBind.rapidTriggerDescription":
    "Enable Rapid Trigger to compare keys only when Rapid Trigger registers a key press. Additional Rapid Trigger options are available in the Performance tab.",
  "advancedKeys.nullBind.actuationPointTitle": "Actuation Point",
  "advancedKeys.nullBind.actuationPointDescription":
    "Set the actuation point at which Null Bind becomes active.",
  "advancedKeys.nullBind.bottomOutPointTitle": "Bottom Out Point",
  "advancedKeys.nullBind.bottomOutPointDescription":
    "Set the actuation point at which the key is considered fully pressed.",

  // Dynamic Keystroke
  "advancedKeys.dks.configureTitle": "Configure DKS Bindings",
  "advancedKeys.dks.configureDescription":
    "Assign bindings using the menu on the right. For a tap action, click the plus icon once. For a hold action, click the plus icon and drag it to the desired key position based on your preferred behavior.",
  "advancedKeys.dks.actuationPointTitle": "Actuation Point",
  "advancedKeys.dks.actuationPointDescription":
    'Set the actuation point for "Key press" and "Key release" actions.',
  "advancedKeys.dks.bottomOutPointTitle": "Bottom Out Point",
  "advancedKeys.dks.bottomOutPointDescription":
    'Set the actuation point for "Key fully pressed" and "Key released from fully pressed" actions.',
  "advancedKeys.dks.rapidTriggerDisabled":
    "Rapid Trigger is automatically disabled for Dynamic Keystroke keys.",
  "advancedKeys.dks.deleteAction": "Delete Action",
  "advancedKeys.dks.header.press": "Key press",
  "advancedKeys.dks.header.fullyPressed": "Key fully pressed",
  "advancedKeys.dks.header.releaseFromFullyPressed":
    "Key release from fully pressed",
  "advancedKeys.dks.header.release": "Key release",

  // Macro
  "advancedKeys.macro.configureTitle": "Configure Macro Actions",
  "advancedKeys.macro.configureDescription":
    "Create a sequence of actions to be triggered when the key is pressed. Assign bindings for each action using the menu on the right.",
  "advancedKeys.macro.add": "Add",
  "advancedKeys.macro.empty": "No macro actions...",
  "advancedKeys.macro.actionTap": "Tap",
  "advancedKeys.macro.actionPress": "Press",
  "advancedKeys.macro.actionRelease": "Release",

  // Tap-Hold
  "advancedKeys.tapHold.configureTitle": "Configure Tap-Hold Bindings",
  "advancedKeys.tapHold.configureDescription":
    "Assign bindings for tap and hold actions of the key.",
  "advancedKeys.tapHold.holdOnOtherKeyPressTitle": "Hold on Other Key Press",
  "advancedKeys.tapHold.holdOnOtherKeyPressDescription":
    "Immediately perform the hold action if another non-Tap-Hold key is pressed.",
  "advancedKeys.tapHold.tappingTermTitle": "Tapping Term",
  "advancedKeys.tapHold.tappingTermDescription":
    "Set the duration the key must be held to perform the hold action.",

  // Toggle
  "advancedKeys.toggle.configureTitle": "Configure Toggle Binding",
  "advancedKeys.toggle.configureDescription":
    "Assign a binding for the toggle action of the key.",
  "advancedKeys.toggle.tappingTermDescription":
    "Set the duration the key must be held to perform the normal key behavior.",

  // Tick rate
  "advancedKeys.tickRate.title": "Tick Rate",
  "advancedKeys.tickRate.description":
    "The tick rate determines the delay between two consecutive actions performed by Advanced Keys. For example, a tap action performs a key press and release consecutively. A lower tick rate means less delay, but may result in missed inputs if the game or application cannot keep up with processing the inputs.",
  "advancedKeys.tickRate.note":
    "The tick rate is per profile and only affects Dynamic Keystroke, Tap-Hold, and Macro keys.",

  // Combos
  "combos.addTitle": "Add Combo",
  "combos.itemTitle": "Combo",
  "combos.itemDescription":
    "Press 2–4 keys together within a term to emit one result keycode.",
  "combos.activeCount": "Active Combos ({count}/{max})",
  "combos.empty": "No active combos...",
  "combos.editTitle": "Edit Combo",
  "combos.instruction":
    "Toggle trigger keys on the keyboard (2–4). Pick a result keycode below.",
  "combos.termTitle": "Combo term (ms)",
  "combos.termDescription":
    "Time window to complete the chord after the first key press.",
  "combos.newTitle": "New Combo",
  "combos.selectInstruction": "Select 2–4 trigger keys, then a result keycode.",
  "combos.advancedKeyWarning":
    "Keys with an Advanced Key on this layer cannot be used.",
  "combos.removeTitle": "Remove this Combo?",
  "combos.removeDescription": "Are you sure you want to remove this combo?",
  "combos.error.tooFew": "Select at least 2 keys on the keyboard.",
  "combos.error.duplicate": "Combo keys must be distinct.",
  "combos.error.advancedKey":
    "A selected key already has an Advanced Key on this layer.",
  "combos.error.invalidKeycode":
    "Select a result keycode (not None or Transparent).",
  "combos.error.duplicateCombo":
    "Another combo already uses this key set on this layer.",

  // Gamepad
  "gamepad.setupTab": "Setup",
  "gamepad.analogTab": "Analog",
  "gamepad.xinputDisabled": "XInput interface is disabled",
  "gamepad.enableXinputTitle": "Enable XInput Interface",
  "gamepad.enableXinputTooltip":
    "Allow your keyboard to be recognized as an Xbox controller for gamepad input. Restart the keyboard to apply changes. This setting applies globally across all profiles.",
  "gamepad.setupTitle": "Configure Controller Bindings",
  "gamepad.setupDescription": "Assign gamepad buttons to your keyboard.",
  "gamepad.keyboardEnabledTitle": "Enable Keyboard Inputs",
  "gamepad.keyboardEnabledDescription":
    "Allow keyboard inputs to be sent along with gamepad inputs.",
  "gamepad.overrideTitle": "Gamepad Override",
  "gamepad.overrideDescription":
    "Disable keyboard inputs on keys bound to gamepad buttons.",
  "gamepad.analogTitle": "Configure Analog Curve",
  "gamepad.analogDescription":
    "Modify how keyboard analog values translate to gamepad analog inputs. You can manually adjust the analog curve or select a preset from below. These settings affect both joysticks and triggers.",
  "gamepad.squareTitle": "Square Joystick Mode",
  "gamepad.squareDescription":
    "Remove the circular boundaries of the joystick for full range of motion.",
  "gamepad.snappyTitle": "Snappy Joystick",
  "gamepad.snappyDescription":
    "Use the maximum analog value between opposite joystick axes instead of combining them for more responsive movement.",
  "gamepad.startDeadzone": "Key Start Deadzone",
  "gamepad.startDeadzoneDescription": "No gamepad analog input will be sent.",
  "gamepad.endDeadzone": "Key End Deadzone",
  "gamepad.endDeadzoneDescription":
    "Maximum gamepad analog input will be sent. For joysticks, the angle will snap to the nearest 45 degree, functioning similar to a D-Pad.",
  "gamepad.analogValue": "Analog Value",
  "gamepad.keyPressDistance": "Key Press Distance",
  "gamepad.preset.linear": "Linear",
  "gamepad.preset.aggressive": "Aggressive",
  "gamepad.preset.slow": "Slow",
  "gamepad.preset.smooth": "Smooth",
  "gamepad.preset.step": "Step",
  "gamepad.preset.instant": "Instant",
  "gamepad.preset.digital": "Digital",
} as const

export type MessageKey = keyof typeof en
export type Messages = Record<MessageKey, string>
