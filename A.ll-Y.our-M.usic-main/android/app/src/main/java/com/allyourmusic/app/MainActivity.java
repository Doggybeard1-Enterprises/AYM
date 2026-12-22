package com.allyourmusic.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Window;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public final class MainActivity extends Activity {
    private WebView webView;
    private String homeHost;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window window = getWindow();
        window.setStatusBarColor(Color.rgb(17, 17, 15));
        window.setNavigationBarColor(Color.rgb(17, 17, 15));
        window.getDecorView().setSystemUiVisibility(0);

        Uri homeUri = Uri.parse(BuildConfig.HOME_URL);
        homeHost = homeUri.getHost();
        webView = new WebView(this);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(true);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (isHomeUrl(uri)) {
                    return false;
                }
                return openExternalLink(uri);
            }
        });
        setContentView(webView);
        webView.loadUrl(BuildConfig.HOME_URL);
    }

    private boolean isHomeUrl(Uri uri) {
        return "https".equalsIgnoreCase(uri.getScheme())
                && homeHost.equalsIgnoreCase(uri.getHost());
    }

    private boolean openExternalLink(Uri uri) {
        if (!"https".equalsIgnoreCase(uri.getScheme())) {
            return true;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (ActivityNotFoundException exception) {
            Toast.makeText(this, "No app is available to open this link.", Toast.LENGTH_SHORT).show();
        }
        return true;
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
