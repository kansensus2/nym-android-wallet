package community.nymwallet.android

import android.graphics.Color
import android.os.Bundle
import android.view.View
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebView
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : TauriActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    val bars = SystemBarStyle.dark(Color.TRANSPARENT)
    enableEdgeToEdge(bars, bars)
    super.onCreate(savedInstanceState)

    // The recovery phrase is shown on screen: keep it out of screenshots and the recent apps list.
    window.setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE)

    // Keep the page clear of the status bar, the gesture bar and the keyboard.
    val content = findViewById<View>(android.R.id.content)
    content.setBackgroundColor(Color.rgb(0x24, 0x2B, 0x2D))
    ViewCompat.setOnApplyWindowInsetsListener(content) { view, insets ->
      val area = insets.getInsets(
        WindowInsetsCompat.Type.systemBars() or
          WindowInsetsCompat.Type.displayCutout() or
          WindowInsetsCompat.Type.ime()
      )
      view.setPadding(area.left, area.top, area.right, area.bottom)
      WindowInsetsCompat.CONSUMED
    }
  }

  override fun onWebViewCreate(webView: WebView) {
    webView.addJavascriptInterface(HistoryBridge(webView), "NymAndroid")
  }

  /**
   * Signing in and out loads another page in the same webview. The page calls this so that the back
   * button cannot return to the sign-in screens of a session that has already started, or ended.
   */
  private class HistoryBridge(private val webView: WebView) {
    @JavascriptInterface
    fun clearHistory() {
      webView.post { webView.clearHistory() }
    }
  }
}
