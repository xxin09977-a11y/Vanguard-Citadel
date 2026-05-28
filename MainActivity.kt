package com.example.vanguardcitadel

import android.os.Bundle
import android.view.KeyEvent
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        // Initialize WebView
        webView = findViewById(R.id.webView)
        
        // Configure WebView settings for optimal runtime performance of the React Web App
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = true
            loadsImagesAutomatically = true
            useWideViewPort = true
            loadWithOverviewMode = true
        }

        webView.webViewClient = WebViewClient()
        
        // Load the shared application production/development URL
        webView.loadUrl("https://ais-pre-i4rjpv3wzapaclpwmq35p3-606350069428.asia-southeast1.run.app")

        // 1. AndroidX modern OnBackPressedDispatcher approach (Safeguarded against persistent disablement)
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (::webView.isInitialized && webView.canGoBack()) {
                    webView.goBack() // Navigate backward inside web app history seamlessly
                } else {
                    isEnabled = false // Temporarily disable callback to let dispatcher pass handling to system
                    onBackPressedDispatcher.onBackPressed() // Request standard system back press
                    isEnabled = true // Re-enable so it works on subsequent app entries/returns
                }
            }
        })
    }

    // 2. Hardware/Physical Key Event fallback - Bulletproof workaround when WebView intercepts focus
    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        if (keyCode == KeyEvent.KEYCODE_BACK && ::webView.isInitialized && webView.canGoBack()) {
            webView.goBack()
            return true
        }
        return super.onKeyDown(keyCode, event)
    }
}
