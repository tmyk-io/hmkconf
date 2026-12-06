import type { Messages } from "./en"

export const ja: Messages = {
  // Common
  "common.cancel": "キャンセル",
  "common.close": "閉じる",
  "common.warning": "警告",
  "common.info": "情報",
  "common.active": "アクティブ",
  "common.import": "インポート",
  "common.export": "エクスポート",
  "common.duplicateFrom": "複製元",
  "common.restoreDefault": "既定に戻す",
  "common.openMenu": "メニューを開く",
  "common.selectAll": "すべて選択",
  "common.deselectAll": "選択解除",
  "common.showKeymap": "キーマップを表示",
  "common.resetSelected": "選択をリセット",
  "common.layer": "レイヤー",
  "common.configureLayout": "レイアウト設定",
  "common.search": "検索...",
  "common.clearSearch": "検索をクリア",
  "common.github": "GitHub",
  "common.profile": "プロファイル {n}",
  "common.currentActiveProfile": "現在アクティブなプロファイル",
  "common.toggleSidebar": "サイドバーを切り替え",
  "common.sidebar": "サイドバー",
  "common.sidebarDescription": "モバイル用サイドバーを表示します。",
  "common.delete": "削除",
  "common.edit": "編集",
  "common.remove": "削除",
  "common.done": "完了",
  "common.continue": "続行",
  "common.assign": "割り当て",
  "common.save": "保存",
  "common.keys": "キー",
  "common.result": "結果",
  "common.bindings": "割り当て",
  "common.performance": "パフォーマンス",
  "common.advanced": "詳細",
  "common.keyTester": "キーテスター",
  "common.loading": "読み込み中...",
  "common.required": "必須",
  "common.optional": "任意",
  "common.key": "キー {n}",
  "common.layerNumber": "レイヤー {n}",
  "common.tap": "タップ",
  "common.hold": "ホールド",
  "common.action": "アクション",
  "common.delay": "遅延",

  // Keycode categories
  "keycodes.category.basic": "基本",
  "keycodes.category.extended": "拡張",
  "keycodes.category.special": "特殊",
  "keycodes.category.profiles": "プロファイル",
  "keycodes.category.media": "メディア",
  "keycodes.category.mouse": "マウス",
  "keycodes.category.advancedKeys": "高度なキー",
  "keycodes.category.gamepad": "ゲームパッド",
  "keycodes.category.unknown": "不明",

  // Language and theme
  "language.label": "言語",
  "language.en": "English",
  "language.ja": "日本語",
  "theme.toggle": "テーマを切り替え",
  "theme.light": "ライト",
  "theme.dark": "ダーク",
  "theme.system": "システム",

  // App and connection
  "app.metaDescription": "libhmkキーボード用のWebコンフィギュレーター",
  "app.tagline":
    "libhmkキーボード用のWebコンフィギュレーター。キー割り当て、アクチュエーションポイント、ラピッドトリガーなどを設定できます。",
  "app.connect": "キーボードを接続",
  "app.tryDemo": "デモを試す",
  "app.screenshot": "スクリーンショット",
  "app.disconnect": "切断",
  "app.exitDemo": "デモを終了",
  "app.connected": "{name} に接続しました。",
  "app.disconnected": "{name} との接続が切れました。",
  "app.newFirmware": "新しいファームウェアがあります。",
  "app.windowTooSmall":
    "ウィンドウが小さすぎます。ウィンドウを大きくするか、ズームアウトしてください。",
  "error.notFound": "ページが見つかりません",
  "error.goHome": "ホームに戻る",

  // Navigation
  "nav.group.profiles": "プロファイル",
  "nav.group.keyboard": "キーボード設定",
  "nav.group.settings": "設定",
  "nav.profiles": "プロファイル",
  "nav.remap": "キー割り当て",
  "nav.performance": "パフォーマンス",
  "nav.advancedKeys": "高度なキー",
  "nav.combos": "コンボ",
  "nav.gamepad": "ゲームパッド",
  "nav.calibration": "キャリブレーション",
  "nav.settings": "設定",

  // Settings
  "settings.polling.title": "8000Hzポーリングレート",
  "settings.polling.description":
    "応答速度を高めるため8000Hzポーリングを有効にします。ホストのCPU使用率が上がる場合があります。変更を反映するにはキーボードを再起動してください。この設定はすべてのプロファイルに適用されます。",
  "settings.restart.title": "キーボードを再起動",
  "settings.restart.description":
    "キーボードが切断され、再接続します。キーボードの設定は変更されません。",
  "settings.restart.button": "キーボードを再起動",
  "settings.bootloader.title": "ブートローダーモードに入る",
  "settings.bootloader.description":
    "ファームウェアが対応していれば、キーボードを再起動してブートローダーモードに入ります。キーボードの設定は変更されません。",
  "settings.bootloader.button": "ブートローダーモードに入る",
  "settings.factoryReset.title": "工場出荷状態に戻す",
  "settings.factoryReset.description":
    "キーボードをファームウェアの工場出荷状態に戻します。ユーザーデータと設定はすべて失われます。",
  "settings.factoryReset.button": "工場出荷状態に戻す",
  "settings.factoryReset.dialogTitle": "工場出荷状態に戻しますか？",
  "settings.factoryReset.dialogDescription":
    "本当にキーボードを工場出荷状態に戻しますか？",

  // Profiles
  "profiles.title": "プロファイル設定",
  "profiles.description":
    "キーボードのプロファイルを管理します。インポート、エクスポート、カスタマイズができます。",
  "profiles.imported": "プロファイル {profile} をインポートしました。",
  "profiles.exported": "プロファイル {profile} をエクスポートしました。",
  "profiles.invalidJson": "選択したファイルは有効なJSONではありません。",
  "profiles.invalidMetadata":
    "選択したファイルは有効なキーボード設定ではありません。詳細はコンソールを確認してください。",
  "profiles.schemaError":
    "キーボード設定のスキーマエラーが発生しました。詳細はコンソールを確認してください。",

  // Performance
  "performance.actuationPoint.title": "アクチュエーションポイント",
  "performance.actuationPoint.description":
    "キーの押下と解除を判定する距離を設定します。",
  "performance.actuationPoint.descriptionRt":
    "ラピッドトリガーが有効化・無効化される距離を設定します。",
  "performance.rtSensitivity.title": "ラピッドトリガー感度",
  "performance.rtSensitivity.description":
    "ラピッドトリガーが押下・解除を判定する最小移動距離を設定します。",
  "performance.rtSensitivity.descriptionSeparated":
    "ラピッドトリガーが押下を判定する最小移動距離を設定します。",
  "performance.rtPressSensitivity.title": "ラピッドトリガー押下感度",
  "performance.rtPressSensitivity.description":
    "ラピッドトリガーが押下を判定する最小移動距離を設定します。",
  "performance.rtReleaseSensitivity.title": "ラピッドトリガー解除感度",
  "performance.rtReleaseSensitivity.description":
    "ラピッドトリガーが解除を判定する最小移動距離を設定します。",
  "performance.enableRt.title": "ラピッドトリガーを有効化",
  "performance.enableRt.description":
    "ラピッドトリガーは、絶対位置ではなくキーの移動量の変化で押下・解除を判定します。アクチュエーションポイントで有効化・無効化されます。",
  "performance.separateRt.title": "押下・解除感度を個別に設定",
  "performance.separateRt.description":
    "キーの押下と解除の感度を個別に設定します。",
  "performance.continuousRt.title": "連続ラピッドトリガー",
  "performance.continuousRt.description":
    "アクチュエーションポイントではなく、キーを完全に離したときだけラピッドトリガーを解除します。",

  // Calibration
  "calibration.saveThreshold.title": "底打ちしきい値を保存",
  "calibration.saveThreshold.description":
    "一定時間操作がないときに、キーごとの底打ちしきい値を定期的に保存し、次回起動時に復元します。保存値は再キャリブレーション時にのみクリアされます。この設定はすべてのプロファイルに適用されます。",
  "calibration.initialNoiseFloor.title": "初期ノイズフロア",
  "calibration.initialNoiseFloor.description":
    "初期ノイズフロアは、キーが静止しているときのアナログ値の目安です。デッドゾーンを防ぐため、全キーの静止時の実測値より少し高めに設定してください。変更を反映するには再キャリブレーションしてください。この設定はすべてのプロファイルに適用されます。",
  "calibration.initialBottomOut.title": "初期底打ちしきい値",
  "calibration.initialBottomOut.description":
    "初期底打ちしきい値は、キーを最後まで押したときのアナログ値の変化量の目安です。デッドゾーンを防ぐため、実際の底打ち時の変化量より少し低めに設定してください。変更を反映するには再キャリブレーションしてください。この設定はすべてのプロファイルに適用されます。",
  "calibration.recalibrate": "再キャリブレーション",
  "calibration.saveCurrent": "現在のしきい値を保存",
  "calibration.saved": "キャリブレーションしきい値を保存しました。",
  "calibration.pressedKeys": "押下中のキー",
  "calibration.releasedKeys": "離したキー",
  "calibration.warning": "警告",
  "calibration.warningTooltip":
    "このタブはキーボードから高頻度でデータを取得するため、パフォーマンスに影響する場合があります。キーボードで他の遅延に敏感な操作をする場合は、このタブを閉じるか別のタブに切り替えてください。",

  // Remap
  "remap.resetCurrentLayer": "現在のレイヤーをリセット",

  // Advanced Keys
  "advancedKeys.addTitle": "高度なキーを追加",
  "advancedKeys.activeCount": "有効な高度なキー ({count}/{max})",
  "advancedKeys.empty": "有効な高度なキーはありません...",
  "advancedKeys.selectOneKey":
    "{title} を割り当てるキーを1個選択してください。",
  "advancedKeys.selectKeys":
    "{title} を割り当てるキーを{count}個選択してください。",
  "advancedKeys.removeTitle": "この{title}の割り当てを削除しますか？",
  "advancedKeys.removeDescription": "この割り当てを削除してもよろしいですか？",
  "advancedKeys.unknownTitle": "不明な種類 {type}",
  "advancedKeys.unknownDescription": "この高度なキーの種類は認識されません。",
  "advancedKeys.nullBind.title": "ヌルバインド",
  "advancedKeys.nullBind.description":
    "選択した2つのキーを監視し、選んだ動作に従って入力します。",
  "advancedKeys.dks.title": "ダイナミックキーストローク",
  "advancedKeys.dks.description":
    "1つのキーに最大4つの割り当てを設定できます。各割り当てはキーの位置に応じて4つのアクションを設定できます。",
  "advancedKeys.tapHold.title": "タップホールド",
  "advancedKeys.tapHold.description":
    "キーをタップしたかホールドしたかで異なる割り当てを入力します。",
  "advancedKeys.toggle.title": "トグル",
  "advancedKeys.toggle.description":
    "キーの押下と解除の状態を切り替えます。長押しすると通常のキー動作になります。",
  "advancedKeys.macro.title": "マクロ",
  "advancedKeys.macro.description":
    "キーを押したときに一連のアクションを実行します。",
  "advancedKeys.nullBind.configureTitle": "ヌルバインドの解決動作を設定",
  "advancedKeys.nullBind.configureDescription":
    "2つのキーが同時に押されたときのヌルバインドの解決方法を選択します。",
  "advancedKeys.nullBind.alternativeTitle": "底打ち時の代替動作",
  "advancedKeys.nullBind.alternativeDescription":
    "両方のキーが同時に底打ちされたとき、解決動作をバイパスして両方の入力を登録します。",
  "advancedKeys.nullBind.last.title": "最後の入力を優先",
  "advancedKeys.nullBind.last.description":
    "最後に押されたキーを有効にします。",
  "advancedKeys.nullBind.primary.title": "絶対優先（キー1）",
  "advancedKeys.nullBind.primary.description": "キー1をキー2より優先します。",
  "advancedKeys.nullBind.secondary.title": "絶対優先（キー2）",
  "advancedKeys.nullBind.secondary.description": "キー2をキー1より優先します。",
  "advancedKeys.nullBind.neutral.title": "ニュートラル",
  "advancedKeys.nullBind.neutral.description": "どちらのキーも有効にしません。",
  "advancedKeys.nullBind.distance.title": "距離優先（Rappy Snappy）",
  "advancedKeys.nullBind.distance.description":
    "より深く押されているキーを有効にします。",
  "advancedKeys.nullBind.unknownDescription":
    "このヌルバインドの動作は認識されません。",
  "advancedKeys.nullBind.performanceTitle": "パフォーマンス",
  "advancedKeys.nullBind.rapidTriggerTitle": "ラピッドトリガーを有効化",
  "advancedKeys.nullBind.rapidTriggerDescription":
    "ラピッドトリガーがキー入力を登録したときだけキーを比較するようにします。詳細な設定はパフォーマンスタブで行えます。",
  "advancedKeys.nullBind.actuationPointTitle": "アクチュエーションポイント",
  "advancedKeys.nullBind.actuationPointDescription":
    "ヌルバインドが有効になるアクチュエーションポイントを設定します。",
  "advancedKeys.nullBind.bottomOutPointTitle": "底打ちポイント",
  "advancedKeys.nullBind.bottomOutPointDescription":
    "キーが底打ちしたと判定するポイントを設定します。",

  // Dynamic Keystroke
  "advancedKeys.dks.configureTitle":
    "ダイナミックキーストロークの割り当てを設定",
  "advancedKeys.dks.configureDescription":
    "右側のメニューから割り当てを設定します。タップアクションはプラスアイコンを1回クリックします。ホールドアクションはプラスアイコンをクリックし、希望する動作に合わせてキー位置までドラッグします。",
  "advancedKeys.dks.actuationPointTitle": "アクチュエーションポイント",
  "advancedKeys.dks.actuationPointDescription":
    "「キー押下」と「キー解除」アクションのアクチュエーションポイントを設定します。",
  "advancedKeys.dks.bottomOutPointTitle": "底打ちポイント",
  "advancedKeys.dks.bottomOutPointDescription":
    "「キー底打ち」と「底打ちからの解除」アクションのポイントを設定します。",
  "advancedKeys.dks.rapidTriggerDisabled":
    "ダイナミックキーストロークのキーでは、ラピッドトリガーは自動的に無効になります。",
  "advancedKeys.dks.deleteAction": "アクションを削除",
  "advancedKeys.dks.header.press": "キー押下",
  "advancedKeys.dks.header.fullyPressed": "キー底打ち",
  "advancedKeys.dks.header.releaseFromFullyPressed": "底打ちからの解除",
  "advancedKeys.dks.header.release": "キー解除",

  // Macro
  "advancedKeys.macro.configureTitle": "マクロアクションを設定",
  "advancedKeys.macro.configureDescription":
    "キーを押したときに実行するアクションのシーケンスを作成します。右側のメニューから各アクションの割り当てを設定します。",
  "advancedKeys.macro.add": "追加",
  "advancedKeys.macro.empty": "マクロアクションはありません...",
  "advancedKeys.macro.actionTap": "タップ",
  "advancedKeys.macro.actionPress": "押下",
  "advancedKeys.macro.actionRelease": "解除",

  // Tap-Hold
  "advancedKeys.tapHold.configureTitle": "タップホールドの割り当てを設定",
  "advancedKeys.tapHold.configureDescription":
    "キーのタップとホールドの割り当てを設定します。",
  "advancedKeys.tapHold.holdOnOtherKeyPressTitle": "他のキー押下時にホールド",
  "advancedKeys.tapHold.holdOnOtherKeyPressDescription":
    "タップホールド以外のキーが押された場合、即座にホールドアクションを実行します。",
  "advancedKeys.tapHold.tappingTermTitle": "タッピングターム",
  "advancedKeys.tapHold.tappingTermDescription":
    "ホールドアクションを実行するためにキーを押し続ける時間を設定します。",

  // Toggle
  "advancedKeys.toggle.configureTitle": "トグルの割り当てを設定",
  "advancedKeys.toggle.configureDescription":
    "キーのトグルアクションの割り当てを設定します。",
  "advancedKeys.toggle.tappingTermDescription":
    "通常のキー動作を実行するためにキーを押し続ける時間を設定します。",

  // Tick rate
  "advancedKeys.tickRate.title": "ティックレート",
  "advancedKeys.tickRate.description":
    "ティックレートは、高度なキーが連続して実行するアクション間の遅延を決めます。例えばタップアクションはキー押下と解除を連続して実行します。ティックレートを低くすると遅延は減りますが、ゲームやアプリが入力処理に追いつけない場合、入力が抜けることがあります。",
  "advancedKeys.tickRate.note":
    "ティックレートはプロファイルごとの設定で、ダイナミックキーストローク、タップホールド、マクロのキーにのみ影響します。",

  // Combos
  "combos.addTitle": "コンボを追加",
  "combos.itemTitle": "コンボ",
  "combos.itemDescription":
    "指定時間内に2〜4キーを同時に押すと、1つのキーコードを出力します。",
  "combos.activeCount": "有効なコンボ ({count}/{max})",
  "combos.empty": "有効なコンボはありません...",
  "combos.editTitle": "コンボを編集",
  "combos.instruction":
    "キーボード上のトリガーキー（2〜4個）を選択し、下から結果のキーコードを選んでください。",
  "combos.termTitle": "コンボ判定時間 (ms)",
  "combos.termDescription":
    "最初のキーを押してからコードを完成させるまでの時間です。",
  "combos.newTitle": "新しいコンボ",
  "combos.selectInstruction":
    "トリガーキーを2〜4個選択し、結果のキーコードを選んでください。",
  "combos.advancedKeyWarning":
    "このレイヤーで高度なキーが設定されているキーは使用できません。",
  "combos.removeTitle": "このコンボを削除しますか？",
  "combos.removeDescription": "このコンボを削除してもよろしいですか？",
  "combos.error.tooFew": "キーボード上で2つ以上のキーを選択してください。",
  "combos.error.duplicate": "コンボのキーは重複できません。",
  "combos.error.advancedKey":
    "選択したキーには、このレイヤーで既に高度なキーが設定されています。",
  "combos.error.invalidKeycode":
    "結果のキーコードを選択してください（なし・透過以外）。",
  "combos.error.duplicateCombo":
    "このレイヤーで同じキーセットを使うコンボが既にあります。",

  // Gamepad
  "gamepad.setupTab": "セットアップ",
  "gamepad.analogTab": "アナログ",
  "gamepad.xinputDisabled": "XInputインターフェースが無効です",
  "gamepad.enableXinputTitle": "XInputインターフェースを有効化",
  "gamepad.enableXinputTooltip":
    "キーボードをXboxコントローラーとして認識させ、ゲームパッド入力を行えるようにします。変更を反映するにはキーボードを再起動してください。この設定はすべてのプロファイルに適用されます。",
  "gamepad.setupTitle": "コントローラーの割り当て",
  "gamepad.setupDescription":
    "キーボードにゲームパッドのボタンを割り当てます。",
  "gamepad.keyboardEnabledTitle": "キーボード入力を有効化",
  "gamepad.keyboardEnabledDescription":
    "ゲームパッド入力と同時にキーボード入力も送信します。",
  "gamepad.overrideTitle": "ゲームパッドオーバーライド",
  "gamepad.overrideDescription":
    "ゲームパッドのボタンが割り当てられたキーのキーボード入力を無効にします。",
  "gamepad.analogTitle": "アナログカーブを設定",
  "gamepad.analogDescription":
    "キーボードのアナログ値がゲームパッドのアナログ入力に変換される方法を変更します。アナログカーブを手動で調整するか、以下からプリセットを選択できます。この設定はジョイスティックとトリガーの両方に影響します。",
  "gamepad.squareTitle": "スクエアジョイスティックモード",
  "gamepad.squareDescription":
    "ジョイスティックの円形の制限を外し、可動範囲を最大化します。",
  "gamepad.snappyTitle": "スナッピージョイスティック",
  "gamepad.snappyDescription":
    "反対方向のジョイスティック軸を合成せず、大きい方のアナログ値を使って反応を良くします。",
  "gamepad.startDeadzone": "キー開始デッドゾーン",
  "gamepad.startDeadzoneDescription":
    "ゲームパッドのアナログ入力は送信されません。",
  "gamepad.endDeadzone": "キー終了デッドゾーン",
  "gamepad.endDeadzoneDescription":
    "ゲームパッドのアナログ入力を最大で送信します。ジョイスティックの場合、角度は最も近い45度にスナップし、D-Padに近い動作になります。",
  "gamepad.analogValue": "アナログ値",
  "gamepad.keyPressDistance": "キー押下距離",
  "gamepad.preset.linear": "リニア",
  "gamepad.preset.aggressive": "アグレッシブ",
  "gamepad.preset.slow": "スロー",
  "gamepad.preset.smooth": "スムーズ",
  "gamepad.preset.step": "ステップ",
  "gamepad.preset.instant": "インスタント",
  "gamepad.preset.digital": "デジタル",
}
