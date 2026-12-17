package com.glass.browser;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.view.Gravity;
import android.view.Window;
import android.view.WindowManager;
import android.view.animation.OvershootInterpolator;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

public class SplashActivity extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (!Theme.dark(this)) setTheme(android.R.style.Theme_Material_Light_NoActionBar);
        getWindow().requestFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,
                WindowManager.LayoutParams.FLAG_FULLSCREEN);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Theme.dark(this) ? 0xFF0A0E24 : 0xFFF4F6FB);

        LinearLayout center = new LinearLayout(this);
        center.setOrientation(LinearLayout.VERTICAL);
        center.setGravity(Gravity.CENTER);
        center.setLayoutParams(new FrameLayout.LayoutParams(-1, -1));

        ImageView logo = new ImageView(this);
        logo.setImageResource(R.mipmap.ic_launcher);
        int s = Ui.dp(this, 112);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(s, s);
        lp.gravity = Gravity.CENTER_HORIZONTAL;
        logo.setLayoutParams(lp);
        center.addView(logo);

        TextView name = new TextView(this);
        name.setText("曜璃浏览器");
        name.setTextColor(Theme.text(this));
        name.setTextSize(26);
        name.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams nlp = new LinearLayout.LayoutParams(-2, -2);
        nlp.topMargin = Ui.dp(this, 24);
        name.setLayoutParams(nlp);
        center.addView(name);

        TextView tag = new TextView(this);
        tag.setText("LUMINA · 轻盈通透");
        tag.setTextColor(Theme.sub(this));
        tag.setTextSize(13);
        tag.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-2, -2);
        tlp.topMargin = Ui.dp(this, 8);
        tag.setLayoutParams(tlp);
        center.addView(tag);

        root.addView(center);
        setContentView(root);

        // 动画
        logo.setAlpha(0f);
        logo.setScaleX(0.5f);
        logo.setScaleY(0.5f);
        logo.animate().alpha(1f).scaleX(1f).scaleY(1f).setDuration(620)
                .setInterpolator(new OvershootInterpolator(1.7f)).start();
        name.setAlpha(0f);
        name.setTranslationY(Ui.dp(this, 22));
        name.animate().alpha(1f).translationY(0).setDuration(520).setStartDelay(200).start();
        tag.setAlpha(0f);
        tag.setTranslationY(Ui.dp(this, 22));
        tag.animate().alpha(1f).translationY(0).setDuration(520).setStartDelay(360).start();

        new Handler().postDelayed(new Runnable() {
            public void run() {
                if (Store.agreed(SplashActivity.this)) {
                    startActivity(new Intent(SplashActivity.this, MainActivity.class));
                } else {
                    startActivity(new Intent(SplashActivity.this, AgreementActivity.class));
                }
                overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
                finish();
            }
        }, 1000);
    }
}
