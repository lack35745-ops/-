package com.glass.browser;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.RenderEffect;
import android.graphics.Shader;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.text.InputType;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.CookieManager;
import android.webkit.DownloadListener;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.URLEncoder;
import java.util.ArrayList;

public class MainActivity extends Activity {

    private static final int C_ACCENT = 0xFF6C8CFF;
    private static final int C_BAR = 0xB21A1F2E;   // 顶栏玻璃深色
    private static final int C_GLASS = 0x33FFFFFF; // 玻璃白

    private FrameLayout root;
    // 主页
    private FrameLayout homeView;
    private ImageView bgImage;
    private View bgDim;
    private LinearLayout searchWrap;
    private EditText searchBox;
    private TextView clearBtn;
    // 浏览器
    private FrameLayout browserView;
    private FrameLayout webHost;
    private EditText urlBar;
    private TextView tabCountLabel;
    private ProgressBar progress;
    // 标签总览
    private FrameLayout overviewView;
    private LinearLayout deck;
    private TextView overviewCount;
    // 下载面板
    private LinearLayout dlPanel;
    private TextView dlName, dlInfo;
    private ProgressBar dlBar;
    private long dlId = -1;
    private long dlLastBytes = 0, dlLastTime = 0;
    private Handler h = new Handler();
    private Runnable dlTicker;

    // 标签
    private ArrayList<Tab> tabs = new ArrayList<Tab>();
    private int cur = -1;

    private ValueCallback<Uri[]> filePathCallback;

    private float edgeX = 0, edgeY = 0;
    private boolean edgeDrag = false;
    private TextView bookmarkFab;
    private LinearLayout homeTop, browserTopBar;
    private TextView homeTitle;
    private TextView homeSetBtn;

    class Tab {
        WebView web;
        String title = "";
        String url = "";
        Bitmap favicon;
        Bitmap thumb;
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (!Theme.dark(this)) setTheme(android.R.style.Theme_Material_Light_NoActionBar);
        getWindow().requestFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,
                WindowManager.LayoutParams.FLAG_FULLSCREEN);

        root = new FrameLayout(this);
        root.setBackgroundColor(Theme.bg(this));

        buildHome();
        buildBrowser();
        buildOverview();
        buildDlPanel();

