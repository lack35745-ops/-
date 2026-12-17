package com.glass.browser;

import android.content.Context;
import android.graphics.drawable.GradientDrawable;
import android.view.View;
import android.view.animation.OvershootInterpolator;

public class Ui {
    public static float d(Context c) { return c.getResources().getDisplayMetrics().density; }
    public static int dp(Context c, float v) { return (int) (d(c) * v + 0.5f); }

    public static int alpha(int color, int a) { return (color & 0x00FFFFFF) | ((a & 0xFF) << 24); }

    public static GradientDrawable round(int fill, float rDp, float density) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadius(rDp * density);
        return g;
    }

    public static GradientDrawable roundStroke(int fill, float rDp, float density, int sw, int sc) {
        GradientDrawable g = round(fill, rDp, density);
        g.setStroke(sw, sc);
        return g;
    }

    public static void scaleIn(View v, int dur) {
        v.setAlpha(0f);
        v.setScaleX(0.88f);
        v.setScaleY(0.88f);
        v.animate().alpha(1f).scaleX(1f).scaleY(1f)
                .setDuration(dur).setInterpolator(new OvershootInterpolator(1.7f)).start();
    }

    public static void scaleOut(final View v, int dur, final Runnable end) {
        v.animate().alpha(0f).scaleX(0.88f).scaleY(0.88f)
                .setDuration(dur).withEndAction(end).start();
    }

    public static void slideUp(View v, int dur) {
        v.setTranslationY(Ui.dp(v.getContext(), 320));
        v.setAlpha(0f);
        v.animate().translationY(0).alpha(1f).setDuration(dur)
                .setInterpolator(new OvershootInterpolator(1.15f)).start();
    }

    public static void fadeIn(View v, int dur) {
        v.setAlpha(0f);
        v.animate().alpha(1f).setDuration(dur).start();
    }
}
