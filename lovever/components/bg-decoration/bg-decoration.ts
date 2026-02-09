// bg-decoration.ts
import { ThemeManager } from '../../utils/theme';

Component({
  properties: {
    themeMode: {
      type: String,
      value: ThemeManager.getTheme()
    }
  },
  data: {},
  methods: {
    updateTheme(themeMode: string) {
      this.setData({ themeMode });
    }
  },
  observers: {
    'themeMode': function(themeMode: string) {
      // 当 themeMode 属性变化时更新
      console.log('bg-decoration theme changed:', themeMode);
    }
  },
  lifetimes: {
    attached() {
      console.log('背景装饰组件已加载');
    }
  }
});