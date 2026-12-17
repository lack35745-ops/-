package com.glass.browser;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.util.ArrayList;

public class BookmarksActivity extends Activity {
    private LinearLayout body;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (!Theme.dark(this)) setTheme(android.R.style.Theme_Material_Light_NoActionBar);
        getWindow().requestFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,
                WindowManager.LayoutParams.FLAG_FULLSCREEN);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Theme.bg(this));
        root.addView(topBar("收藏夹"));
        ScrollView sc = new ScrollView(this);
        body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        body.setPadding(dp(16), dp(16), dp(16), dp(40));
        sc.addView(body);
        root.addView(sc);
        setContentView(root);
        build();
    }

    private void build() {
        body.removeAllViews();
        ArrayList<String[]> list = Store.bookmarks(this);
        if (list.size() == 0) {
            TextView e = new TextView(this);
            e.setText("暂无收藏\n浏览网页时点右下角「★」即可收藏");
            e.setTextColor(Theme.sub(this));
            e.setTextSize(14);
            e.setGravity(Gravity.CENTER);
            e.setPadding(0, dp(80), 0, 0);
            body.addView(e);
            return;
        }
        for (final String[] it : list) {
            body.addView(row(it[0], it[1], true));
        }
    }

    private View row(final String title, final String url, boolean delete) {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.HORIZONTAL);
        c.setGravity(Gravity.CENTER_VERTICAL);
        c.setPadding(dp(16), dp(14), dp(12), dp(14));
        c.setBackground(Ui.round(Theme.card(this), 14, density()));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.bottomMargin = dp(8);
        c.setLayoutParams(lp);

        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(0, -2, 1f);
        col.setLayoutParams(clp);
        TextView t = new TextView(this);
        t.setText(title.length() > 0 ? title : url);
        t.setTextColor(Theme.text(this));
        t.setTextSize(15);
        t.setSingleLine(true);
        col.addView(t);
        TextView u = new TextView(this);
        u.setText(url);
        u.setTextColor(Theme.sub(this));
        u.setTextSize(12);
        u.setSingleLine(true);
        col.addView(u);
        c.addView(col);

        if (delete) {
            TextView x = btn("✕", 0x22FF5B5B, 0xFFFF6B6B, 13);
            x.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) {
                    Store.removeBookmark(BookmarksActivity.this, url);
                    build();
                }
            });
            c.addView(x);
        }
        c.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { open(url); }
        });
        return c;
    }

    private void open(String url) {
        Intent i = new Intent(this, MainActivity.class);
        i.putExtra("url", url);
        startActivity(i);
    }

    private LinearLayout topBar(String title) {
        LinearLayout top = new LinearLayout(this);
        top.setOrientation(LinearLayout.HORIZONTAL);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(dp(8), dp(16), dp(16), dp(10));
        top.setBackgroundColor(Theme.bar(this));
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(-1, -2);
        top.setLayoutParams(tp);
        TextView back = btn("‹", Theme.chipBg(this), Theme.chipFg(this), 20);
        back.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { finish(); }
        });
        top.addView(back);
        TextView t = new TextView(this);
        t.setText(title);
        t.setTextColor(Theme.text(this));
        t.setTextSize(20);
        LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-2, -2);
        tlp.leftMargin = dp(8);
        t.setLayoutParams(tlp);
        top.addView(t);
        return top;
    }

    private int dp(float v) { return Ui.dp(this, v); }
    private float density() { return getResources().getDisplayMetrics().density; }
    private TextView btn(String g, int bg, int fg, float sz) {
        TextView t = new TextView(this);
        t.setText(g);
        t.setTextColor(fg);
        t.setTextSize(sz);
        t.setGravity(Gravity.CENTER);
        t.setPadding(dp(10), dp(6), dp(10), dp(6));
        t.setBackground(Ui.round(bg, 10, density()));
        return t;
    }
}
