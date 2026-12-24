# Iron Log

A calm gym logbook for Paolo's Arcade. No timers and no rep counting: it only records what you trained.

- **Ready-made routines**: Full body machines, Upper body, Lower body + core. They are added to every new user's routines on first start; delete any you don't need.
- **Calendar**: tap a day, then tap one of your routines to log it. Each exercise is filled in with the weights you used last time.
- **Exercises**: 873 exercises with start/finish photos (shown as a looping animation), muscles and step-by-step instructions. You can also make your own (e.g. "Leg extension machine, left") and borrow the pictures of a similar one.
- **Duplicate**: copy a training to one or many other days, or copy an old day into today.
- **Progress**: how each weight went up over the years, then-vs-now for every exercise, training days per year, volume per month, and a shareable recap picture.
- **Me**: name, photo, sex, height, weight, BMI and a body-weight chart.
- **Data**: export a full backup (JSON) or a spreadsheet (CSV), import either one. The CSV template helps you type in old history on a computer.
- **Sync with GitHub** (optional): Me → Your data → Sync with GitHub saves the log as `iron-log.json` in a private repo of yours after every change, with a fine-grained token limited to that repo (Contents: read and write). If the phone loses its data, connect again and it comes back. The app still works offline; changes sync once online.

## Files

| File | What it is |
|---|---|
| `index.html` | markup + styles |
| `app.js` | the whole app |
| `exercises.json` | exercise list (names, muscles, equipment, instructions) |
| `ex/<id>_0.webp`, `ex/<id>_1.webp` | start and finish photo of each exercise (360 px WebP) |
| `sw.js` | offline cache |
| `manifest.webmanifest` | install + fullscreen |
| icons | made by `icons/make_icons.py` |

The app files are cached on install. The exercise pictures (about 16 MB) are cached separately: automatically for the exercises you use, or all at once from **Me → Your data → Save all exercise pictures offline**. That picture cache survives app updates.

## CSV layout

```
date,workout,exercise,exercise_id,set,reps,kg,note
2023-03-14,Saturday activities,Seated leg press machine,Leg_Press,1,12,60,
```

One row per set. `exercise_id` is optional; without it the exercise is matched by name, and unknown names become your own exercises. Dates can be `2023-03-14` or `14.03.2023`. Commas, semicolons or tabs all work as separators.

## Install

- Android: open https://paul1909.github.io/iron-log/ in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

Your log lives on the phone (browser storage), which Android can clear. Turn on Sync with GitHub, or export a backup now and then.

## Updating

Change the files, bump `VERSION` in `sw.js`, push.

## Credits

Exercise photos and instructions: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) by yuhonas, released into the public domain (Unlicense). Photos were resized to 360 px WebP.
