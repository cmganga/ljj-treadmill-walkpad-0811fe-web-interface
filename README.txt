ALFA SPORTS offline PWA — v5 (activity zones ordered highest to lowest)

UPDATE THE EXISTING INSTALLED APP
1. Stop the treadmill completely and disconnect the sensor before updating. If you have an unsaved heart rate plot in the previous version, note that it lives only in memory and cannot be recovered after closing the page.
2. Back up the existing GitHub repository files. Extract this ZIP. In the SAME GitHub Pages publishing directory, replace index.html and sw.js IN THE SAME COMMIT. The manifest and icons are unchanged; you may upload them too. Do not change the HTTPS origin, repository path, manifest ID or start URL. Do not clear Chrome site data or reinstall; that can erase stored data.
3. Wait for GitHub Pages deployment. With Wi-Fi or mobile data enabled, open the installed ALFA SPORTS app, wait a little, close it completely, and reopen it. An existing worker may serve the previous version until the new worker finishes its update. Repeat once if needed. Look for "Offline support active · v5" at the bottom and the Save button on HR zones.
4. Switch off Wi-Fi and mobile data, leave Bluetooth enabled, reopen the installed app and confirm that the new version still opens. Verify your existing saved programs and final workout data.
5. Test Bluetooth, ECG, stage highlighting, screen wake lock and physical STOP at a safe low speed. Never update/reload during a workout.

HR ZONES
- The current zone and intensity name are centered. Treadmill elapsed time appears under the unchanged view toggle only if a treadmill connection has supplied an elapsed-time reading. No heart-rate percentage is shown.
- The timeline continues to collect real HR readings while reviewing or viewing other modes. Move the slider all the way to the right to follow new readings again. Missing readings remain gaps.
- Tap Save to archive the entire trace (including readings outside the visible window), not just the part currently on screen. A new live plot starts from zero after a successful save. Readings arriving during the local database write are retained for the new plot. If storage fails, the live plot is retained. The save does not reset the treadmill time, sensor/workout statistics, or interrupt Bluetooth/ECG.
- Open Final data > Saved heart rate plots to select a saved plot by date and duration. Use its slider to review the trace, CSV to export all measured readings and gap markers, or Delete to delete that one plot.
- Below the saved plot slider, the activity zone breakdown lists Maximum at the top and Resting at the bottom (with out-of-range rows outside these zones if applicable), and displays estimated time spent in each zone across the entire saved plot, not just the visible portion. This also works with previously saved plots. Percentages use the preceding valid HR reading for each interval up to the next valid reading, exclude missing-data gaps and time with no readings, and are rounded to whole percentages totaling 100%. Below-Z0 and above-Z5 time are listed separately when present. A plot without a measurable interval displays dashes. Moving the slider does not change the summary.
- Saved plots are stored locally in a separate IndexedDB database (alfaSportsHrPlots_v1), not in existing workout history or program localStorage. They survive page reloads and work offline, subject to available device storage. Export CSV for backup; clearing site data or browser storage eviction can remove them. Only explicitly saved plots persist.
- Unsaved graph data is held in memory; save before closing the app. Selecting a different HR sensor resets the current unsaved graph, as in the previous version.

FUTURE UPDATES
Change VERSION in sw.js and the matching alfa-pwa-version meta tag in index.html together. The worker validates the HTML release before activating, and preserves the previous cache if an incomplete deployment is detected.
