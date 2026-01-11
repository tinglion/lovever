// navigation.ts
// Navigation utility functions for WeChat Mini Program

/**
 * Navigate to home page
 */
export function navigateToHome(): void {
  wx.navigateTo({
    url: '/pages/index/index'
  });
}

/**
 * Navigate to jewel page
 */
export function navigateToJewel(): void {
  wx.navigateTo({
    url: '/pages/jewel/jewel'
  });
}

/**
 * Navigate to ring page
 */
export function navigateToRing(): void {
  wx.navigateTo({
    url: '/pages/ring/ring'
  });
}

/**
 * Navigate to stone page
 */
export function navigateToStone(): void {
  wx.navigateTo({
    url: '/pages/stone/stone'
  });
}

/**
 * Navigate to chat page
 */
export function navigateToChat(): void {
  wx.navigateTo({
    url: '/pages/chat/chat'
  });
}

/**
 * Navigate to choose stone page
 */
export function navigateToChooseStone(): void {
  wx.navigateTo({
    url: '/pages/chooseStone/chooseStone'
  });
}

/**
 * Navigate to mine page (personal center)
 */
export function navigateToMine(): void {
  wx.navigateTo({
    url: '/pages/mine/mine'
  });
}

/**
 * Go back to previous page
 */
export function navigateBack(): void {
  wx.navigateBack();
}

/**
 * Redirect to a page (replaces current page in history)
 */
export function redirectTo(url: string): void {
  wx.redirectTo({
    url
  });
}

/**
 * Switch to a tab (if using tab bar)
 */
export function switchTab(url: string): void {
  wx.switchTab({
    url
  });
}

/**
 * ReLaunch to a page (clears page stack)
 */
export function reLaunch(url: string): void {
  wx.reLaunch({
    url
  });
}