        setContentView(root);
        showHome();
    }

    // ============ 主页 ============
    private void buildHome() {
        homeView = new FrameLayout(this);
        homeView.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));

        bgImage = new ImageView(this);
        bgImage.setScaleType(ImageView.ScaleType.CENTER_CROP);
        bgImage.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));
        homeView.addView(bgImage);

        bgDim = new View(this);
        bgDim.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));
        homeView.addView(bgDim);

        // 顶部标题 + 右上角设置
        homeTop = new LinearLayout(this);
        homeTop.setOrientation(LinearLayout.HORIZONTAL);
        homeTop.setGravity(Gravity.CENTER_VERTICAL);
        homeTop.setPadding(dp(20), dp(22), dp(12), 0);
        homeTop.setBackgroundColor(0x00000000);
        FrameLayout.LayoutParams tp = new FrameLayout.LayoutParams(-1, -2);
        tp.gravity = Gravity.TOP;
        homeTop.setLayoutParams(tp);

        homeTitle = new TextView(this);
        homeTitle.setText("曜璃浏览器");
        homeTitle.setTextColor(homeDarkBg() ? 0xFFFFFFFF : 0xFF1A1F2E);
        homeTitle.setTextSize(22);
        homeTitle.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(0, -2, 1f);
        homeTitle.setLayoutParams(tlp);
        homeTop.addView(homeTitle);

        homeSetBtn = iconBtn("☰", homeDarkBg() ? 0x22FFFFFF : 0x22000000,
                homeDarkBg() ? 0xFFFFFFFF : 0xFF3A4A66, 18);
        homeTop.addView(homeSetBtn);
        homeSetBtn.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { openSettings(); }
        });
        homeView.addView(homeTop);

        // 搜索框
        searchWrap = new LinearLayout(this);
        searchWrap.setOrientation(LinearLayout.HORIZONTAL);
        searchWrap.setGravity(Gravity.CENTER_VERTICAL);
        searchWrap.setPadding(dp(10), 0, dp(8), 0);
        FrameLayout.LayoutParams sp = new FrameLayout.LayoutParams(dp(320), dp(56));
        sp.gravity = Gravity.CENTER_HORIZONTAL | Gravity.CENTER_VERTICAL;
        searchWrap.setLayoutParams(sp);
        searchWrap.setElevation(dp(8));

        searchBox = new EditText(this);
        searchBox.setSingleLine(true);
        searchBox.setHint("搜索或输入网址");
        searchBox.setHintTextColor(homeDarkBg() ? 0x99FFFFFF : 0xAA3A4A66);
        searchBox.setTextColor(homeDarkBg() ? 0xFFFFFFFF : 0xFF1A1F2E);
        searchBox.setTextSize(16);
        searchBox.setBackgroundColor(Color.TRANSPARENT);
        searchBox.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
        searchBox.setImeOptions(EditorInfo.IME_ACTION_GO);
        LinearLayout.LayoutParams elp = new LinearLayout.LayoutParams(0, -2, 1f);
        elp.leftMargin = dp(6);
        searchBox.setLayoutParams(elp);
        searchBox.setOnEditorActionListener(new TextView.OnEditorActionListener() {
            public boolean onEditorAction(TextView v, int actionId, android.view.KeyEvent ev) {
                if (actionId == EditorInfo.IME_ACTION_GO) { go(); return true; }
                return false;
            }
        });
        searchWrap.addView(searchBox);

        // 清空按钮
        clearBtn = new TextView(this);
        clearBtn.setText("✕");
        clearBtn.setTextColor(Theme.sub(this));
        clearBtn.setTextSize(15);
        clearBtn.setGravity(Gravity.CENTER);
        clearBtn.setPadding(dp(8), dp(6), dp(4), dp(6));
        clearBtn.setVisibility(View.GONE);
        clearBtn.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { searchBox.setText(""); }
        });
        searchWrap.addView(clearBtn);

        // 搜索按钮
        final TextView searchBtn = new TextView(this);
        searchBtn.setText("\uD83D\uDD0D");
        searchBtn.setTextSize(16);
        searchBtn.setGravity(Gravity.CENTER);
        searchBtn.setPadding(dp(4), dp(6), dp(8), dp(6));
        searchBtn.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { go(); }
        });
        searchWrap.addView(searchBtn);

        searchBox.addTextChangedListener(new android.text.TextWatcher() {
            public void beforeTextChanged(CharSequence s, int a, int b2, int c2) { }
            public void onTextChanged(CharSequence s, int a, int b2, int c2) {
                clearBtn.setVisibility(s.length() > 0 ? View.VISIBLE : View.GONE);
            }
            public void afterTextChanged(android.text.Editable s) { }
        });

        homeView.addView(searchWrap);

        // 主页左缘透明触摸条：右滑呼出历史记录
        View homeEdge = new View(this);
        FrameLayout.LayoutParams hep = new FrameLayout.LayoutParams(dp(26), -1);
        hep.gravity = Gravity.LEFT;
        homeEdge.setLayoutParams(hep);
        homeEdge.setBackgroundColor(0x00000000);
        attachEdgeSwipe(homeEdge, new Runnable() {
            public void run() { startActivity(new Intent(MainActivity.this, HistoryActivity.class)); }
        });
        homeView.addView(homeEdge);

        root.addView(homeView);
    }

    private void go() {
        String q = searchBox.getText().toString().trim();
        if (q.length() == 0) return;
        String url = normalize(q);
        hideIme(searchBox);
        if (url == null) {
            toast("未设置搜索引擎，请输入完整网址（含 https://）");
            return;
        }
        navigate(url);
    }

    // ============ 浏览器 ============
    private void buildBrowser() {
        browserView = new FrameLayout(this);
        browserView.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));
        browserView.setBackgroundColor(Theme.bg(this));

        webHost = new FrameLayout(this);
        FrameLayout.LayoutParams wh = new FrameLayout.LayoutParams(-1, -1);
        webHost.setLayoutParams(wh);
        browserView.addView(webHost);

        // 顶部工具条
        browserTopBar = new LinearLayout(this);
        browserTopBar.setOrientation(LinearLayout.HORIZONTAL);
        browserTopBar.setGravity(Gravity.CENTER_VERTICAL);
        browserTopBar.setPadding(dp(8), dp(10), dp(8), dp(8));
        browserTopBar.setBackgroundColor(Theme.bar(this));
        FrameLayout.LayoutParams tbp = new FrameLayout.LayoutParams(-1, -2);
        tbp.gravity = Gravity.TOP;
        browserTopBar.setLayoutParams(tbp);

        TextView back = iconBtn("‹", Theme.chipBg(this), Theme.chipFg(this), 20);
        back.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { goBack(); }
        });
        browserTopBar.addView(back);

        urlBar = new EditText(this);
        urlBar.setSingleLine(true);
        urlBar.setHint("输入网址");
        urlBar.setHintTextColor(Theme.hint(this));
        urlBar.setTextColor(Theme.text(this));
        urlBar.setTextSize(14);
        urlBar.setBackground(Ui.roundStroke(Theme.chipBg(this), 12, dpDensity(), 1,
                Theme.dark(this) ? 0x33FFFFFF : 0x22000000));
        urlBar.setPadding(dp(12), 0, dp(12), 0);
        urlBar.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
        urlBar.setImeOptions(EditorInfo.IME_ACTION_GO);
        LinearLayout.LayoutParams ulp = new LinearLayout.LayoutParams(0, dp(42), 1f);
        ulp.leftMargin = dp(8);
        ulp.rightMargin = dp(8);
        urlBar.setLayoutParams(ulp);
        urlBar.setOnEditorActionListener(new TextView.OnEditorActionListener() {
            public boolean onEditorAction(TextView v, int actionId, android.view.KeyEvent ev) {
                if (actionId == EditorInfo.IME_ACTION_GO) {
                    String q = urlBar.getText().toString().trim();
                    if (q.length() > 0) {
                        String u = normalize(q);
                        if (u != null) { navigate(u); }
                        hideIme(urlBar);
                    }
                    return true;
                }
                return false;
            }
        });
        browserTopBar.addView(urlBar);

        tabCountLabel = iconBtn("▤ 0", Theme.chipBg(this), Theme.chipFg(this), 14);
        tabCountLabel.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { showOverview(); }
        });
        browserTopBar.addView(tabCountLabel);

        TextView setBtn = iconBtn("⋮", Theme.chipBg(this), Theme.chipFg(this), 16);
        setBtn.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { openSettings(); }
        });
        browserTopBar.addView(setBtn);

        browserView.addView(browserTopBar);

        // 进度条
        progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setMax(100);
        FrameLayout.LayoutParams pp = new FrameLayout.LayoutParams(-1, dp(2));
        pp.gravity = Gravity.TOP;
        pp.topMargin = dp(58);
        progress.setLayoutParams(pp);
        progress.setProgressDrawable(new GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                new int[]{0xFF5B8CFF, 0xFF8C6CFF}));
        browserView.addView(progress);

        // 右下角收藏按钮
        bookmarkFab = iconBtn("☆", 0xCC2A3350, Color.WHITE, 20);
        FrameLayout.LayoutParams fbp = new FrameLayout.LayoutParams(dp(52), dp(52));
        fbp.gravity = Gravity.BOTTOM | Gravity.RIGHT;
        fbp.rightMargin = dp(16);
        fbp.bottomMargin = dp(20);
        bookmarkFab.setLayoutParams(fbp);
        bookmarkFab.setElevation(dp(10));
        bookmarkFab.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { toggleBookmark(); }
        });
        browserView.addView(bookmarkFab);

        // 左缘透明触摸条：右滑呼出标签总览
        View edgeStrip = new View(this);
        FrameLayout.LayoutParams esp = new FrameLayout.LayoutParams(dp(26), -1);
        esp.gravity = Gravity.LEFT;
        edgeStrip.setLayoutParams(esp);
        edgeStrip.setBackgroundColor(0x00000000);
        attachEdgeSwipe(edgeStrip, new Runnable() {
            public void run() { showOverview(); }
        });
        browserView.addView(edgeStrip);

        root.addView(browserView);
    }

    // ============ 标签总览 ============
    private void buildOverview() {
        overviewView = new FrameLayout(this);
        overviewView.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));
        overviewView.setBackgroundColor(Theme.dark(this) ? 0xE6070A12 : 0xF2F1F3F8);

        ScrollView sc = new ScrollView(this);
        sc.setFillViewport(true);
        sc.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));

        LinearLayout wrap = new LinearLayout(this);
        wrap.setOrientation(LinearLayout.VERTICAL);
        wrap.setPadding(dp(16), dp(24), dp(16), dp(24));
        wrap.setLayoutParams(new ScrollView.LayoutParams(-1, -2));
        sc.addView(wrap);

        // 顶部标题行
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams hp = new LinearLayout.LayoutParams(-1, -2);
        hp.bottomMargin = dp(6);
        head.setLayoutParams(hp);

        overviewCount = new TextView(this);
        overviewCount.setText("标签页");
        overviewCount.setTextColor(Theme.text(this));
        overviewCount.setTextSize(20);
        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(0, -2, 1f);
        overviewCount.setLayoutParams(clp);
        head.addView(overviewCount);

        TextView newBtn = iconBtn("＋ 新建", 0x336C8CFF, 0xFFAFC4FF, 14);
        newBtn.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { newBlankTab(); }
        });
        head.addView(newBtn);
        wrap.addView(head);

        deck = new LinearLayout(this);
        deck.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams dp_ = new LinearLayout.LayoutParams(-1, -2);
        dp_.topMargin = dp(8);
        deck.setLayoutParams(dp_);
        wrap.addView(deck);

        overviewView.addView(sc);
        root.addView(overviewView);
    }

    private void buildDeck() {
        deck.removeAllViews();
        if (cur >= 0) captureTab(tabs.get(cur));
        int n = tabs.size();
        overviewCount.setText("标签页 · " + n);
        for (int i = 0; i < n; i++) {
            final Tab t = tabs.get(i);
            View card = makeCard(t, n - i);
            deck.addView(card);
        }
    }

    private View makeCard(final Tab t, final int elev) {
        FrameLayout card = new FrameLayout(this);
        LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(-1, dp(200));
        cp.bottomMargin = -dp(138);
        card.setLayoutParams(cp);
        card.setElevation(dp(elev * 3));
        card.setBackground(Ui.round(Theme.card(this), 18, dpDensity()));
        card.setClipToOutline(true);

        ImageView thumb = new ImageView(this);
        thumb.setScaleType(ImageView.ScaleType.CENTER_CROP);
        thumb.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));
        if (t.thumb != null) thumb.setImageBitmap(t.thumb);
        else thumb.setBackgroundColor(Theme.dark(this) ? 0xFF111827 : 0xFFE2E6EE);
        card.addView(thumb);

        // 底部信息条
        LinearLayout info = new LinearLayout(this);
        info.setOrientation(LinearLayout.HORIZONTAL);
        info.setGravity(Gravity.CENTER_VERTICAL);
        info.setPadding(dp(12), dp(8), dp(8), dp(8));
        info.setBackgroundColor(Theme.dark(this) ? 0xB0121726 : 0xCCFFFFFF);
        FrameLayout.LayoutParams ip = new FrameLayout.LayoutParams(-1, -2);
        ip.gravity = Gravity.BOTTOM;
        info.setLayoutParams(ip);

        ImageView fav = new ImageView(this);
        fav.setScaleType(ImageView.ScaleType.CENTER_CROP);
        LinearLayout.LayoutParams fvp = new LinearLayout.LayoutParams(dp(18), dp(18));
        fav.setLayoutParams(fvp);
        Bitmap f = (t.favicon != null) ? t.favicon : loadFaviconFallback();
        fav.setImageBitmap(f);
        info.addView(fav);

        TextView tt = new TextView(this);
        tt.setText(t.title.length() > 0 ? t.title : t.url);
        tt.setTextColor(Theme.text(this));
        tt.setTextSize(13);
        tt.setSingleLine(true);
        tt.setEllipsize(TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams ttp = new LinearLayout.LayoutParams(0, -2, 1f);
        ttp.leftMargin = dp(8);
        tt.setLayoutParams(ttp);
        info.addView(tt);

        TextView close = iconBtn("✕", Theme.dark(this) ? 0x22FFFFFF : 0x22000000, Theme.text(this), 12);
        close.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { closeTab(t); }
        });
        info.addView(close);
        card.addView(info);

        card.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { openTab(t); }
        });
        return card;
    }

    // ============ 下载面板 ============
    private void buildDlPanel() {
        dlPanel = new LinearLayout(this);
        ((LinearLayout) dlPanel).setOrientation(LinearLayout.VERTICAL);
        dlPanel.setPadding(dp(16), dp(12), dp(16), dp(12));
        dlPanel.setBackground(Ui.round(Theme.dark(this) ? 0xF01A2233 : 0xF2FFFFFF, 18, dpDensity()));
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(-1, -2);
        lp.gravity = Gravity.BOTTOM;
        lp.leftMargin = dp(10);
        lp.rightMargin = dp(10);
        lp.bottomMargin = dp(10);
        dlPanel.setLayoutParams(lp);
        dlPanel.setElevation(dp(16));
        dlPanel.setVisibility(View.GONE);

        dlName = new TextView(this);
        dlName.setTextColor(Theme.text(this));
        dlName.setTextSize(14);
        dlName.setSingleLine(true);
        dlName.setEllipsize(TextUtils.TruncateAt.MIDDLE);
        dlPanel.addView(dlName);

        dlBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        dlBar.setMax(100);
        LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(-1, dp(6));
        bp.topMargin = dp(8);
        dlBar.setLayoutParams(bp);
        dlBar.setProgressDrawable(new GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                new int[]{0xFF5B8CFF, 0xFF35D0BA}));
        dlPanel.addView(dlBar);

        dlInfo = new TextView(this);
        dlInfo.setTextColor(Theme.sub(this));
        dlInfo.setTextSize(12);
        LinearLayout.LayoutParams ip2 = new LinearLayout.LayoutParams(-2, -2);
        ip2.topMargin = dp(6);
        dlInfo.setLayoutParams(ip2);
        dlPanel.addView(dlInfo);

        LinearLayout btns = new LinearLayout(this);
        btns.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams btp = new LinearLayout.LayoutParams(-2, -2);
        btp.topMargin = dp(8);
        btns.setLayoutParams(btp);
        TextView cancel = iconBtn("取消下载", 0x22FF5B5B, 0xFFFFA0A0, 13);
        cancel.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { cancelDownload(); }
        });
        TextView page = iconBtn("下载页面 →", 0x336C8CFF, 0xFFAFC4FF, 13);
        LinearLayout.LayoutParams pgp = new LinearLayout.LayoutParams(-2, -2);
        pgp.leftMargin = dp(10);
        page.setLayoutParams(pgp);
        page.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) {
                startActivity(new Intent(MainActivity.this, DownloadsActivity.class));
            }
        });
        btns.addView(cancel);
        btns.addView(page);
        dlPanel.addView(btns);

        root.addView(dlPanel);
    }

    // ============ 视图切换 ============
    private void showHome() {
        applyBackground();
        applySearchStyle();
        homeView.setVisibility(View.VISIBLE);
        browserView.setVisibility(View.GONE);
        overviewView.setVisibility(View.GONE);
    }

    private void showBrowser() {
        if (cur < 0) return;
        browserView.setVisibility(View.VISIBLE);
        homeView.setVisibility(View.GONE);
        overviewView.setVisibility(View.GONE);
        attachWeb(tabs.get(cur));
        updateTopBar();
        tabCountLabel.setText("▤ " + tabs.size());
    }

    private void showOverview() {
        buildDeck();
        overviewView.setVisibility(View.VISIBLE);
        browserView.setVisibility(View.GONE);
        homeView.setVisibility(View.GONE);
        Ui.fadeIn(overviewView, 180);
    }

    private void updateTopBar() {
        if (cur < 0) return;
        Tab t = tabs.get(cur);
        String u = t.url;
        if (u == null || u.length() == 0) u = "";
        if (!urlBar.hasFocus()) {
            urlBar.setText(u.startsWith("file://") ? "" : u);
        }
        updateBookmarkFab();
    }

    private void updateBookmarkFab() {
        if (bookmarkFab == null) return;
        Tab t = currentTab();
        if (t == null || t.url == null || t.url.length() == 0) {
            bookmarkFab.setText("☆");
            return;
        }
        bookmarkFab.setText(Store.hasBookmark(this, t.url) ? "★" : "☆");
    }

    private void toggleBookmark() {
        Tab t = currentTab();
        if (t == null || t.url == null || t.url.length() == 0) {
            toast("当前无页面可收藏");
            return;
        }
        if (Store.hasBookmark(this, t.url)) {
            Store.removeBookmark(this, t.url);
            bookmarkFab.setText("☆");
            toast("已取消收藏");
        } else {
            Store.addBookmark(this, t.title, t.url);
            bookmarkFab.setText("★");
            toast("已收藏到收藏夹");
        }
    }

    // ============ 标签管理 ============
    private Tab newTab() {
        Tab t = new Tab();
        WebView web = new WebView(this);
        web.setBackgroundColor(0xFF0B0F1A);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setSupportMultipleWindows(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        if (Build.VERSION.SDK_INT >= 26) s.setSafeBrowsingEnabled(false);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url.startsWith("tel:") || url.startsWith("mailto:") || url.startsWith("intent:")
                        || url.startsWith("market:")) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); }
                    catch (ActivityNotFoundException e) { }
                    return true;
                }
                return false;
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap fav) {
                syncFromWeb(t, view);
                if (t == currentTab()) updateTopBar();
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                syncFromWeb(t, view);
                if (t == currentTab()) {
                    updateTopBar();
                    progress.setProgress(100);
                    progress.setVisibility(View.GONE);
                }
                h.postDelayed(new Runnable() {
                    public void run() {
                        if (t == currentTab()) captureTab(t);
                        syncFromWeb(t, view);
                    }
                }, 300);
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onReceivedTitle(WebView view, String title) {
                t.title = title;
                if (t == currentTab()) updateTopBar();
            }

            @Override
            public void onProgressChanged(WebView view, int p) {
                if (t == currentTab()) {
                    if (p < 100) {
                        progress.setVisibility(View.VISIBLE);
                        progress.setProgress(p);
                    } else {
                        progress.setVisibility(View.GONE);
                    }
                }
            }

            @Override
            public boolean onShowFileChooser(WebView wv, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try {
                    startActivityForResult(Intent.createChooser(i, "选择文件"), 100);
                } catch (ActivityNotFoundException e) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }

            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture,
                                          android.os.Message resultMsg) {
                WebView.WebViewTransport tr = (WebView.WebViewTransport) resultMsg.obj;
                Tab nt = newTab();
                attachWeb(nt);
                tr.setWebView(nt.web);
                resultMsg.sendToTarget();
                return true;
            }
        });

        web.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String contentDisposition,
                                        String mimeType, long contentLength) {
                final String name = URLUtil.guessFileName(url, contentDisposition, mimeType);
                confirmDownload(url, userAgent, name);
            }
        });

        t.web = web;
        tabs.add(t);
        if (tabs.size() > 8) {
            Tab old = tabs.remove(0);
            if (old != null && old.web != null) old.web.destroy();
        }
        return t;
    }

    private void syncFromWeb(Tab t, WebView view) {
        if (t == null || view == null) return;
        t.url = view.getUrl();
        if (view.getTitle() != null) t.title = view.getTitle();
        if (Build.VERSION.SDK_INT >= 26) {
            Bitmap f = view.getFavicon();
            if (f != null) t.favicon = f;
        }
    }

    private Tab currentTab() { return (cur >= 0 && cur < tabs.size()) ? tabs.get(cur) : null; }

    private void attachWeb(Tab t) {
        webHost.removeAllViews();
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(-1, -1);
        webHost.addView(t.web, lp);
    }

    private void navigate(String url) {
        Tab t = currentTab();
        if (t == null) {
            t = newTab();
            cur = tabs.size() - 1;
        }
        t.url = url;
        t.web.loadUrl(url);
        Store.addHistory(this, "", url);
        showBrowser();
        captureTabLater();
    }

    private void openTab(Tab t) {
        int i = tabs.indexOf(t);
        if (i < 0) return;
        cur = i;
        showBrowser();
    }

    private void closeTab(final Tab t) {
        if (tabs.size() <= 1) {
            // 最后一个标签：销毁并回到主页
            tabs.remove(t);
            if (t.web != null) t.web.destroy();
            cur = -1;
            showHome();
            return;
        }
        int i = tabs.indexOf(t);
        tabs.remove(t);
        if (t.web != null) t.web.destroy();
        if (i <= cur && cur > 0) cur--;
        if (cur >= tabs.size()) cur = tabs.size() - 1;
        buildDeck();
        if (tabs.isEmpty()) showHome();
    }

    private void newBlankTab() {
        Tab t = newTab();
        cur = tabs.size() - 1;
        showBrowser();
    }

    // ============ 下载 ============
    private void confirmDownload(final String url, final String ua, final String name) {
        AlertDialog d = new AlertDialog.Builder(this)
                .setTitle("下载文件")
                .setMessage("是否下载：\n" + name + " ？")
                .setNegativeButton("取消", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) { d.dismiss(); }
                })
                .setPositiveButton("确定", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) {
                        startDownload(url, ua, name);
                    }
                }).create();
        d.show();
    }

    private void startDownload(String url, String ua, String name) {
        try {
            DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
            r.addRequestHeader("User-Agent", ua);
            r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE);
            r.setTitle(name);
            r.setDescription("正在下载 · 曜璃浏览器");
            r.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
            DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
            dlId = dm.enqueue(r);
            Store.addDownload(this, dlId, name);
            showDlPanel(name);
            toast("已开始下载，可点「下载页面」查看");
        } catch (Exception e) {
            toast("下载失败：" + e.getMessage());
        }
    }

    private void showDlPanel(String name) {
        dlName.setText(name);
        dlBar.setProgress(0);
        dlInfo.setText("准备下载…");
        dlPanel.setVisibility(View.VISIBLE);
        Ui.slideUp(dlPanel, 240);
        dlLastBytes = 0;
        dlLastTime = System.currentTimeMillis();
        if (dlTicker == null) {
            dlTicker = new Runnable() {
                public void run() { tickDownload(); }
            };
        }
        h.removeCallbacks(dlTicker);
        h.postDelayed(dlTicker, 500);
    }

    private void tickDownload() {
        if (dlId < 0) return;
        try {
            DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
            DownloadManager.Query q = new DownloadManager.Query().setFilterById(dlId);
            Cursor c = dm.query(q);
            if (c != null && c.moveToFirst()) {
                int stIdx = c.getColumnIndex(DownloadManager.COLUMN_STATUS);
                int soIdx = c.getColumnIndex(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR);
                int toIdx = c.getColumnIndex(DownloadManager.COLUMN_TOTAL_SIZE_BYTES);
                int status = c.getInt(stIdx);
                long soFar = c.getLong(soIdx);
                long total = c.getLong(toIdx);
                long now = System.currentTimeMillis();
                long dt = now - dlLastTime;
                if (dt > 0) {
                    long speed = (soFar - dlLastBytes) * 1000L / dt;
                    if (speed < 0) speed = 0;
                    String spd = humanBytes(speed) + "/s";
                    if (status == DownloadManager.STATUS_SUCCESSFUL) {
                        dlInfo.setText("下载完成");
                        dlBar.setProgress(100);
                        h.postDelayed(new Runnable() {
                            public void run() { dlPanel.setVisibility(View.GONE); }
                        }, 2000);
                        c.close();
                        return;
                    } else if (status == DownloadManager.STATUS_FAILED) {
                        dlInfo.setText("下载失败");
                        c.close();
                        return;
                    } else {
                        int pct = (total > 0) ? (int) (soFar * 100 / total) : 0;
                        dlBar.setProgress(pct);
                        dlInfo.setText("下载中 " + pct + "% · " + humanBytes(soFar)
                                + (total > 0 ? "/" + humanBytes(total) : "") + " · " + spd);
                    }
                }
                dlLastBytes = soFar;
                dlLastTime = now;
                c.close();
            }
        } catch (Exception e) { }
        if (dlPanel.getVisibility() == View.VISIBLE) {
            h.postDelayed(dlTicker, 700);
        }
    }

    private void cancelDownload() {
        if (dlId >= 0) {
            try {
                DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
                dm.remove(dlId);
            } catch (Exception e) { }
        }
        dlPanel.setVisibility(View.GONE);
        toast("已取消下载");
    }

    // ============ 背景 / 搜索框样式 ============
    private float dpDensity() { return getResources().getDisplayMetrics().density; }
    private int dp(float v) { return Ui.dp(this, v); }

    private boolean homeDarkBg() { return !Store.bgPath(this).equals("white"); }

    private void applyBackground() {
        String path = Store.bgPath(this);
        int bright = Store.bgBrightness(this);
        int blur = Store.bgBlur(this);
        boolean dark = homeDarkBg();
        if (homeTitle != null) homeTitle.setTextColor(dark ? 0xFFFFFFFF : 0xFF1A1F2E);
        if (homeSetBtn != null) {
            homeSetBtn.setTextColor(dark ? 0xFFFFFFFF : 0xFF3A4A66);
            homeSetBtn.setBackground(Ui.round(dark ? 0x22FFFFFF : 0x22000000, 12, dpDensity()));
        }

        if (path.equals("white")) {
            bgImage.setImageBitmap(null);
            bgImage.setRenderEffect(null);
            bgImage.setBackgroundColor(0xFFFFFFFF);
        } else if (path.startsWith("gradient:")) {
            bgImage.setImageBitmap(null);
            bgImage.setRenderEffect(null);
            bgImage.setBackground(gradientFor(path));
        } else {
            bgImage.setBackground(null);
            Bitmap bmp = loadBgBitmap(path);
            if (bmp != null) {
                if (blur > 0) {
                    if (Build.VERSION.SDK_INT >= 31) {
                        float r = blur * 2.5f;
                        bgImage.setRenderEffect(RenderEffect.createBlurEffect(r, r, Shader.TileMode.CLAMP));
                        bgImage.setImageBitmap(bmp);
                    } else {
                        bgImage.setRenderEffect(null);
                        bgImage.setImageBitmap(blurBitmap(bmp, blur));
                    }
                } else {
                    bgImage.setRenderEffect(null);
                    bgImage.setImageBitmap(bmp);
                }
            }
        }
        // 亮度压暗
        int dim = (int) ((100 - bright) * 2.55f * 0.75f);
        if (dim < 0) dim = 0;
        if (dim > 255) dim = 255;
        bgDim.setBackgroundColor(Color.argb(dim, 0, 0, 0));
    }

    private GradientDrawable gradientFor(String path) {
        int idx = 0;
        try { idx = Integer.parseInt(path.substring(path.indexOf(':') + 1)); } catch (Exception e) { }
        int[][] cols = {
                {0xFF7F7FD5, 0xFF86A8E7, 0xFF91EAE4},
                {0xFF141E30, 0xFF243B55, 0xFF2E5EAA},
                {0xFFF7971E, 0xFFFF5F6D, 0xFF6A11CB}
        };
        int[] c = cols[idx % cols.length];
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TL_BR, c);
        return g;
    }

    private Bitmap loadBgBitmap(String path) {
        try {
            if (path.startsWith("asset:")) {
                String name = path.substring(6);
                InputStream in = getAssets().open(name);
                Bitmap b = BitmapFactory.decodeStream(in);
                in.close();
                return b;
            } else if (path.startsWith("file:")) {
                return BitmapFactory.decodeFile(path.substring(5));
            }
        } catch (Exception e) { }
        return null;
    }

    private Bitmap loadFaviconFallback() {
        try {
            InputStream in = getAssets().open("favicon_default.png");
            Bitmap b = BitmapFactory.decodeStream(in);
            in.close();
            return b;
        } catch (Exception e) { }
        return null;
    }

    private Bitmap blurBitmap(Bitmap src, int radius) {
        if (src == null) return null;
        int w = src.getWidth(), h = src.getHeight();
        float s = 1f / Math.max(1, radius);
        int sw = Math.max(2, (int) (w * s));
        int sh = Math.max(2, (int) (h * s));
        Bitmap small = Bitmap.createScaledBitmap(src, sw, sh, true);
        return Bitmap.createScaledBitmap(small, w, h, true);
    }

    private void applySearchStyle() {
        int style = Store.searchStyle(this);
        int size = Store.searchSize(this);
        int opacity = Store.searchOpacity(this);
        int texture = Store.searchTexture(this);

        FrameLayout.LayoutParams sp = (FrameLayout.LayoutParams) searchWrap.getLayoutParams();
        int baseW = dp(320);
        sp.width = baseW * size / 100;
        sp.height = dp(56);
        int pos = Store.searchPos(this);
        if (pos == 0) sp.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL;
        else if (pos == 2) sp.gravity = Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL;
        else sp.gravity = Gravity.CENTER;
        if (pos == 0) sp.topMargin = dp(120);
        if (pos == 2) sp.bottomMargin = dp(180);
        searchWrap.setLayoutParams(sp);

        float r = (style == 1) ? sp.height / 2f : (style == 2 ? dp(8) : dp(16));
        int a = (int) (opacity * 2.55f);
        boolean dark = homeDarkBg();
        GradientDrawable g;
        if (texture == 1) {
            g = Ui.round(Ui.alpha(dark ? 0xFF1B2233 : 0xFFFFFFFF, a), r / dpDensity(), dpDensity());
        } else if (texture == 2) {
            g = Ui.roundStroke(Ui.alpha(dark ? 0xFF0B0F1A : 0xFFFFFFFF, Math.max(20, a)),
                    r / dpDensity(), dpDensity(), dp(1.5f), dark ? 0x99FFFFFF : 0x66202030);
        } else {
            g = Ui.roundStroke(Ui.alpha(dark ? 0xFF8A9BB8 : 0xFFFFFFFF, Math.min(255, a)),
                    r / dpDensity(), dpDensity(), dp(1), dark ? 0x55FFFFFF : 0x66202030);
        }
        searchWrap.setBackground(g);
        searchBox.setTextColor(dark ? 0xFFFFFFFF : 0xFF1A1F2E);
        searchBox.setHintTextColor(dark ? 0x99FFFFFF : 0xAA3A4A66);
        clearBtn.setTextColor(dark ? 0xBBFFFFFF : 0xFF6B7A93);
    }

    // ============ 手势：左缘右滑呼出总览 ============
    private void attachEdgeSwipe(View v, final Runnable action) {
        v.setOnTouchListener(new View.OnTouchListener() {
            public boolean onTouch(View view, MotionEvent ev) {
                switch (ev.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN:
                        edgeX = ev.getX();
                        edgeY = ev.getY();
                        edgeDrag = true;
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        if (edgeDrag) {
                            float dx = ev.getX() - edgeX;
                            if (dx > dp(40) && Math.abs(dx) > Math.abs(ev.getY() - edgeY) * 1.2f) {
                                edgeDrag = false;
                                action.run();
                                return true;
                            }
                        }
                        return true;
                    case MotionEvent.ACTION_UP:
                    case MotionEvent.ACTION_CANCEL:
                        edgeDrag = false;
                        return true;
                }
                return true;
            }
        });
    }

    // ============ 辅助 ============
    private TextView iconBtn(String glyph, int bg, int fg, float sizeDp) {
        TextView t = new TextView(this);
        t.setText(glyph);
        t.setTextColor(fg);
        t.setTextSize(sizeDp);
        t.setGravity(Gravity.CENTER);
        t.setPadding(dp(10), dp(6), dp(10), dp(6));
        t.setBackground(Ui.round(bg, 12, dpDensity()));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-2, -2);
        lp.rightMargin = dp(6);
        t.setLayoutParams(lp);
        return t;
    }

    private void openSettings() {
        startActivity(new Intent(this, SettingsActivity.class));
    }

    private void goBack() {
        Tab t = currentTab();
        if (t != null && t.web != null && t.web.canGoBack()) {
            t.web.goBack();
        } else if (tabs.size() > 0) {
            showHome();
        } else {
            finish();
        }
    }

    private void hideIme(View v) {
        InputMethodManager im = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
        if (im != null) im.hideSoftInputFromWindow(v.getWindowToken(), 0);
    }

    private String normalize(String in) {
        in = in.trim();
        if (in.length() == 0) return null;
        String low = in.toLowerCase();
        if (low.startsWith("http://") || low.startsWith("https://")
                || low.startsWith("file://") || low.startsWith("about:")
                || low.startsWith("data:")) return in;
        if (low.startsWith("javascript:")) return null;
        if (in.contains(" ") || !in.contains(".")) {
            return searchUrl(in);
        }
        return "https://" + in;
    }

    private String searchUrl(String q) {
        String eng = Store.engine(this);
        if (eng.equals("无")) return null;
        try {
            String e = URLEncoder.encode(q, "UTF-8");
            if (eng.equals("百度")) return "https://www.baidu.com/s?wd=" + e;
            if (eng.equals("必应")) return "https://www.bing.com/search?q=" + e;
            if (eng.equals("谷歌")) return "https://www.google.com/search?q=" + e;
        } catch (Exception ex) { }
        return null;
    }

    private String humanBytes(long b) {
        if (b < 1024) return b + "B";
        if (b < 1024 * 1024) return String.format("%.1fKB", b / 1024f);
        if (b < 1024 * 1024 * 1024) return String.format("%.1fMB", b / 1048576f);
        return String.format("%.2fGB", b / 1073741824f);
    }

    private void toast(String m) { Toast.makeText(this, m, Toast.LENGTH_SHORT).show(); }

    private void captureTab(Tab t) {
        if (t == null || t.web == null) return;
        try {
            int w = t.web.getWidth(), hh = t.web.getHeight();
            if (w <= 0 || hh <= 0) return;
            t.web.setDrawingCacheEnabled(true);
            t.web.buildDrawingCache();
            Bitmap cache = t.web.getDrawingCache();
            if (cache != null) {
                Bitmap copy = Bitmap.createBitmap(cache);
                if (t.thumb != null && !t.thumb.isRecycled()) t.thumb.recycle();
                t.thumb = copy;
            }
            t.web.setDrawingCacheEnabled(false);
        } catch (Throwable e) { }
    }

    private void captureTabLater() {
        h.postDelayed(new Runnable() {
            public void run() { if (cur >= 0) captureTab(tabs.get(cur)); }
        }, 600);
    }

    // ============ 生命周期 ============
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String url = intent.getStringExtra("url");
        if (url != null && url.length() > 0) {
            navigate(url);
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyTheme();
        if (cur >= 0) {
            Tab t = currentTab();
            if (t != null && t.web != null) t.web.onResume();
        }
        if (homeView != null && homeView.getVisibility() == View.VISIBLE) {
            applyBackground();
        }
    }

    private void applyTheme() {
        if (root == null) return;
        root.setBackgroundColor(Theme.bg(this));
        if (browserView != null) browserView.setBackgroundColor(Theme.bg(this));
        if (homeTitle != null) homeTitle.setTextColor(homeDarkBg() ? 0xFFFFFFFF : 0xFF1A1F2E);
        if (browserTopBar != null) browserTopBar.setBackgroundColor(Theme.bar(this));
        if (overviewView != null) overviewView.setBackgroundColor(Theme.dark(this) ? 0xE6070A12 : 0xF2F1F3F8);
        if (overviewCount != null) overviewCount.setTextColor(Theme.text(this));
        if (urlBar != null) {
            urlBar.setHintTextColor(Theme.hint(this));
            urlBar.setTextColor(Theme.text(this));
            urlBar.setBackground(Ui.roundStroke(Theme.chipBg(this), 12, dpDensity(), 1,
                    Theme.dark(this) ? 0x33FFFFFF : 0x22000000));
        }
        if (dlPanel != null) dlPanel.setBackground(Ui.round(Theme.dark(this) ? 0xF01A2233 : 0xF2FFFFFF, 18, dpDensity()));
        if (dlName != null) dlName.setTextColor(Theme.text(this));
        if (dlInfo != null) dlInfo.setTextColor(Theme.sub(this));
        if (searchBox != null) applySearchStyle();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (cur >= 0) {
            Tab t = currentTab();
            if (t != null && t.web != null) t.web.onPause();
        }
    }

    @Override
    public void onConfigurationChanged(android.content.res.Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyTheme();
        if (homeView != null && homeView.getVisibility() == View.VISIBLE) applyBackground();
        if (overviewView != null && overviewView.getVisibility() == View.VISIBLE) buildDeck();
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == 100 && filePathCallback != null) {
            Uri[] result = null;
            if (res == RESULT_OK && data != null && data.getData() != null) {
                result = new Uri[]{data.getData()};
            }
            filePathCallback.onReceiveValue(result);
            filePathCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        if (overviewView != null && overviewView.getVisibility() == View.VISIBLE) {
            showBrowser();
            return;
        }
        if (browserView != null && browserView.getVisibility() == View.VISIBLE) {
            goBack();
            return;
        }
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        for (Tab t : tabs) {
            if (t.web != null) t.web.destroy();
        }
        tabs.clear();
        h.removeCallbacksAndMessages(null);
    }
}
