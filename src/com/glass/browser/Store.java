package com.glass.browser;

import android.content.Context;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.ArrayList;

public class Store {
    static final String P = "browser";

    static SharedPreferences sp(Context c) { return c.getSharedPreferences(P, Context.MODE_PRIVATE); }

    // ---- 背景 ----
    public static String bgPath(Context c) { return sp(c).getString("bg_path", "white"); }
    public static void setBgPath(Context c, String v) { sp(c).edit().putString("bg_path", v).apply(); }
    public static int bgBrightness(Context c) { return sp(c).getInt("bg_bright", 100); }
    public static void setBgBrightness(Context c, int v) { sp(c).edit().putInt("bg_bright", v).apply(); }
    public static int bgBlur(Context c) { return sp(c).getInt("bg_blur", 0); }
    public static void setBgBlur(Context c, int v) { sp(c).edit().putInt("bg_blur", v).apply(); }

    // ---- 搜索框 ----
    public static int searchPos(Context c) { return sp(c).getInt("search_pos", 1); }
    public static void setSearchPos(Context c, int v) { sp(c).edit().putInt("search_pos", v).apply(); }
    public static int searchStyle(Context c) { return sp(c).getInt("search_style", 1); }
    public static void setSearchStyle(Context c, int v) { sp(c).edit().putInt("search_style", v).apply(); }
    public static int searchSize(Context c) { return sp(c).getInt("search_size", 100); }
    public static void setSearchSize(Context c, int v) { sp(c).edit().putInt("search_size", v).apply(); }
    public static int searchOpacity(Context c) { return sp(c).getInt("search_opacity", 70); }
    public static void setSearchOpacity(Context c, int v) { sp(c).edit().putInt("search_opacity", v).apply(); }
    public static int searchTexture(Context c) { return sp(c).getInt("search_texture", 0); }
    public static void setSearchTexture(Context c, int v) { sp(c).edit().putInt("search_texture", v).apply(); }

    // ---- 外观 ----
    public static String theme(Context c) { return sp(c).getString("theme", "system"); }
    public static void setTheme(Context c, String v) { sp(c).edit().putString("theme", v).apply(); }

    // ---- 首次使用须知 ----
    public static boolean agreed(Context c) { return sp(c).getBoolean("agreed", false); }
    public static void setAgreed(Context c, boolean v) { sp(c).edit().putBoolean("agreed", v).apply(); }

    // ---- 搜索引擎 ----
    public static String engine(Context c) { return sp(c).getString("engine", "百度"); }
    public static void setEngine(Context c, String v) { sp(c).edit().putString("engine", v).apply(); }

    // ---- 收藏 ----
    public static ArrayList<String[]> bookmarks(Context c) { return list(c, "bookmarks"); }
    public static void addBookmark(Context c, String title, String url) { add(c, "bookmarks", title, url); }
    public static void removeBookmark(Context c, String url) { remove(c, "bookmarks", url); }
    public static boolean hasBookmark(Context c, String url) { return has(c, "bookmarks", url); }

    // ---- 历史 ----
    public static ArrayList<String[]> history(Context c) { return list(c, "history"); }
    public static void addHistory(Context c, String title, String url) { add(c, "history", title, url); }
    public static void clearHistory(Context c) { sp(c).edit().remove("history").apply(); }

    // ---- 下载记录 ----
    public static ArrayList<String[]> downloads(Context c) { return list(c, "downloads"); }
    public static void addDownload(Context c, long id, String name) { add(c, "downloads", String.valueOf(id), name); }

    // ---- 内部 ----
    static ArrayList<String[]> list(Context c, String key) {
        ArrayList<String[]> r = new ArrayList<String[]>();
        String s = sp(c).getString(key, "[]");
        try {
            JSONArray a = new JSONArray(s);
            for (int i = 0; i < a.length(); i++) {
                JSONObject o = a.getJSONObject(i);
                r.add(new String[]{o.optString("t"), o.optString("u"), o.optString("time", "")});
            }
        } catch (Exception e) { }
        return r;
    }

    static void add(Context c, String key, String title, String url) {
        String s = sp(c).getString(key, "[]");
        try {
            JSONArray a = new JSONArray(s);
            JSONArray b = new JSONArray();
            JSONObject cur = new JSONObject();
            cur.put("t", title); cur.put("u", url);
            cur.put("time", String.valueOf(System.currentTimeMillis()));
            b.put(cur);
            for (int i = 0; i < a.length(); i++) {
                JSONObject o = a.getJSONObject(i);
                if (!url.equals(o.optString("u"))) b.put(o);
            }
            sp(c).edit().putString(key, b.toString()).apply();
        } catch (Exception e) { }
    }

    static void remove(Context c, String key, String url) {
        String s = sp(c).getString(key, "[]");
        try {
            JSONArray a = new JSONArray(s);
            JSONArray b = new JSONArray();
            for (int i = 0; i < a.length(); i++) {
                JSONObject o = a.getJSONObject(i);
                String u = o.optString("u");
                String t = o.optString("t");
                if (!url.equals(u) && !url.equals(t)) b.put(o);
            }
            sp(c).edit().putString(key, b.toString()).apply();
        } catch (Exception e) { }
    }

    static boolean has(Context c, String key, String url) {
        String s = sp(c).getString(key, "[]");
        try {
            JSONArray a = new JSONArray(s);
            for (int i = 0; i < a.length(); i++) {
                if (url.equals(a.getJSONObject(i).optString("u"))) return true;
            }
        } catch (Exception e) { }
        return false;
    }
}
