package com.glass.browser;

import android.content.Context;
import android.content.res.Configuration;

public class Theme {
    public static boolean dark(Context c) {
        String t = Store.theme(c);
        if ("light".equals(t)) return false;
        if ("dark".equals(t)) return true;
        int m = c.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return m == Configuration.UI_MODE_NIGHT_YES;
    }

    public static int bg(Context c) { return dark(c) ? 0xFF0A0E18 : 0xFFF1F3F8; }
    public static int bar(Context c) { return dark(c) ? 0xB21A1F2E : 0xE6FFFFFF; }
    public static int card(Context c) { return dark(c) ? 0xFF161D2E : 0xFFFFFFFF; }
    public static int text(Context c) { return dark(c) ? 0xFFFFFFFF : 0xFF161C2C; }
    public static int sub(Context c) { return dark(c) ? 0xFF6E7E9E : 0xFF64748B; }
    public static int section(Context c) { return dark(c) ? 0xFF8FA3C8 : 0xFF64748B; }
    public static int hint(Context c) { return dark(c) ? 0x99FFFFFF : 0xAA3A4A66; }
    public static int chipBg(Context c) { return dark(c) ? 0x22FFFFFF : 0x22000000; }
    public static int chipFg(Context c) { return dark(c) ? 0xFFFFFFFF : 0xFF3A4A66; }
}
