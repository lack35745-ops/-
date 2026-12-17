package com.glass.browser;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.TextView;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;

public class SettingsActivity extends Activity {

    private LinearLayout body;
    private LinearLayout root;
    private LinearLayout topBar;
    private TextView topTitle;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (!Theme.dark(this)) setTheme(android.R.style.Theme_Material_Light_NoActionBar);
        getWindow().requestFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,
                WindowManager.LayoutParams.FLAG_FULLSCREEN);

        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Theme.bg(this));

        // 顶栏
        topBar = new LinearLayout(this);
        topBar.setOrientation(LinearLayout.HORIZONTAL);
        topBar.setGravity(Gravity.CENTER_VERTICAL);
        topBar.setPadding(dp(8), dp(16), dp(16), dp(10));
        topBar.setBackgroundColor(Theme.bar(this));
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(-1, -2);
        topBar.setLayoutParams(tp);

        TextView back = iconBtn("‹", Theme.chipBg(this), Theme.chipFg(this), 20);
        back.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { finish(); }
        });
        topBar.addView(back);

        TextView title = new TextView(this);
        title.setText("设置");
        title.setTextColor(Theme.text(this));
        title.setTextSize(20);
        LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-2, -2);
        tlp.leftMargin = dp(8);
        title.setLayoutParams(tlp);
        topBar.addView(title);
        topTitle = title;
        root.addView(topBar);

        ScrollView sc = new ScrollView(this);
        sc.setLayoutParams(new LinearLayout.LayoutParams(-1, -1));
        body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        body.setPadding(dp(16), dp(16), dp(16), dp(40));
        sc.addView(body);
        root.addView(sc);

        setContentView(root);
        buildAll();
    }

    private void buildAll() {
        body.removeAllViews();
        linkRow("预览作者", "本地预览作者网页", new Runnable() {
            public void run() { startActivity(new Intent(SettingsActivity.this, AuthorActivity.class)); }
        });

        section("外观");
        final String[] themeOpts = {"深色", "浅色", "跟随系统"};
        String tm = Store.theme(this);
        final int themeIdx = tm.equals("dark") ? 0 : tm.equals("light") ? 1 : 2;
        choiceRow("主题模式", themeOpts[themeIdx], new Runnable() {
            public void run() {
                choiceDialog("主题模式", themeOpts, themeIdx,
                        new DialogInterface.OnClickListener() {
                            public void onClick(DialogInterface d, int w) {
                                String val = w == 0 ? "dark" : w == 1 ? "light" : "system";
                                Store.setTheme(SettingsActivity.this, val);
                                applyTheme();
                                rebuild();
                            }
                        });
            }
        });

        section("背景设置");
        final String[] bgOpts = {"纯白", "从相册选择", "渐变 · 极光", "渐变 · 深海", "渐变 · 暮色"};
        String curBg = Store.bgPath(this);
        int bgIdx = 0;
        if (curBg.startsWith("file:")) bgIdx = 1;
        else if (curBg.startsWith("gradient:")) {
            try { bgIdx = 2 + Integer.parseInt(curBg.substring(9)); } catch (Exception e) { }
            if (bgIdx > 4) bgIdx = 0;
        }
        choiceRow("更换背景", bgOpts[bgIdx], new Runnable() {
            public void run() {
                AlertDialog.Builder bd = new AlertDialog.Builder(SettingsActivity.this);
                bd.setTitle("更换背景");
                bd.setItems(bgOpts, new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) {
                        if (w == 0) { Store.setBgPath(SettingsActivity.this, "white"); rebuild(); }
                        else if (w == 1) pickPhoto();
                        else { Store.setBgPath(SettingsActivity.this, "gradient:" + (w - 2)); rebuild(); }
                    }
                });
                bd.show();
            }
        });
        slider("背景亮度", Store.bgBrightness(this), 100, "%", new SliderCb() {
            public void on(int v) { Store.setBgBrightness(SettingsActivity.this, v); }
        });
        slider("背景磨砂度", Store.bgBlur(this), 20, "", new SliderCb() {
            public void on(int v) { Store.setBgBlur(SettingsActivity.this, v); }
        });

        section("搜索框");
        final String[] posOpts = {"顶部", "居中", "底部"};
        choiceRow("主页面搜索框位置", posOpts[Store.searchPos(this)], new Runnable() {
            public void run() {
                choiceDialog("搜索框位置", posOpts, Store.searchPos(SettingsActivity.this),
                        new DialogInterface.OnClickListener() {
                            public void onClick(DialogInterface d, int w) {
                                Store.setSearchPos(SettingsActivity.this, w); rebuild();
                            }
                        });
            }
        });
        final String[] styleOpts = {"圆角", "胶囊", "方形"};
        choiceRow("搜索框样式", styleOpts[Store.searchStyle(this)], new Runnable() {
            public void run() {
                choiceDialog("搜索框样式", styleOpts, Store.searchStyle(SettingsActivity.this),
                        new DialogInterface.OnClickListener() {
                            public void onClick(DialogInterface d, int w) {
                                Store.setSearchStyle(SettingsActivity.this, w); rebuild();
                            }
                        });
            }
        });
        slider("搜索框大小", Store.searchSize(this), 160, "%", new SliderCb() {
            public void on(int v) { Store.setSearchSize(SettingsActivity.this, v); }
        });
        slider("搜索框透明度", Store.searchOpacity(this), 100, "%", new SliderCb() {
            public void on(int v) { Store.setSearchOpacity(SettingsActivity.this, v); }
        });
        final String[] texOpts = {"玻璃质感", "纯色质感", "描边质感"};
        choiceRow("搜索框质感", texOpts[Store.searchTexture(this)], new Runnable() {
            public void run() {
                choiceDialog("搜索框质感", texOpts, Store.searchTexture(SettingsActivity.this),
                        new DialogInterface.OnClickListener() {
                            public void onClick(DialogInterface d, int w) {
                                Store.setSearchTexture(SettingsActivity.this, w); rebuild();
                            }
                        });
            }
        });

        section("浏览");
        final String[] engOpts = {"百度", "必应", "谷歌", "无（仅网址）"};
        String e = Store.engine(this);
        final int engIdx = e.equals("必应") ? 1 : e.equals("谷歌") ? 2 : e.equals("无") ? 3 : 0;
        choiceRow("搜索引擎", engOpts[engIdx], new Runnable() {
            public void run() {
                choiceDialog("搜索引擎", engOpts, engIdx, new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) {
                        Store.setEngine(SettingsActivity.this, engOpts[w]); rebuild();
                    }
                });
            }
        });

        section("我的数据");
        linkRow("收藏夹", "已收藏的网页", new Runnable() {
            public void run() { startActivity(new Intent(SettingsActivity.this, BookmarksActivity.class)); }
        });
        linkRow("历史记录", "访问过的网页", new Runnable() {
            public void run() { startActivity(new Intent(SettingsActivity.this, HistoryActivity.class)); }
        });
        linkRow("下载管理", "下载进度与文件", new Runnable() {
            public void run() { startActivity(new Intent(SettingsActivity.this, DownloadsActivity.class)); }
        });
    }

    private void rebuild() { buildAll(); }

    private void applyTheme() {
        if (root != null) root.setBackgroundColor(Theme.bg(this));
        if (topBar != null) topBar.setBackgroundColor(Theme.bar(this));
        if (topTitle != null) topTitle.setTextColor(Theme.text(this));
    }

    @Override
    public void onConfigurationChanged(android.content.res.Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyTheme();
        rebuild();
    }

    private void section(String t) {
        TextView v = new TextView(this);
        v.setText(t);
        v.setTextColor(Theme.section(this));
        v.setTextSize(13);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(18);
        lp.bottomMargin = dp(6);
        v.setLayoutParams(lp);
        body.addView(v);
    }

    private View card() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setPadding(dp(14), dp(4), dp(14), dp(4));
        c.setBackground(Ui.round(Theme.card(this), 16, density()));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(6);
        c.setLayoutParams(lp);
        body.addView(c);
        return c;
    }

    private void choiceRow(String label, String value, Runnable onClick) {
        LinearLayout c = (LinearLayout) card();
        c.setOrientation(LinearLayout.HORIZONTAL);
        c.setGravity(Gravity.CENTER_VERTICAL);
        c.setPadding(dp(16), dp(6), dp(16), dp(6));
        TextView l = new TextView(this);
        l.setText(label);
        l.setTextColor(Theme.text(this));
        l.setTextSize(15);
        LinearLayout.LayoutParams llp = new LinearLayout.LayoutParams(0, -2, 1f);
        l.setLayoutParams(llp);
        c.addView(l);
        TextView r = new TextView(this);
        r.setText(value);
        r.setTextColor(Theme.sub(this));
        r.setTextSize(14);
        c.addView(r);
        c.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { onClick.run(); }
        });
    }

    private void linkRow(String label, String desc, Runnable onClick) {
        LinearLayout c = (LinearLayout) card();
        c.setOrientation(LinearLayout.HORIZONTAL);
        c.setGravity(Gravity.CENTER_VERTICAL);
        c.setPadding(dp(16), dp(14), dp(16), dp(14));
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(0, -2, 1f);
        col.setLayoutParams(clp);
        TextView l = new TextView(this);
        l.setText(label);
        l.setTextColor(Theme.text(this));
        l.setTextSize(15);
        col.addView(l);
        TextView d = new TextView(this);
        d.setText(desc);
        d.setTextColor(Theme.sub(this));
        d.setTextSize(12);
        col.addView(d);
        c.addView(col);
        TextView arrow = new TextView(this);
        arrow.setText("›");
        arrow.setTextColor(Theme.sub(this));
        arrow.setTextSize(22);
        c.addView(arrow);
        c.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { onClick.run(); }
        });
    }

    interface SliderCb { void on(int v); }

    private void slider(String label, int value, int max, String unit, final SliderCb cb) {
        LinearLayout c = (LinearLayout) card();
        c.setPadding(dp(16), dp(10), dp(16), dp(10));
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        TextView l = new TextView(this);
        l.setText(label);
        l.setTextColor(Theme.text(this));
        l.setTextSize(15);
        LinearLayout.LayoutParams llp = new LinearLayout.LayoutParams(0, -2, 1f);
        l.setLayoutParams(llp);
        head.addView(l);
        final TextView val = new TextView(this);
        val.setText(value + unit);
        val.setTextColor(0xFF6C8CFF);
        val.setTextSize(14);
        head.addView(val);
        c.addView(head);
        final SeekBar sb = new SeekBar(this);
        sb.setMax(max);
        sb.setProgress(value);
        LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(-1, -2);
        slp.topMargin = dp(4);
        sb.setLayoutParams(slp);
        sb.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            public void onProgressChanged(SeekBar s, int p, boolean fromUser) {
                val.setText(p + unit);
                if (fromUser) cb.on(p);
            }
            public void onStartTrackingTouch(SeekBar s) { }
            public void onStopTrackingTouch(SeekBar s) { }
        });
        c.addView(sb);
    }

    private void choiceDialog(String title, String[] opts, int cur, DialogInterface.OnClickListener cb) {
        AlertDialog.Builder bd = new AlertDialog.Builder(this);
        bd.setTitle(title);
        bd.setSingleChoiceItems(opts, cur, cb);
        bd.setNegativeButton("取消", null);
        bd.show();
    }

    private void pickPhoto() {
        Intent i = new Intent(Intent.ACTION_GET_CONTENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("image/*");
        try { startActivityForResult(Intent.createChooser(i, "选择背景图片"), 200); }
        catch (Exception e) { }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == 200 && res == RESULT_OK && data != null && data.getData() != null) {
            try {
                Uri u = data.getData();
                InputStream in = getContentResolver().openInputStream(u);
                File out = new File(getFilesDir(), "bg_custom.jpg");
                FileOutputStream fos = new FileOutputStream(out);
                byte[] buf = new byte[8192];
                int n;
                while ((n = in.read(buf)) > 0) fos.write(buf, 0, n);
                fos.close();
                in.close();
                Store.setBgPath(this, "file:" + out.getAbsolutePath());
                rebuild();
            } catch (Exception e) { }
        }
    }

    private int dp(float v) { return Ui.dp(this, v); }
    private float density() { return getResources().getDisplayMetrics().density; }
    private TextView iconBtn(String glyph, int bg, int fg, float sizeDp) {
        TextView t = new TextView(this);
        t.setText(glyph);
        t.setTextColor(fg);
        t.setTextSize(sizeDp);
        t.setGravity(Gravity.CENTER);
        t.setPadding(dp(10), dp(6), dp(10), dp(6));
        t.setBackground(Ui.round(bg, 12, density()));
        return t;
    }
}
