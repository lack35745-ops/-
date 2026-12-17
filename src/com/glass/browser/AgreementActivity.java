package com.glass.browser;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.CheckBox;
import android.widget.CompoundButton;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

public class AgreementActivity extends Activity {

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
        root.setPadding(dp(22), dp(26), dp(22), dp(22));

        TextView title = new TextView(this);
        title.setText("用户须知与隐私政策");
        title.setTextColor(Theme.text(this));
        title.setTextSize(22);
        root.addView(title);

        ScrollView sc = new ScrollView(this);
        LinearLayout.LayoutParams scp = new LinearLayout.LayoutParams(-1, 0, 1f);
        scp.topMargin = dp(14);
        sc.setLayoutParams(scp);
        TextView content = new TextView(this);
        content.setText(AGREEMENT);
        content.setTextColor(Theme.sub(this));
        content.setTextSize(14);
        content.setLineSpacing(dp(6), 1f);
        content.setPadding(0, 0, 0, dp(16));
        sc.addView(content);
        root.addView(sc);

        final CheckBox cb = new CheckBox(this);
        cb.setText("我已阅读并同意《用户须知》与《隐私政策》");
        cb.setTextColor(Theme.text(this));
        cb.setTextSize(14);
        LinearLayout.LayoutParams cbp = new LinearLayout.LayoutParams(-1, -2);
        cbp.topMargin = dp(10);
        cb.setLayoutParams(cbp);
        root.addView(cb);

        final TextView enter = new TextView(this);
        enter.setText("进入浏览器");
        enter.setTextColor(0xFFFFFFFF);
        enter.setTextSize(16);
        enter.setGravity(Gravity.CENTER);
        enter.setPadding(0, dp(14), 0, dp(14));
        enter.setBackground(Ui.round(0xFF5A5A66, 14, density()));
        LinearLayout.LayoutParams elp = new LinearLayout.LayoutParams(-1, -2);
        elp.topMargin = dp(16);
        enter.setLayoutParams(elp);
        root.addView(enter);

        setContentView(root);

        cb.setOnCheckedChangeListener(new CompoundButton.OnCheckedChangeListener() {
            public void onCheckedChanged(CompoundButton v, boolean checked) {
                enter.setBackground(Ui.round(checked ? 0xFF5B8CFF : 0xFF5A5A66, 14, density()));
            }
        });

        enter.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) {
                if (!cb.isChecked()) return;
                Store.setAgreed(AgreementActivity.this, true);
                startActivity(new Intent(AgreementActivity.this, MainActivity.class));
                finish();
            }
        });
    }

    private int dp(float v) { return Ui.dp(this, v); }
    private float density() { return getResources().getDisplayMetrics().density; }

    static final String AGREEMENT =
            "欢迎使用曜璃浏览器。使用前请仔细阅读以下内容。\n\n" +
            "一、用户须知\n" +
            "1. 本应用是基于系统 WebView 的浏览器，用于访问网页、管理收藏/历史/下载。\n" +
            "2. 网页内容由第三方网站提供，与本应用无关；请勿访问违法违规内容。\n" +
            "3. 下载、安装第三方文件（含 APK）由您自行判断风险，本应用不承担由此产生的任何后果。\n\n" +
            "二、隐私说明\n" +
            "1. 本应用不收集、不上传任何个人信息，无账号体系、无广告追踪。\n" +
            "2. 收藏夹、历史记录、下载记录仅保存在本机，不会上传或共享。\n" +
            "3. 您的浏览记录不会离开本设备。\n\n" +
            "三、权限说明\n" +
            "1. 网络权限：加载网页所必需。\n" +
            "2. 存储权限：下载文件写入系统「下载」目录所必需。\n" +
            "3. 相册访问：仅在您主动选择背景图片时读取，不扫描、不上传。\n\n" +
            "勾选「我已阅读并同意」即表示您理解并接受以上内容。";
}
