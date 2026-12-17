package com.glass.browser;

import android.app.Activity;
import android.app.DownloadManager;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import java.util.ArrayList;

public class DownloadsActivity extends Activity {
    private LinearLayout body;
    private Handler h = new Handler();
    private Runnable tick;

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
        root.addView(topBar("下载管理"));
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
        ArrayList<String[]> list = Store.downloads(this);
        if (list.size() == 0) {
            TextView e = new TextView(this);
            e.setText("暂无下载\n网页中点击下载文件会自动出现在这里");
            e.setTextColor(Theme.sub(this));
            e.setTextSize(14);
            e.setGravity(Gravity.CENTER);
            e.setPadding(0, dp(80), 0, 0);
            body.addView(e);
            return;
        }
        for (final String[] it : list) {
            try {
                final long id = Long.parseLong(it[0]);
                body.addView(row(id, it[1]));
            } catch (Exception e) { }
        }
    }

    private View row(final long id, final String name) {
        DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
        int status = DownloadManager.STATUS_FAILED;
        long soFar = 0, total = 0;
        try {
            DownloadManager.Query q = new DownloadManager.Query().setFilterById(id);
            Cursor c = dm.query(q);
            if (c != null && c.moveToFirst()) {
                status = c.getInt(c.getColumnIndex(DownloadManager.COLUMN_STATUS));
                soFar = c.getLong(c.getColumnIndex(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR));
                total = c.getLong(c.getColumnIndex(DownloadManager.COLUMN_TOTAL_SIZE_BYTES));
            }
            if (c != null) c.close();
        } catch (Exception e) { }

        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setPadding(dp(16), dp(12), dp(16), dp(12));
        c.setBackground(Ui.round(Theme.card(this), 14, density()));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.bottomMargin = dp(8);
        c.setLayoutParams(lp);

        TextView n = new TextView(this);
        n.setText(name);
        n.setTextColor(Theme.text(this));
        n.setTextSize(14);
        n.setSingleLine(true);
        n.setEllipsize(android.text.TextUtils.TruncateAt.MIDDLE);
        c.addView(n);

        ProgressBar bar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        bar.setMax(100);
        LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(-1, dp(6));
        bp.topMargin = dp(8);
        bar.setLayoutParams(bp);
        bar.setProgressDrawable(new GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                new int[]{0xFF5B8CFF, 0xFF35D0BA}));
        c.addView(bar);

        TextView st = new TextView(this);
        st.setTextColor(Theme.sub(this));
        st.setTextSize(12);
        LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(-2, -2);
        slp.topMargin = dp(6);
        st.setLayoutParams(slp);
        c.addView(st);

        String statusText;
        int pct = 0;
        if (total > 0) pct = (int) (soFar * 100 / total);
        bar.setProgress(pct);
        if (status == DownloadManager.STATUS_SUCCESSFUL) {
            statusText = "已完成 · " + humanBytes(soFar);
            bar.setProgress(100);
        } else if (status == DownloadManager.STATUS_RUNNING) {
            statusText = "下载中 " + pct + "% · " + humanBytes(soFar) + "/" + humanBytes(total);
        } else if (status == DownloadManager.STATUS_PENDING) {
            statusText = "等待中…";
        } else if (status == DownloadManager.STATUS_PAUSED) {
            statusText = "已暂停";
        } else {
            statusText = "失败";
        }
        st.setText(statusText);

        if (status == DownloadManager.STATUS_SUCCESSFUL) {
            final Uri fileUri;
            try { fileUri = dm.getUriForDownloadedFile(id); } catch (Exception e2) { return c; }
            final String mime = guessMime(name);
            LinearLayout btns = new LinearLayout(this);
            btns.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout.LayoutParams blp = new LinearLayout.LayoutParams(-2, -2);
            blp.topMargin = dp(8);
            btns.setLayoutParams(blp);

            TextView open = btn("打开", 0x336C8CFF, 0xFFAFC4FF, 13);
            open.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) { view(fileUri, mime); }
            });
            btns.addView(open);

            TextView share = btn("分享", 0x3335D0BA, 0xFF9FE8DC, 13);
            share.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) {
                    try {
                        Intent s = new Intent(Intent.ACTION_SEND);
                        s.setType(mime);
                        s.putExtra(Intent.EXTRA_STREAM, fileUri);
                        s.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(Intent.createChooser(s, "分享文件"));
                    } catch (Exception e) {
                        Toast.makeText(DownloadsActivity.this, "无法分享", Toast.LENGTH_SHORT).show();
                    }
                }
            });
            btns.addView(share);

            if (name.toLowerCase().endsWith(".apk")) {
                TextView install = btn("安装", 0x33FF9F43, 0xFFFFC98A, 13);
                install.setOnClickListener(new View.OnClickListener() {
                    public void onClick(View v) {
                        try {
                            Intent s = new Intent(Intent.ACTION_VIEW);
                            s.setDataAndType(fileUri, "application/vnd.android.package-archive");
                            s.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                            startActivity(s);
                        } catch (Exception e) {
                            Toast.makeText(DownloadsActivity.this, "无法安装", Toast.LENGTH_SHORT).show();
                        }
                    }
                });
                btns.addView(install);
            }

            TextView del = btn("删除", 0x22FF5B5B, 0xFFFF6B6B, 13);
            del.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) {
                    try {
                        DownloadManager dm2 = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
                        dm2.remove(id);
                    } catch (Exception e) { }
                    Store.removeBookmark(DownloadsActivity.this, name);
                    build();
                }
            });
            btns.addView(del);
            c.addView(btns);
        }
        return c;
    }

    private void view(Uri uri, String mime) {
        try {
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setDataAndType(uri, mime);
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Exception e) {
            Toast.makeText(this, "无法打开该文件", Toast.LENGTH_SHORT).show();
        }
    }

    private String guessMime(String name) {
        String l = name.toLowerCase();
        if (l.endsWith(".apk")) return "application/vnd.android.package-archive";
        if (l.endsWith(".jpg") || l.endsWith(".jpeg")) return "image/jpeg";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".webp")) return "image/webp";
        if (l.endsWith(".gif")) return "image/gif";
        if (l.endsWith(".mp4")) return "video/mp4";
        if (l.endsWith(".mp3")) return "audio/mpeg";
        if (l.endsWith(".pdf")) return "application/pdf";
        if (l.endsWith(".zip")) return "application/zip";
        return "*/*";
    }

    private String humanBytes(long b) {
        if (b < 1024) return b + "B";
        if (b < 1048576) return String.format("%.1fKB", b / 1024f);
        if (b < 1073741824) return String.format("%.1fMB", b / 1048576f);
        return String.format("%.2fGB", b / 1073741824f);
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

    @Override
    protected void onResume() {
        super.onResume();
        if (tick == null) {
            tick = new Runnable() {
                public void run() {
                    build();
                    h.postDelayed(this, 1000);
                }
            };
        }
        h.postDelayed(tick, 1000);
    }

    @Override
    protected void onPause() {
        super.onPause();
        h.removeCallbacks(tick);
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
