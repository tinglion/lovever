// bottom-actions.ts - 通用底部操作栏组件
import { ThemeManager } from "../../utils/theme";

Component({
  properties: {
    // 是否显示左侧圆形按钮
    showRoundButton: {
      type: Boolean,
      value: false,
    },
    // 圆形按钮图标类名
    roundButtonIcon: {
      type: String,
      value: "share-icon",
    },
    // 圆形按钮额外样式类名
    roundButtonClass: {
      type: String,
      value: "",
    },
    // 主要按钮文本
    mainButtonText: {
      type: String,
      value: "确认",
    },
    // 主要按钮额外样式类名
    mainButtonClass: {
      type: String,
      value: "",
    },
    // 是否显示右侧额外按钮
    showExtraButton: {
      type: Boolean,
      value: false,
    },
    // 额外按钮图标类名
    extraButtonIcon: {
      type: String,
      value: "share-icon",
    },
    // 额外按钮额外样式类名
    extraButtonClass: {
      type: String,
      value: "",
    },
    // 是否显示底部安全区域指示器
    showIndicator: {
      type: Boolean,
      value: true,
    },
    // 主题模式
    themeMode: {
      type: String,
      value: ThemeManager.getTheme(),
    },
  },

  methods: {
    // 圆形按钮点击事件
    onRoundButtonClick() {
      this.triggerEvent("roundButtonClick");
    },

    // 主要按钮点击事件
    onMainButtonClick() {
      this.triggerEvent("mainButtonClick");
    },

    // 额外按钮点击事件
    onExtraButtonClick() {
      this.triggerEvent("extraButtonClick");
    },
  },
});
