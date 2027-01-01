const firebaseConfig = {
    apiKey: "AIzaSyBjbk0I-oOLJU7H-Iga-7e3ChIShctObug",
    authDomain: "steamtracker-394df.firebaseapp.com",
    projectId: "steamtracker-394df",
    storageBucket: "steamtracker-394df.firebasestorage.app",
    messagingSenderId: "529218265920",
    appId: "1:529218265920:web:217c3e79f5c56aacc910a5",
};

let auth = null, db = null, firebaseReady = false;
try {
    if (firebaseConfig.apiKey !== "TWOJ_API_KEY") {
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();
        firebaseReady = true;
    }
} catch (e) { console.warn("Firebase init failed:", e); }

const translations = {
    en: {
        navAccount: "Your account",
        
        heroTagline: "A ledger for the games you buy.",
        heroLead: "Log what you paid, where you bought it and when. Backlog Wallet adds it up, converts it to your currency and shows how much of your library is still unplayed.",
        ctaRegister: "Create a free account",
        ctaHaveAccount: "Log in",
        
        landingFootNote: "You need an account to use Backlog Wallet. It is free and setup takes about a minute.",
        
heroFact4: "Steam, PlayStation, Xbox, Nintendo, GOG, Epic, key stores, physical copies",         whyHead: "Why this exists", whyBody: "I buy more games than I play, and I never knew what I had actually spent. Spreadsheets got tedious, so I built this for myself and then opened it up. It is a small one-person project, and the feedback form goes straight to my inbox.", whyLink: "Send feedback", footerNote: "Built by one person, updated when I get to it.", feedbackMail: "Prefer e-mail?", 
        accSignedInAs: "Signed in as",
        accProfileHead: "Profile",
        fldNickname: "Nickname",
        nicknamePh: "e.g. GamerPL",
        fldPrefCurrency: "Preferred display currency", fldDefSource: "Default store for new games", fldDefCurrency: "Default currency for new games",
        fldTheme: "Theme",
        optThemeDark: "Dark",
        optThemeLight: "Light",
        saveProfileBtn: "Save changes",
        profileSaved: "Your changes have been saved.",
        accDataHead: "Your data & privacy (GDPR)",
regConsentPre: "I am at least 16 years old and I accept the", regConsentAnd: "and the", authErrConsent: "Please confirm that you are at least 16 and accept the Terms and the Privacy Policy.", accRankHead: "Public ranking", accRankNote: "Optional. If you join, your nickname, the total value of your library (in EUR) and the number of games are shown to other signed-in players on the Ranking page. Leave it off and nothing about you is listed.", accRankEnable: "Show me in the ranking", rankOnMsg: "You are now listed in the ranking.", rankOffMsg: "You are no longer listed in the ranking.", clearLocalConfirm: "This removes everything this site has saved in this browser (settings, dismissed hints, the offline copy of your library) and signs you out. The library in your account is not touched. Continue?", accStoredHead: "What we store about you", accStoredNote: "That is all of it. There is no tracking and no advertising profile; visits are only counted anonymously. Your password is kept by Firebase Authentication as a hash and is not visible to us.", stEmail: "E-mail", stNick: "Nickname", stRegistered: "Registered", stGames: "Games in your library", stGoals: "Savings goals", stRanking: "Public ranking", stShare: "Public link to your library", stTerms: "Terms accepted", stOn: "On", stOff: "Off", stEarlier: "Before 12 Nov 2026", regPassHint: "Use at least 8 characters. A short phrase is easier to remember than a random word.", accShareHead: "Share your library", accShareNote: "Turn this on to get a public, read-only link. Anyone with the link sees your nickname and your games with their store, purchase date and status. Prices, the value of your library and your e-mail are not shown.", accShareEnable: "Share publicly", copyLinkBtn: "Copy link", shareEnabledMsg: "Your library is now shared publicly.", shareDisabledMsg: "Sharing disabled.", linkCopiedMsg: "Link copied to clipboard.",         accDataNote: "You are in control of your data. Export a full copy at any time, or permanently delete your account and everything stored with it.",
        exportDataBtn: "Export my data (JSON)",
        deleteAccountBtn: "Delete account and all data",
        deleteAccountConfirm: "This will permanently delete your account and your entire library. This cannot be undone. Continue?",
        accountDeleted: "Your account and data have been deleted.",
        deleteNeedsRecentLogin: "For security, please log out and log back in, then try deleting your account again.",
        regNickname: "Nickname", authErrNicknameRequired: "Nickname is required.", authErrNicknameTaken: "This nickname is already taken.",
        priceSortNone: "Sort…",
        priceSortDesc: "Most expensive first",
        priceSortAsc: "Cheapest first", sortDateNewest: "Newest first", sortDateOldest: "Oldest first", sortNameAsc: "A-Z", sortNameDesc: "Z-A",
        themeToggleTitle: "Switch light / dark theme",
        
        
        
        menu: "Menu", navHome: "Home", navAuth: "Log in / Create account", navFaq: "FAQ", navChangelog: "Changelog", navDonate: "Donate", language: "Language",
        gameTitle: "Game title", price: "Price", currency: "Currency", source: "Source", purchaseDate: "Purchase date", addBtn: "Add", saveBtn: "Save", cancelBtn: "Cancel", addGame: "Add game",
fldStatus: "Completion status (optional)", statusNone: "- not set -", statusCompleted: "Completed", statusNotCompleted: "Will play", statusInProgress: "In progress", statusToggleHint: "click to change", statusEndless: "Endless game", statusWontPlay: "Won't play",         addFormShow: "Add a game", addFormHide: "Close the form",
        myLibrary: "Your library", colPlatform: "Platform", colOrigPrice: "Original price", colChfPrice: "CHF value", totalValue: "Library value",
        statTotalGames: "Games total", statUnplayed: "Not played through", statSpentThisMonth: "Spent this month", statThisYear: "Bought this year",
        chartsTitle: "Statistics", chartOptPurchases: "Purchases over time", chartOptSpend: "Spending over time", chartSpendTitle: "Spent per {gran} ({cur})", chartOptCumulative: "Total games over time", chartOptCumSpend: "Total spent over time", chartCumSpendTitle: "Total spent over time ({cur})", chartOptSources: "Sources",
        granMonth: "Month", granQuarter: "Quarter", granYear: "Year",
        chartCumulative: "Total games owned", chartSources: "Where you bought your games",
        steam: "Steam", keyStore: "Key store", noResults: "Nothing matches those filters.",
        liveRates: "Live", offlineRates: "Saved rates", suspiciousName: "That title can't be added. Check it and try again.", priceTooHigh: "That price looks too high (the limit is about 2000 CHF). Check it and try again.", navYearReview: "Year in Review", yrTotalSpent: "Total spent", yrGamesLabel: "Games bought", yrPlatformLabel: "Most games from", yrMonthLabel: "Most active month", yrMostExpensive: "Priciest purchase", yrDownloadBtn: "Save picture", yrEmpty: "No games bought in this period.", navRanking: "Ranking", rankingTitle: "Library value ranking", rankingColRank: "Rank", rankingColNickname: "Player", rankingColValue: "Value (EUR)", rankingColGames: "Games", rankingYou: "You", rankingNote: "Each entry is worked out from the library on that account when it is saved. This is a ranking for fun, and entries that look fake can be removed.", anonNickname: "Player", fldOwnership: "Ownership", ownDigital: "Digital", ownPhysical: "Physical", filterAllOwnership: "All formats", chartOptOwnership: "Digital vs physical", bulkBarSelected: "Selected: {n}", bulkSetOwnershipLabel: "Set format:", bulkSetSourceLabel: "Set source:", bulkSetStatusLabel: "Set status:", bulkClearStatus: "Clear status (unset)", bulkNoChange: "— no change —", bulkApplyBtn: "Apply", bulkClearBtn: "Deselect all", bulkSelectAllBtn: "Select all", bulkNoSelection: "No games selected.", bulkApplied: "Updated {n} games.", navGoals: "Savings goals", goalsDesc: "Save up for games you want and track your progress.", goalName: "Game title", goalTargetAmount: "Target amount", goalSavedAmount: "Saved so far", goalAddBtn: "Add goal", goalEmpty: "You don't have any savings goals yet.", goalRemaining: "Remaining", goalReached: "Goal reached!", goalDeleteConfirm: "Delete this goal?", goalUpdateSaved: "Update", navShelf: "Virtual shelf", shelfDesc: "Your library as boxes on a shelf, coloured by store. Games from key stores look like Steam boxes.", shelfEmpty: "Nothing on the shelf yet. Games you add on the Home page show up here as boxes.",
        searchPh: "Search games...", exportCsv: "Export CSV",
        tabLogin: "Log in", tabRegister: "Create account", tabReset: "Reset password",
        email: "E-mail", password: "Password", loginBtn: "Log in", registerBtn: "Create account", resetBtn: "Send reset link", logoutBtn: "Log out",
        authNoteGuest: "An account is required to use Backlog Wallet. It is free, and your library is the same on every device.",
        authNoteLogged: "Your library is synced to the cloud and available on any device after logging in.",
        resetSent: "A password reset link has been sent to your e-mail. Check your spam folder too.",
        
        registerCheckEmail: "Account created. Confirm your e-mail (check spam too) and you are in.", verifyGateTitle: "Confirm your email address", verifyGateBody: "We've sent a confirmation link to your email. Click it, then come back here and check again.", resendVerifyBtn: "Resend email", recheckVerifyBtn: "Check again", verifyEmailSent: "Sent again.", verifyStillNotVerified: "Not confirmed yet. Check your inbox and spam folder.", verifyNowVerified: "Confirmed, thanks.",
        loginOk: "Logged in.", logoutOk: "Logged out.",
        authErrInvalid: "Wrong e-mail or password.", authErrInUse: "This e-mail is already registered.", authErrWeak: "Password must be at least 8 characters.", authErrNoUser: "No account found with this e-mail.", authErrGeneric: "Something went wrong, try again.", authErrTooMany: "Too many attempts. Wait a few minutes and try again.", authErrNetwork: "Could not connect. Check your internet connection and try again.", authErrCurrentPass: "The current password is wrong.", authErrNickname: "That nickname can't be used. Try another one, without a slash.", authErrEmailBad: "That doesn't look like an e-mail address.", authErrEmailOnly: "Log in with the e-mail address you registered with.", accRegisteredSince: "Registered", importDataBtn: "Import data (JSON)", importDataNote: "Import a JSON file saved with \"Export my data\", for example a backup or a copy from another account. Its games and savings goals are added to your current library. A game you already have from the same store is skipped.", importInvalidFile: "That file can't be read. Choose a JSON file saved with \"Export my data\".", importResult: "Games imported: {added} (invalid lines skipped: {skipped}, duplicates: {dup}).", importTooBig: "That file is too large to import (limit 2 MB).", libraryFull: "Library limit reached (3000 games).", banGateTitle: "This account has been suspended", banGateReasonLabel: "Reason", banGateNoReason: "The administrator did not provide a reason.", banGatePermanent: "This is a permanent suspension.", banGateUntilPrefix: "Suspended until", banGateContact: "If you believe this is a mistake, please get in touch through Feedback & contact (linked in the footer).", banGateBackBtn: "Back to home page", authErrTooFast: "That was filled in too quickly. Try again in a moment.", authErrTooSoon: "Too many sign-ups in a short time. Try again in a minute.", healthLabel: "Backlog health", healthGradeExemplary: "Exemplary backlog", healthGradeGood: "In good shape", healthGradeAverage: "Average", healthGradeGrowing: "Growing debt", healthGradeOverwhelmed: "Backlog took over", healthGradeUnknown: "Unknown", healthMsgExemplary: "You're keeping up with your games. Nicely done.", healthMsgGood: "Your backlog is under control, keep it up.", healthMsgAverage: "A few games have piled up, but that's normal.", healthMsgGrowing: "Your backlog is growing faster than you're clearing it.", healthMsgOverwhelmed: "Maybe it's time to buy less and play more?", healthNoStatusMsg: "Set a status (Completed/Will play) on your games to see your score.", healthEmptyMsg: "Add your first game to see your score.", sideStoreTitle: "Where you spent", sideCostTitle: "What it cost you", sideHabitsTitle: "Your buying habits", chartOptYoy: "Spending, year over year", chartYoyTitle: "Spent so far in each year ({cur})", chartDownloadPng: "Download PNG", yrAllTime: "All time", yrTotalSpentAll: "Spent in total", yrWrappedIntroAll: "Your whole library", yrWrappedOutroAll: "That was your whole library so far. Keep going.", sideInfoTitle: "Your library in numbers", sideEmpty: "Nothing to show yet.", 
        firebaseNotConfigured: "Firebase is not configured. Paste your config in the file (FIREBASE CONFIG section).",
        syncCloud: "Cloud", syncSyncing: "Syncing...", syncErr: "Sync error", retryBtn: "Retry", libraryLoadError: "Couldn't load your library. Your games are safe in your account. Check your connection and try again.",
        savedCloud: "Saved", itemDeleted: "Item deleted", itemsDeleted: "{n} games deleted", bulkDeleteBtn: "Delete selected", savePending: "Not saved yet. Will retry automatically.", syncMerged: "Merged changes from your other device", syncRefreshed: "Updated from your other device", syncRestored: "Restored unsaved changes from this device", navFeedback: "Feedback & contact", feedbackDesc: "Got an idea for improving Backlog Wallet? Send it here.", feedbackSubject: "Subject", feedbackMessage: "Message", feedbackSend: "Send", feedbackSending: "Sending...", feedbackOk: "Thanks! Your message was sent.", feedbackFail: "Could not send the message. Please try again later.", feedbackWait: "Please wait a moment before sending another message.", feedbackNote: "Messages are delivered by email through Web3Forms. Please don't include sensitive personal data.", undoBtn: "Undo", smartImportHint: "Photograph a receipt, pick a screenshot (your Steam purchase history, for example) or paste the text. You check every row before anything is added. Pictures are read on your device and never uploaded.", smartImportParseBtn: "Find purchases", smartImportPreviewNote: "Check each row and untick anything that isn't a game. Wallet top-ups and refunds are already unticked. Every field can be edited.", smartImportCommitBtn: "Add checked games", smartImportFlag: "Probably not a game (a top-up, total or bag)", onThisDayLabel: "On this day", onThisDayText: "{years} today, you bought {name}", onThisDayExtra: " (and {n} more)", yrHeatmapHeading: "Purchase activity", yrHeatmapLess: "Less", yrHeatmapMore: "More", yrWrappedBtn: "View as Wrapped", yrWrappedIntro: "Your year in games", yrWrappedOutro: "That was {year}. See you next year.", yrHeatmapDayCount: "{date}: {count} bought", yrHeatmapDayNone: "{date}: nothing bought",
        emptyLib: "No games yet. Add the first one with the form above.", bulkAddHint: "One game per line: Title;Price;Currency;Source;Date (YYYY-MM-DD). Only the title and price are required: without the rest, your default currency and store are used and the date stays empty.", bulkAddSubmit: "Add all", bulkAddResult: "Games added: {added} (skipped invalid lines: {skipped})", bulkAddNone: "No valid entries found to add.", hideList: "Hide list", showList: "Show list", expandList: "Expand list", collapseList: "Collapse list", filterAllSources: "All sources", navRates: "Exchange rates", ratesColCurrency: "Currency", ratesColRate: "Rate per 1 EUR", ratesBaseNote: "All rates are shown relative to 1 EUR (base currency).", ratesUpdated: "Updated", changePasswordBtn: "Change password", currentPassword: "Current password", newPassword: "New password", newPasswordConfirm: "Confirm new password", changePasswordSubmit: "Change password", passwordMismatch: "The passwords do not match.", passwordChanged: "Password updated.",
        confirmDuplicate: "A game with this name is already in your library. Add it again anyway?", advFiltersToggle: "Filters", priceMin: "Price from", priceMax: "Price to", dateFrom: "Date from", dateTo: "Date to", resetFilters: "Clear filters", bulkAddResultDup: "Games added: {added} (invalid lines: {skipped}, duplicates: {dup})", bulkAddAllDup: "All pasted games ({dup}) are already in your library, so nothing was added.", navAchievements: "Achievements", achievementsDesc: "Unlock badges as you grow your game library.", achFirstGameT: "First Step", achFirstGameD: "Add your first game to the library.", achCollectorT: "Collector", achCollectorD: "Own {target} games in your library.", achDiversityT: "Multi-Platform", achDiversityD: "Own games from {target} different platforms.", achFinisherT: "Finisher", achFinisherD: "Complete {target} games from your library.", achPhysicalT: "Box Collector", achPhysicalD: "Own {target} physical games.", achInvestorT: "Big Investor", achInvestorD: "Reach a library value of {target}.", achDreamT: "Dream Fulfilled", achDreamD: "Reach at least one savings goal.", achCurrenciesT: "Multi-Currency", achCurrenciesD: "Buy games in {target} different currencies.", achVeteranT: "Collection Veteran", achVeteranD: "Keep your library going for {target}.", achBalancedT: "Balanced Collection", achBalancedD: "Own both digital and physical games in your library.", navRoulette: "What to play?", rouletteDesc: "Can't decide what to play tonight? Roll the dice on your backlog.", rouletteBtn: "Pick a game", rouletteRerollBtn: "Pick another", rouletteEmptyLib: "No games to pick from yet. Add a few first.", rouletteAllDone: "No games are marked Will play. Give some games that status and there will be something to pick from.", roulettePlatformAll: "All sources", navSectionLibrary: "Your library", navSectionTools: "More",
        navTerms: "Terms & Conditions", navPrivacy: "Privacy Policy", rememberMe: "Remember me", cookieConsentText: "No tracking or ad cookies. Your login and settings are kept in this browser.", cookieAcceptBtn: "OK",
        faqHtml: "<h3>Is it free?</h3><p>Yes. It is a hobby project. You need an account to use it, and the account is free.</p><h3>Can I import my Steam purchases?</h3><p>Two ways. Import from Steam reads the games on your Steam account (the profile and its game details must be public), but Steam does not share purchase dates or prices, so you add those yourself. Smart import lets you paste your Steam purchase history (or any order list) and picks out titles, prices and dates. Either way you review the result before anything is added.</p><h3>I buy in different currencies. Does that work?</h3><p>Yes. Each game keeps the price and currency you paid in. A price in another currency is converted at the rate from the day you add the game, and totals can be shown in more than 20 currencies. Rates come from open.er-api.com, and if that service is down the app uses saved rates.</p><h3>Where is my data stored?</h3><p>In Firebase (Google Cloud), behind access rules, so other users cannot read your library unless you share it. The site administrator can see it for support and abuse handling. You can download everything as JSON at any time.</p><h3>What happens if I delete my account?</h3><p>Everything is removed. The app downloads a backup of your data first, so you can import it again later if you change your mind.</p><h3>Can I switch between light and dark?</h3><p>Yes, with the moon/sun button at the top, or in the account menu on a phone. You can also set your nickname and preferred currency in your account.</p><h3>Can I cheat the ranking?</h3><p>Not easily, but it is not impossible either. Your entry is worked out from your own library in your browser, and obviously broken values are rejected, but a determined person could still fake one. It is a ranking for fun, and entries that look fake can be removed.</p><h3>I found a bug or have an idea.</h3><p>Use Feedback &amp; contact in the footer. The e-mail address is on that page too.</p>",
        yrYearLabel: "Year", yrCompareLabel: "Compare with", yrCompareNone: "— no comparison —", yrAllYearsBtn: "All years", yrCompareHeading: "Year comparison", yrAllYearsHeading: "Spending year by year", yrAvgPrice: "Average game price", yrCompletedLabel: "Completed games", yrVsTitle: "{a} compared with {b}",
        donateHtml: "<p>Backlog Wallet is free and has no ads. I build it in my spare time, and if it is useful to you, you can buy me a coffee.</p><p><a class='donate-link' href='https://buymeacoffee.com/backlogwallet' target='_blank' rel='noopener'>Buy Me a Coffee</a></p><p>Thank you.</p>",
        termsHtml: "<p><em>Last updated: 16 November 2026</em></p><h3>1. General</h3><p>These Terms govern the use of Backlog Wallet (the \"App\"). By creating an account or using the App you accept them. How we handle personal data is described in the <a href='#' onclick=\"showView('privacy'); return false;\">Privacy Policy</a>.</p><h3>2. The service</h3><p>The App is a free tool for personal tracking of video game purchases, built and run by an individual as a hobby project. It is not affiliated with, endorsed by or connected to Valve Corporation, Steam or any other store or platform named in it; those names are used only to describe where you bought a game.</p><h3>3. Who can use it</h3><p>You must be at least 16 years old to create an account. An account is required to use the App.</p><h3>4. Your account</h3><p>Give a working e-mail address and keep your password confidential; you are responsible for activity under your account. One person, one account. You can delete your account and data yourself at any time in \"Your account\".</p><h3>5. Nicknames and shared content</h3><p>Your nickname can be shown publicly if you join the ranking or share your library. Do not use a nickname or enter content that is unlawful, offensive, misleading, impersonates someone else or contains other people's personal data. We may change or remove such content.</p><h3>6. Acceptable use</h3><ul><li>No unlawful use.</li><li>No attempts to compromise the security of the App or its infrastructure, to scrape it at scale, to overload it or to manipulate the ranking.</li><li>You are responsible for the data you enter.</li></ul><h3>7. Suspension and termination</h3><p>We may suspend or delete an account that breaks these Terms or harms the App or other users, normally after notifying you at your e-mail address unless that is not possible or appropriate. You may stop using the App and delete your account at any time.</p><h3>8. Availability and changes to the App</h3><p>The App is provided as a hobby project without a guaranteed level of availability. Features may change or be removed, or the service may be discontinued; we will try to announce this in advance and you can export your data at any time.</p><h3>9. Third-party services and donations</h3><p>Currency rates and some other parts of the App come from third parties and may be inaccurate or unavailable. Donations through Buy Me a Coffee are voluntary, are handled by that service and give no additional rights or features.</p><h3>10. Ownership</h3><p>The App's design and code belong to its author. Your data remains yours; you allow us to store and process it only to run the App for you.</p><h3>11. Liability</h3><p>The App is provided \"as is\". To the extent the law allows, we are not liable for data loss or for indirect losses. Nothing in these Terms limits liability that cannot be limited by law, such as liability for intent or gross negligence or for injury to life, body or health, or your mandatory rights as a consumer.</p><h3>12. Changes to these Terms</h3><p>We may update these Terms. The date at the top shows the latest version and significant changes are listed in the changelog. If you do not agree to a change, you can delete your account; continuing to use the App after the change means you accept it.</p><h3>13. Governing law</h3><p>These Terms are governed by the law of the country where the administrator is established, without depriving you of the mandatory consumer protection of the country where you live.</p><h3>14. Contact</h3><p>Questions about these Terms: <a href='mailto:info@backlogwallet.com'>info@backlogwallet.com</a> or the Feedback &amp; contact page.</p>",
        privacyHtml: "<p><em>Last updated: 21 December 2026</em></p><div class='policy-summary'><strong>In short</strong><ul><li>We keep your e-mail, nickname and game library so the app can sync them between your devices.</li><li>Nothing is sold. No ads and no tracking cookies; visits are only counted anonymously.</li><li>The public ranking and the public link are off until you switch them on.</li><li>Google (Firebase) stores the data; Cloudflare and GitHub host the site.</li><li>Photos and screenshots you add games from are read on your device and never uploaded.</li><li>You can export or delete everything yourself under Your account, or write to info@backlogwallet.com.</li></ul><p>The full text follows.</p></div><h3>1. Who is responsible</h3><p>Backlog Wallet is a small, non-commercial project run by an individual developer, who is the data controller for the personal data described here. You can reach us at <a href='mailto:info@backlogwallet.com'>info@backlogwallet.com</a> or through the Feedback &amp; contact page.</p><h3>2. What data we process</h3><ul><li><strong>Account:</strong> your e-mail address, your password (handled by Firebase Authentication; we never see it in plain text), your nickname, your library, savings goals, display settings (currency, theme, default store and currency for new games), the date you registered, whether your e-mail is verified, and the time you accepted these terms. A record linking your nickname to your account ID (not your e-mail address) is kept so that nicknames stay unique.</li><li><strong>Public ranking (optional, off by default):</strong> only if you switch it on in your account, your nickname, the total value of your library in EUR and your number of games are shown to other signed-in users on the Ranking page.</li><li><strong>Public sharing (optional, off by default):</strong> only if you switch it on, anyone who has your link can see your nickname and game list (never your e-mail).</li><li><strong>Feedback form:</strong> the subject and message you type (and any contact details you include) are sent to us by e-mail through Web3Forms. Please do not include sensitive data.</li><li><strong>Import from Steam (optional):</strong> if you use it, the Steam profile link or ID you type is sent through our Cloudflare server to the Steam Web API (Valve) to read the list of games on that account. The link is not stored on our server; the answer is kept in Cloudflare's cache for up to 5 minutes. Only the games you choose to add are saved in your library, each with its Steam app number, so a later import recognises them.</li><li><strong>Adding games from a photo or screenshot (optional):</strong> if you use it, the picture is read on your own device by a text-recognition program that is part of this site (Tesseract.js). The picture is not uploaded, sent to us or stored anywhere; only the text found in it is shown to you, and only the rows you choose to add are saved in your library. The first time you use it, your browser downloads the program and the language files from this site.</li><li><strong>Visit statistics:</strong> Cloudflare Web Analytics measures page views and page-load speed. It uses no cookies, does not follow you across other sites and does not build profiles of visitors.</li><li><strong>Server logs:</strong> our hosting providers (Cloudflare and GitHub) process technical request data such as your IP address and browser type to deliver and protect the site. We do not have access to these logs for profiling.</li><li><strong>What we do not do:</strong> we do not use advertising or profiling tools, we do not build profiles, and we make no automated decisions about you. We no longer determine your country from your IP address; a value stored earlier is deleted automatically the next time you log in.</li></ul><h3>3. Cookies and local storage</h3><p>The site sets no tracking or advertising cookies. It uses your browser's local storage (and, for the login session, the storage of the Firebase Authentication library) only for technical purposes you asked for or that are needed to run the app: theme, currency, the latest exchange rates (so totals appear faster), a copy of your library so it can be shown without a connection (only with \"remember me\" on; removed when you log out), whether amounts are hidden, your \"remember me\" choice, dismissed hints, menu state, a short anti-spam timer, the Steam profile link you last imported from, the text-recognition files if you have added games from a photo (so they do not have to be downloaded again; no pictures are kept), the fact that you have seen the storage notice, and your login session. Because this storage is strictly necessary or requested by you, no consent banner is required; the notice only informs you. You can clear it at any time in your browser settings, or right here: <a href='#' onclick='clearLocalData(); return false;'>clear local data on this device</a> (this removes everything this site has saved on this device and signs you out; your account data is not affected).</p><h3>4. Services we use and who receives data</h3><ul><li><strong>Google (Firebase Authentication and Cloud Firestore):</strong> stores accounts and libraries. The Firestore database is located in the European Union (multi-region eur3: Belgium and the Netherlands).</li><li><strong>Cloudflare:</strong> DNS and security proxy in front of the site, and anonymous visit statistics (Web Analytics). <strong>GitHub (GitHub Pages):</strong> hosts the site files.</li><li><strong>Web3Forms:</strong> forwards feedback messages to our inbox.</li><li><strong>Valve (Steam Web API):</strong> only if you use Import from Steam; it receives the Steam account being looked up, from our server, not your IP address or e-mail.</li><li><strong>Resources loaded by your browser:</strong> the Firebase code from Google (gstatic.com) and currency rates from open.er-api.com. When the page loads, these providers receive your IP address and basic browser information, as with any website resource.</li><li><strong>Buy Me a Coffee:</strong> only if you click the donation link; its own privacy policy then applies.</li></ul><p>We do not sell your data and do not share it for marketing. Your data is not made public except through the optional ranking and sharing features above.</p><h3>5. Legal bases (GDPR)</h3><ul><li><strong>Contract (Art. 6(1)(b)):</strong> running your account and syncing your library.</li><li><strong>Consent (Art. 6(1)(a)):</strong> the public ranking and public sharing. You can withdraw consent at any time by switching the option off; the ranking entry is then deleted.</li><li><strong>Legitimate interest (Art. 6(1)(f)):</strong> keeping the site secure and available, preventing abuse, anonymous visit statistics, loading the third-party resources listed above, and answering your messages.</li></ul><h3>6. How long we keep data</h3><p>Account and library data: until you delete your account. Ranking entry: until you switch it off or delete your account. Deleting your account from \"Your account\" removes your sign-in account, profile, library, public link, ranking entry and nickname record; copies may remain in provider backups for a limited period under the provider's own rules. Feedback e-mails: up to 12 months after your last message, then they are deleted. Local browser data: until you clear it.</p><h3>7. International transfers</h3><p>Google, Cloudflare, GitHub, Web3Forms and Valve may process data outside the EEA/Switzerland, including in the United States. Where this happens we rely on the provider's safeguards, such as the EU-US Data Privacy Framework certification and/or Standard Contractual Clauses.</p><h3>8. Your rights</h3><p>You have the right to access, rectify, erase and port your data, to restrict or object to processing, and to withdraw consent. Export and deletion are available to you directly in \"Your account\"; for anything else write to <a href='mailto:info@backlogwallet.com'>info@backlogwallet.com</a> and we will answer within one month. You may complain to the data-protection supervisory authority in your country of residence (for example UODO in Poland, the FDPIC in Switzerland).</p><h3>9. Age</h3><p>The App is not intended for children. You must be at least 16 years old to create an account.</p><h3>10. Security</h3><p>Data is transmitted over HTTPS and stored with Firebase's security features and access rules; no method of transmission or storage is 100% secure. Your library and profile can be read only by you and by the site administrator, apart from what you choose to make public. The administrator uses them for support, handling abuse and deletion requests, and for the aggregate figures shown in the admin panel.</p><h3>11. Changes</h3><p>If we change this policy, the date at the top is updated and significant changes are listed in the changelog.</p>"
    }
};

let currentLang = 'en';
let games = [];
let registerAttemptAt = 0;
let globalTotalChf = 0;
let mainChart = null;
let editingIndex = -1;
let selectedGames = new Set();
let wishGoals = [];
let currentUser = null;
let userProfile = { nickname: '', currency: '', theme: '' };
// opened from the home screen, without the browser around it
document.documentElement.classList.toggle('installed', navigator.standalone === true || !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches));

// Hide amounts (like in a banking app): every money figure on screen goes through amt().
// The choice is kept only in this browser.
let amountsHidden = false;
try { amountsHidden = localStorage.getItem('hideAmounts') === '1'; } catch (e) {}
const AMOUNT_MASK = '\u2022\u2022\u2022\u2022';
function amt(s) { return amountsHidden ? AMOUNT_MASK : s; }
let myRegisteredAt = null;
let banGateActive = false;
let sortKey = 'date', sortDir = -1;
let rates = { CHF: 1 };   // CHF for one unit; filled from the fallback table below until live rates arrive

const ADMIN_UID = 'YavZOHzXm4cyqCG7RPvLx83gXYo2';
function isAdmin() { return !!(currentUser && currentUser.uid === ADMIN_UID); }

const t = (key) => (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
const $ = (id) => document.getElementById(id);

// Checked as whole words only, so "Moby Dick", "Grapes" or "Basement" are fine.
const BANNED_WORDS = new Set(['kurwa', 'kurwy', 'chuj', 'chuja', 'chuju', 'huj', 'pizda', 'pizdo', 'jebac', 'jebany', 'jebana', 'spierdalaj', 'pierdol',
    'dziwka', 'skurwiel', 'skurwysyn', 'fuck', 'fucker', 'fucking', 'shit', 'cunt', 'whore', 'slut', 'porn', 'nigger', 'nigga', 'faggot']);
function containsBannedTerm(name) {
    const map = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '$': 's', '!': 'i' };
    return String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/([a-z])([013457@$!])(?=[a-z])/g, (m, a, ch) => a + map[ch]).split(/[^a-z]+/).some(w => BANNED_WORDS.has(w));
}

// A title only has to be something a game can be called: "1942", "N++" and "Bang Bang" are real games.
function isSuspiciousGameName(name) {
    const n = (name || '').trim();
    if (!n || n.length > 150) return true;
    if (!/[\p{L}\p{N}]/u.test(n)) return true;                                  // only punctuation
    if (/^(\p{L})\1{3,}$/u.test(n.replace(/\s/g, ''))) return true;             // "aaaaaa"
    return containsBannedTerm(n);
}

// A nickname is also the name of a database record, so a few forms are impossible there.
function isBadNickname(nick) {
    return /[\/\\]/.test(nick) || /^\.{1,2}$/.test(nick) || /^__.*__$/.test(nick) || !/[\p{L}\p{N}]/u.test(nick) || containsBannedTerm(nick);
}

// The database keeps one record per nickname, under its lower-case form. The database rules can only
// lower-case A-Z, so "Łukasz" needs a second record under the form they look for.
function nicknameKeys(nick) {
    const n = String(nick || '').trim();
    return n ? [...new Set([n.toLowerCase(), n.replace(/[A-Z]/g, c => c.toLowerCase())])] : [];
}
async function nicknameTaken(nick) {
    for (const k of nicknameKeys(nick)) {
        const d = await db.collection('nicknames').doc(k).get();
        if (d.exists && !(currentUser && d.data().uid === currentUser.uid)) return true;
    }
    return false;
}
async function claimNickname(nick, uid) {
    for (const k of nicknameKeys(nick)) {
        const ref = db.collection('nicknames').doc(k), d = await ref.get();
        // an e-mail address stored in the record by an older version is removed
        if (!d.exists || (d.data().uid === uid && Object.keys(d.data()).some(x => x !== 'uid'))) await ref.set({ uid });
    }
}
async function releaseNickname(nick, uid, keep) {
    const kept = nicknameKeys(keep);
    for (const k of nicknameKeys(nick)) {
        if (kept.includes(k)) continue;
        try {
            const ref = db.collection('nicknames').doc(k), d = await ref.get();
            if (d.exists && d.data().uid === uid) await ref.delete();
        } catch (e) {}
    }
}

const MAX_PRICE_CHF = 2000;
const MAX_GAMES = 3000;               // one library has to fit into a single database document
let onlyMissing = false;              // library list shows only games without a date or price
const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
function findDuplicateIndex(name, excludeIndex) {
    const norm = (name || '').trim().toLowerCase();
    if (!norm) return -1;
    return games.findIndex((g, i) => i !== excludeIndex && (g.name || '').trim().toLowerCase() === norm);
}

function isPriceTooHigh(price, currency) {
    const chf = price * (rates[currency] || 1);
    return chf > MAX_PRICE_CHF;
}

const desktopNavQuery = window.matchMedia('(min-width: 860px)');
// on desktop the menu is a permanent strip, on mobile it is a panel that slides in
function syncDrawerA11y() {
    const d = $('drawer');
    if (!d) return;
    const open = d.classList.contains('open');
    if (desktopNavQuery.matches) { d.removeAttribute('aria-hidden'); d.inert = false; }
    else { d.setAttribute('aria-hidden', String(!open)); d.inert = !open; }
    const mb = $('menuBtn');
    if (mb) mb.setAttribute('aria-expanded', String(open && !desktopNavQuery.matches));
}
function toggleDrawer(open) {
    const wasOpen = $('drawer').classList.contains('open');
    $('drawer').classList.toggle('open', open);
    $('drawerOverlay').classList.toggle('show', open);
    syncDrawerA11y();
    if (!desktopNavQuery.matches) {
        if (open && !wasOpen) { const c = document.querySelector('#drawer .drawer-close'); if (c) c.focus(); }
        else if (!open && wasOpen && $('drawer').contains(document.activeElement)) { const mb = $('menuBtn'); if (mb) mb.focus(); }
    }
}
if (desktopNavQuery.addEventListener) {
    desktopNavQuery.addEventListener('change', syncDrawerA11y);
    desktopNavQuery.addEventListener('change', () => { if (currentUser) updateCharts(); });   // a phone turned sideways shows the whole page
}
document.addEventListener('DOMContentLoaded', syncDrawerA11y);
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleDrawer(false); });

// Spending is a screen of its own on phones. It is the statistics part of the home page, which computers show in full.
function onSpending() { return document.body.classList.contains('on-spending'); }
function onHome() { return $('view-home').classList.contains('active') && !onSpending(); }
function showView(view) {
    try { renderStoredSummary(); } catch (e) {}
    const tab = view;
    if (view === 'spending') view = 'home';
    document.body.classList.toggle('on-spending', tab === 'spending');
    if (view === 'yearreview') ensureCanvasFonts();
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    $('view-' + view).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(b => {
        const on = b.dataset.view === view;
        b.classList.toggle('active', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    document.querySelectorAll('.nav-dropdown').forEach(d => {
        const grp = d.querySelector('.nav-group');
        const toggle = d.querySelector('.nav-section-toggle');
        if (toggle) toggle.classList.toggle('has-active', !!(grp && grp.querySelector('.nav-item.active')));
        d.classList.remove('dropdown-open');
    });
    toggleDrawer(false);
    window.scrollTo({ top: 0 });
    if (view === 'feedback') setFeedbackMsg('', true);
    if (view === 'ranking') renderRanking();
    if (view === 'yearreview') initYearReview();
    if (view === 'goals') renderGoals();
    if (view === 'shelf') renderShelf();
    if (view === 'achievements') renderAchievements();
    if (view === 'roulette') { $('rouletteResult').innerHTML = ''; rouletteLastPickIdx = -1; clearInterval(rouletteSpinTimer); renderOldestBacklog(); }
    if (view === 'admin' && isAdmin()) loadAdminPanel();
    if (tab === 'spending') updateCharts();
    syncTabbar(tab);
}

// phone tab bar (signed in) and the round actions under the balance
function syncTabbar(view) {
    document.querySelectorAll('#tabbar [data-tab]').forEach(b => {
        const on = b.dataset.tab === view;
        b.classList.toggle('on', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
}
// the view that is open when the page loads (Home, or one from a link) is marked in the tab bar too
syncTabbar(((document.querySelector('.view.active') || {}).id || 'view-home').replace('view-', ''));
function tabGo(tab) {
    if (tab === 'more') { toggleDrawer(true); return; }
    showView(tab);
}
function homeAction(kind) {
    if (kind === 'steam') { openSteamImport(); return; }
    if (kind === 'photo') {
        // open the photo tab and the camera / photo picker in the same tap (phones only allow it then)
        toggleAddForm(true);
        setAddMode('receipt');
        const pick = $('smartImportImage');
        if (pick) pick.click();
        const c = document.querySelector('.add-card');
        if (c) setTimeout(() => c.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
    }
    if (kind === 'receipt') { openReceipt('all'); return; }
    if (kind === 'paste') firstRunStart('paste');
    else { toggleAddForm(true); setTimeout(() => { const n = $('gameName'); if (n) n.focus({ preventScroll: true }); }, 160); }
    const card = document.querySelector('.add-card');
    if (card) setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}


function changeLanguage(lang) {
    currentLang = lang;
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t(key)) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-opt]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n-opt'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.placeholder = t(el.getAttribute('data-i18n-ph'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = t(el.getAttribute('data-i18n-title'));
    });

    $('faqContent').innerHTML = t('faqHtml');
    $('donateContent').innerHTML = t('donateHtml');
    $('termsContent').innerHTML = t('termsHtml');
    $('privacyContent').innerHTML = t('privacyHtml');
    if ($('cookieConsentText')) updateCookieConsentTexts();

    if (editingIndex > -1) $('submitBtn').querySelector('span').textContent = t('saveBtn');
    if (typeof listExpanded !== 'undefined') {
        $('expandCollapseText').textContent = listExpanded ? t('collapseList') : t('expandList');
    }
    updateUserChip();
    updateAuthUI();
    setAuthMode(authMode, true);
    renderTable();
    renderGoals();
}

let ratesLive = false;

const TOP_CURRENCIES = ['USD','GBP','CHF','PLN','CZK','HUF','SEK','NOK','DKK',
    'JPY','CNY','HKD','SGD','KRW','INR','AUD','CAD','NZD','TRY','BRL'];
// used only when the rates service cannot be reached and no earlier rates are saved in this browser
const FALLBACK_RATES_DATE = '2026-12-21';
const FALLBACK_EUR_RATES = {
    USD: 1.07, GBP: 0.836, CHF: 0.927, PLN: 4.43, CZK: 24.5, HUF: 366.0,
    SEK: 11.25, NOK: 10.64, DKK: 7.476, JPY: 172.8, CNY: 7.16, HKD: 8.37,
    SGD: 1.39, KRW: 1427.0, INR: 98.7, AUD: 1.65, CAD: 1.54, NZD: 1.99,
    TRY: 55.0, BRL: 6.07
};
rates.EUR = FALLBACK_EUR_RATES.CHF;
TOP_CURRENCIES.forEach(code => { if (code !== 'CHF') rates[code] = rates.EUR / FALLBACK_EUR_RATES[code]; });
let ratesUpdatedAt = 0;      // when the rates in use were published
let fullRatesFromChf = null; // full set of rates fetched from the API (CHF base)

function renderCurrencyRatesTab(source) {
    const tbody = document.querySelector('#ratesTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    TOP_CURRENCIES.forEach(code => {
        let rate;
        if (fullRatesFromChf && fullRatesFromChf[code] && fullRatesFromChf.EUR) {
            rate = fullRatesFromChf[code] / fullRatesFromChf.EUR;
        } else {
            rate = FALLBACK_EUR_RATES[code];
        }
        if (!rate) return;
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="rate-code">${code}</td><td class="rate-val">${rate.toLocaleString('en-GB', { minimumFractionDigits: rate < 10 ? 4 : 2, maximumFractionDigits: rate < 10 ? 4 : 2 })}</td>`;
        tbody.appendChild(tr);
    });

    const badge = $('ratesBadge');
    const badgeText = $('ratesBadgeText');
    if (badge && badgeText) {
        badge.className = 'sync-badge ' + (source === 'live' ? 'success' : 'offline');
        badge.querySelector('i').className = source === 'live' ? 'fa-solid fa-cloud' : 'fa-solid fa-hard-drive';
        badgeText.textContent = source === 'live' ? t('liveRates') : t('offlineRates');
    }
    const updatedEl = $('ratesUpdatedTime');
    if (updatedEl) {
        updatedEl.textContent = ratesUpdatedAt
            ? new Date(ratesUpdatedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
            : `${humanDate(FALLBACK_RATES_DATE)} (approximate)`;
    }
}

function applyChfRates(r) {
    rates.EUR = 1 / r.EUR;
    rates.PLN = 1 / r.PLN;
    fullRatesFromChf = r;
    TOP_CURRENCIES.forEach(code => {
        if (r[code]) rates[code] = 1 / r[code];
    });
}

// The last rates we got are kept in this browser, so totals can be shown right away on the next
// visit instead of waiting for the rates request (rates are public data, nothing personal).
function loadCachedRates() {
    try {
        const c = JSON.parse(localStorage.getItem('ratesCache') || 'null');
        if (c && c.rates && c.rates.EUR && c.rates.PLN && Date.now() - c.t < 7 * 86400000) {
            applyChfRates(c.rates);
            ratesUpdatedAt = c.u || c.t;
            rerenderAmounts();
            renderCurrencyRatesTab('saved');
        }
    } catch (e) {}
}

let ratesFetchedAt = 0;
async function fetchExchangeRates() {
    ratesFetchedAt = Date.now();
    try {
        const response = await fetch('https://open.er-api.com/v6/latest/CHF');
        const data = await response.json();
        if (data && data.rates) {
            applyChfRates(data.rates);
            ratesLive = true;
            ratesUpdatedAt = (Number(data.time_last_update_unix) || 0) * 1000 || Date.now();
            try { localStorage.setItem('ratesCache', JSON.stringify({ t: Date.now(), u: ratesUpdatedAt, rates: data.rates })); } catch (e) {}
        } else ratesLive = false;
    } catch (e) { ratesLive = false; }

    // everything that shows money was drawn with the rates known at that moment: draw it again
    rerenderAmounts();
    renderCurrencyRatesTab(ratesLive ? 'live' : 'saved');
}
// an installed app can stay open for days: refresh the rates when you come back to it
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && ratesFetchedAt && Date.now() - ratesFetchedAt > (ratesLive ? 12 * 3600000 : 60000)) fetchExchangeRates();
});

let toastTimer = null;
function showToast(key) { showToastText(t(key)); }
function showToastText(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), Math.min(7000, Math.max(2500, String(msg).length * 70)));   // time to read it
}
// "Saved" comes right after the message about what was done, so it must not cover it
function showSavedToast() {
    if (!$('toast').classList.contains('show')) showToast('savedCloud');
}

function setBadge(state, textKey) {
    const badge = $('syncBadge');
    badge.className = 'sync-badge tb-r tb-desktop ' + state;
    let icon = '<i class="fa-solid fa-hard-drive"></i>';
    if (state === 'success') icon = '<i class="fa-solid fa-cloud"></i>';
    else if (state === 'error') icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
    else if (state === 'loading') icon = '<i class="fa-solid fa-spinner fa-spin"></i>';
    badge.innerHTML = icon + ' <span id="badgeText">' + t(textKey) + '</span>';
    lastBadgeState = state;
    syncAcctUI();
}
let lastBadgeState = 'offline';

// Show a readable banner with a retry button instead of a silent failure that only appears in the badge.
function setLibraryLoading(isLoading) {
    const skel = $('tableSkeleton');
    const wrap = $('tableWrapper');
    if (skel) skel.style.display = isLoading ? 'block' : 'none';
    if (wrap) wrap.style.display = isLoading ? 'none' : '';
}

function showLibraryError(show) {
    const el = $('libraryLoadError');
    if (el) el.style.display = show ? 'flex' : 'none';
    // never loaded in this session: hide the zeros, they are not the real library (until a load succeeds)
    if (show && !syncBase) document.body.classList.add('lib-failed');
}

function retryLoadCloudData() {
    if (currentUser && !libraryLoading) loadCloudData();
}

// Until the library has come back from the account, this device does not know what is in it. Anything
// saved in that state would replace the real library with an (almost) empty one, so every action that
// changes, exports or publishes the library asks here first.
let libraryLoading = false;
function libraryBlocked() {
    if (!currentUser || syncBase) return false;
    showToastText(libraryLoading ? 'Your library is still loading. Try again in a moment.'
        : 'Your library has not loaded, so nothing was changed. Trying to load it again...');
    retryLoadCloudData();
    return true;
}

// nobody is signed in: the library lives in the account, so there is nothing to show
let libraryReady = false;   // true once the library came back from the account, so an empty one really is empty
function clearSessionData() {
    libraryReady = false;
    syncBase = null; lastSent = null; pendingSave = false; clearTimeout(saveRetryTimer);
    showLibraryError(false);
    showOfflineBar(null);
    document.body.classList.remove('lib-failed');
    // nothing of this account may carry over to the next one: open edits, selections, "Undo", profile and switches
    if (editingIndex > -1) cancelEdit();
    selectedGames.clear(); listVisible = []; onlyMissing = false; steamImport = null;
    dropPendingUndo();
    userProfile = { nickname: '', currency: '', theme: '' };
    publicShareEnabled = false; rankingOptIn = false; userMeta = {}; lastSharedSig = '';
    games = [];
    wishGoals = [];
    renderTable();
    renderGoals();
}

// ---- a copy of the library in this browser, shown when the account cannot be reached ----
// It is only for reading: syncBase stays empty, so libraryBlocked() stops every change until the real library loads.
const COPY_PREFIX = 'bwCopy:';
function writeOfflineCopy() {
    if (!currentUser || !syncBase) return;
    try {
        if (localStorage.getItem('rememberMe') === '0') { localStorage.removeItem(COPY_PREFIX + currentUser.uid); return; }
        localStorage.setItem(COPY_PREFIX + currentUser.uid, JSON.stringify({ t: Date.now(), games, wishGoals, profile: userProfile }));
    } catch (e) {}
}
function removeOfflineCopies() {
    try { Object.keys(localStorage).filter(k => k.startsWith(COPY_PREFIX)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
}
function showOfflineBar(time) {
    const bar = $('offlineBar');
    if (!bar) return;
    bar.hidden = !time;
    if (time) $('offlineBarText').textContent = `Can't reach your account right now. This is your library from ${new Date(time).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}. You can look around, but changes are off until it loads again.`;
}
function showOfflineCopy() {
    if (!currentUser || syncBase) return false;
    let c = null, p = null;
    try { c = JSON.parse(localStorage.getItem(COPY_PREFIX + currentUser.uid) || 'null'); } catch (e) {}
    try { p = JSON.parse(localStorage.getItem(pendingKey()) || 'null'); } catch (e) {}
    // changes that never reached the account are newer than the copy
    if (p && Array.isArray(p.games) && (!c || p.ts > c.t)) c = { t: p.ts, games: p.games, wishGoals: p.wishGoals, profile: p.profile };
    if (!c || !Array.isArray(c.games)) return false;
    games = c.games;
    wishGoals = Array.isArray(c.wishGoals) ? c.wishGoals : [];
    userProfile = Object.assign({ nickname: '', currency: '', theme: '' }, c.profile);
    document.body.classList.remove('lib-failed');
    showLibraryError(false);
    showOfflineBar(c.t);
    applyProfile();
    updateUserChip();
    updateAuthUI();
    return true;
}

async function loadCloudData() {
    if (!db || !currentUser) return;
    libraryReady = false;
    libraryLoading = true;
    const loadStartedAt = Date.now();
    setBadge('loading', 'syncSyncing');
    showLibraryError(false);
    // known to be offline: show the saved copy at once instead of waiting for the request to give up
    if (navigator.onLine === false && showOfflineCopy()) { setLibraryLoading(false); renderTable(); renderGoals(); }
    else if ($('offlineBar') && $('offlineBar').hidden) setLibraryLoading(true);
    try {
        // from the server only: an answer from a local cache could say "no library" while there is one
        const uid = currentUser.uid;
        const doc = await db.collection('users').doc(uid).get({ source: 'server' });
        if (!currentUser || currentUser.uid !== uid) return;      // signed out, or another account, in the meantime
        banGateActive = false;
        if (doc.exists && doc.data().banned === true) {
            const d = doc.data();
            const until = d.banUntil ? new Date(d.banUntil) : null;
            const stillBanned = !until || (new Date() < until);
            if (stillBanned) {
                setBadge('error', 'syncErr');
                showBanGate(d.banReason || '', until);
                await auth.signOut();
                return;
            }
            // temporary ban has run out: lift it so saving works again (the rules allow this only after banUntilTs)
            try {
                await db.collection('users').doc(currentUser.uid).update({
                    banned: false,
                    banReason: firebase.firestore.FieldValue.delete(),
                    banUntil: firebase.firestore.FieldValue.delete(),
                    banUntilTs: firebase.firestore.FieldValue.delete()
                });
            } catch (e) { console.warn('ban expiry', e && e.code); }
        }
        const cloudGames = (doc.exists && Array.isArray(doc.data().games)) ? doc.data().games : [];
        wishGoals = (doc.exists && Array.isArray(doc.data().wishGoals)) ? doc.data().wishGoals : [];
        userProfile = (doc.exists && doc.data().profile) ? Object.assign({ nickname: '', currency: '', theme: '' }, doc.data().profile) : { nickname: '', currency: '', theme: '' };
        if (!userProfile.nickname && currentUser.displayName) userProfile.nickname = currentUser.displayName;
        publicShareEnabled = (doc.exists && doc.data().publicShare === true);
        rankingOptIn = (doc.exists && doc.data().rankingOptIn === true);
        userMeta = doc.exists ? { registeredAt: doc.data().registeredAt || null, termsAcceptedAt: doc.data().termsAcceptedAt || null, termsVersion: doc.data().termsVersion || null } : {};
        rankingCleaned = false;
        updatePublicShareUI();
        updateRankingUI();

        // fill it in from Firebase Auth metadata (available for every account, whenever it was
        // created), so it shows up both on the user account and in the admin panel
        const authCreatedAt = (currentUser.metadata && currentUser.metadata.creationTime) ? new Date(currentUser.metadata.creationTime).toISOString() : null;
        myRegisteredAt = (doc.exists && doc.data().registeredAt) ? doc.data().registeredAt : authCreatedAt;
        updateAccountMetaUI();
        if (doc.exists && !doc.data().registeredAt && authCreatedAt) {
            db.collection('users').doc(currentUser.uid).set({ registeredAt: authCreatedAt }, { merge: true }).catch(() => {});
        }
        // the nickname record keeps only the account id; an e-mail address stored there by an
        // older version is removed (or the record is created if it is missing)
        if (userProfile.nickname) claimNickname(userProfile.nickname, uid).catch(() => {});

        // the registration country is no longer collected (v1.8.11); drop any value stored earlier
        if (doc.exists && doc.data().regCountry) {
            db.collection('users').doc(currentUser.uid).update({ regCountry: firebase.firestore.FieldValue.delete() }).catch(() => {});
        }

        // a library kept in this browser by an older version is added to the account once (below, like any other change)
        let guest = [];
        try { guest = JSON.parse(localStorage.getItem('guestGames') || '[]'); } catch (e) {}
        const seen = new Set(cloudGames.map(g => g.name + '|' + g.date + '|' + g.price));
        guest = (Array.isArray(guest) ? guest : []).filter(g => g && g.name && !seen.has(g.name + '|' + g.date + '|' + g.price));

        ensureGameIds(cloudGames);
        ensureGoalIds(wishGoals);
        // the theme was switched while the library was loading: that is the newer choice
        const themeSwitched = themePickedAt > loadStartedAt && userProfile.theme !== currentTheme();
        syncBase = takeSnapshot(cloudGames, wishGoals, userProfile);
        if (themeSwitched) userProfile.theme = currentTheme();
        games = cloudGames;
        restorePendingBackup();
        if (guest.length) { games.push(...guest); persistData(); }      // kept in the backup of unsaved changes until it is in the account
        try { localStorage.removeItem('guestGames'); localStorage.removeItem('guestWishGoals'); } catch (e) {}
        showOfflineBar(null);
        setBadge('success', 'syncCloud');
        document.body.classList.remove('lib-failed');
        libraryReady = true;
        applyProfile();
        updateUserChip();
        updateAuthUI();
        if (carryYearCardSeen() || themeSwitched) writeProfile();
        writeOfflineCopy();
    } catch (e) {
        console.error(e);
        setBadge('error', 'syncErr');
        if (!showOfflineCopy()) showLibraryError(true);
    } finally {
        libraryLoading = false;
    }
    setLibraryLoading(false);
    renderTable();
    renderGoals();
    updateLeaderboardEntry();
    syncSharedLibrary();
}

// ---------------------------------------------------------------------------
// Saving to the cloud, safely.
//  - every game has an id, so changes made on two devices can be merged instead of one
//    device overwriting the other (three-way merge against the last synced state)
//  - a save that fails is kept (in this browser too) and retried; leaving the page warns you
//  - when you come back to a tab, changes from your other device are picked up
// ---------------------------------------------------------------------------
let syncBase = null;          // snapshot of what the cloud held at the last successful sync
let pendingSave = false;      // local changes that are not in the cloud yet
let saving = false, saveQueued = false, localRev = 0, saveRetryTimer = null, saveRetries = 0, lastCloudCheck = 0;
// The save under way: the list as it was here (sent) and as it was written to the cloud (written; the two differ when
// changes from another device were merged in). The cloud may hold it already, even if no answer came back.
let lastSent = null;

function newId(kind) { return kind + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function newGameId() { return newId('g'); }

// ids for libraries saved before ids existed: derived from the game itself, so two devices agree
function ensureGameIds(list) {
    const seen = {};
    list.forEach(g => {
        if (g) delete g.__flash;      // older versions saved this mark, and the game stayed highlighted for good
        if (!g || g.id) return;
        const k = titleHash([g.name, g.date, g.price, g.currency, g.source].join('|'));
        seen[k] = (seen[k] || 0) + 1;
        g.id = 'l' + k + '-' + seen[k];
    });
}

// savings goals get ids the same way, so goals added on two devices are merged too
function ensureGoalIds(list) {
    const seen = {};
    list.forEach(g => {
        if (!g || g.id) return;
        const k = titleHash([g.name, g.targetAmount, g.currency].join('|'));
        seen[k] = (seen[k] || 0) + 1;
        g.id = 'w' + k + '-' + seen[k];
    });
}
function titleHash(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
}

function gameSig(g) { return JSON.stringify(Object.keys(g).sort().map(k => [k, g[k]])); }
function gamesSig(list) { return JSON.stringify(list.map(gameSig)); }
function takeSnapshot(g, w, p) { return JSON.parse(JSON.stringify({ games: g, wishGoals: w, profile: p })); }
// did this earlier save reach the cloud?
function hasArrived(save, remoteGames, remoteGoals) {
    const w = save && (save.written || save.sent);
    return !!w && Array.isArray(w.games) && Array.isArray(w.wishGoals) && gamesSig(w.games) === gamesSig(remoteGames) && gamesSig(w.wishGoals) === gamesSig(remoteGoals);
}

// base = state at last sync, local = what this device has now, remote = what the cloud has now
function mergeGames(base, local, remote) {
    const idx = (arr) => { const m = new Map(); arr.forEach(g => { if (g && g.id) m.set(g.id, g); }); return m; };
    const B = idx(base), L = idx(local), Rm = idx(remote);
    const out = [];
    remote.forEach(r => {
        if (!L.has(r.id)) {
            // not on this device: either we deleted it or it is new from the other device
            if (B.has(r.id) && gameSig(B.get(r.id)) === gameSig(r)) return;   // deleted here, untouched there: stays deleted
            out.push(r); return;                                               // new there, or edited there after we deleted: keep
        }
        const l = L.get(r.id);
        if (!B.has(r.id)) { out.push(l); return; }
        out.push(gameSig(B.get(r.id)) !== gameSig(l) ? l : r);                 // edited here wins, otherwise take the cloud copy
    });
    local.forEach(l => {
        if (!l.id || Rm.has(l.id)) return;
        if (B.has(l.id) && gameSig(B.get(l.id)) === gameSig(l)) return;        // deleted on the other device, untouched here
        out.push(l);                                                           // new here, or edited here after the other device deleted it
    });
    return out;
}

function pendingKey() { return currentUser ? 'bwPending:' + currentUser.uid : null; }
function writePendingBackup() {
    const k = pendingKey();
    if (!k || !syncBase) return;
    const data = { ts: Date.now(), base: syncBase, games, wishGoals, profile: userProfile };
    const same = lastSent && gamesSig(lastSent.sent.games) === gamesSig(lastSent.written.games) && gamesSig(lastSent.sent.wishGoals) === gamesSig(lastSent.written.wishGoals);
    try { localStorage.setItem(k, JSON.stringify(lastSent ? Object.assign({ save: same ? { sent: lastSent.sent } : lastSent }, data) : data)); }
    catch (e) { try { localStorage.setItem(k, JSON.stringify(data)); } catch (e2) {} }      // no room: the changes themselves matter most
}
function clearPendingBackup() { const k = pendingKey(); if (k) { try { localStorage.removeItem(k); } catch (e) {} } }

// unsaved changes from an earlier visit (tab closed or offline) are merged back in after login
function restorePendingBackup() {
    const k = pendingKey();
    if (!k) return;
    let b = null;
    try { b = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {}
    if (!b || !b.base || !Array.isArray(b.games)) { clearPendingBackup(); return; }
    ensureGameIds(b.games);
    const goals = Array.isArray(b.wishGoals) ? b.wishGoals : [];
    ensureGoalIds(goals); if (Array.isArray(b.base.wishGoals)) ensureGoalIds(b.base.wishGoals);
    // the page may have been closed while a save was under way that did reach the account
    const base = hasArrived(b.save, games, wishGoals) ? b.save.sent : b.base;
    const baseGames = base.games || [], baseGoals = Array.isArray(base.wishGoals) ? base.wishGoals : [];
    const goalsChanged = gamesSig(goals) !== gamesSig(baseGoals);
    const changed = gamesSig(b.games) !== gamesSig(baseGames) || goalsChanged ||
        gameSig(b.profile || {}) !== gameSig(b.base.profile || {});
    if (!changed) { clearPendingBackup(); return; }
    const merged = gamesSig(games) === gamesSig(baseGames) ? b.games : mergeGames(baseGames, b.games, games);
    games.splice(0, games.length, ...merged);
    if (goalsChanged) wishGoals = mergeGames(baseGoals, goals, wishGoals);
    if (b.profile && gameSig(b.profile) !== gameSig(b.base.profile || {})) userProfile = b.profile;
    pendingSave = true;
    setTimeout(() => { showToastText(t('syncRestored')); persistData(); }, 400);
}

function scheduleSaveRetry() {
    clearTimeout(saveRetryTimer);
    if (saveRetries >= 6) return;
    const wait = Math.min(120000, 8000 * Math.pow(2, saveRetries));
    saveRetries++;
    saveRetryTimer = setTimeout(() => { if (pendingSave && !saving) persistData(); }, wait);
}

async function persistData() {
    if (!(currentUser && db) || closingAccount) {
        return;
    }
    if (libraryBlocked()) return;
    ensureGameIds(games);
    ensureGoalIds(wishGoals);
    localRev++;
    pendingSave = true;
    writePendingBackup();
    if (saving) { saveQueued = true; return; }
    saving = true;
    try {
        do {
            saveQueued = false;
            await saveToCloudOnce();
        } while (saveQueued);
    } finally {
        saving = false;
    }
}

// The cloud holds what a save wrote. Changes from the other device come into the list here, and what was
// edited on this device since the list was sent stays on top of them. Returns true when something came in.
function settleSave({ sent, written }) {
    const goalsMerged = gamesSig(written.wishGoals) !== gamesSig(sent.wishGoals), merged = gamesSig(written.games) !== gamesSig(sent.games);
    if (goalsMerged) { wishGoals = takeSnapshot(mergeGames(sent.wishGoals, wishGoals, written.wishGoals)).games; renderGoals(); }
    if (merged) {
        const editId = editingIndex > -1 && games[editingIndex] ? games[editingIndex].id : null;
        games.splice(0, games.length, ...takeSnapshot(mergeGames(sent.games, games, written.games)).games);
        selectedGames.clear();
        // the game open in the form keeps what was typed, unless it is gone from the list
        if (editingIndex > -1) { editingIndex = games.findIndex(g => g.id === editId); if (editingIndex < 0) cancelEdit(); }
        renderTable();
    }
    syncBase = written;
    lastSent = null;
    return merged || goalsMerged;
}

async function saveToCloudOnce() {
    // Logging out empties the list on this device. A save still under way must not send that empty list:
    // it stops, and the changes kept in this browser are merged in at the next login.
    if (!currentUser || !syncBase) return;
    const startSwitches = switchRev, uid = currentUser.uid;
    const sameSession = () => !!(currentUser && currentUser.uid === uid && syncBase && !closingAccount);
    let merged = false;
    setBadge('loading', 'syncSyncing');
    try {
        const ref = db.collection('users').doc(uid);
        const result = await db.runTransaction(async (tx) => {
            const snap = await tx.get(ref);
            if (!sameSession()) throw { code: 'session-ended' };
            const remote = snap.exists ? snap.data() : {};
            const remoteGames = Array.isArray(remote.games) ? remote.games : [];
            const remoteGoals = Array.isArray(remote.wishGoals) ? remote.wishGoals : [];
            ensureGameIds(remoteGames);
            ensureGoalIds(remoteGoals);
            // an earlier try did reach the cloud, only its answer was lost: go on from there
            if (hasArrived(lastSent, remoteGames, remoteGoals)) merged = settleSave(lastSent) || merged;
            const withRemote = (base, local, remoteList) => gamesSig(remoteList) === gamesSig(base) ? local : mergeGames(base, local, remoteList);
            const sent = takeSnapshot(games, wishGoals, userProfile), rev = localRev;
            const written = takeSnapshot(withRemote(syncBase.games, sent.games, remoteGames), withRemote(syncBase.wishGoals, sent.wishGoals, remoteGoals), sent.profile);
            const payload = { games: written.games };
            if (gamesSig(written.wishGoals) !== gamesSig(remoteGoals)) payload.wishGoals = written.wishGoals;
            if (gameSig(sent.profile) !== gameSig(syncBase.profile)) payload.profile = sent.profile;
            lastSent = { sent, written };
            writePendingBackup();
            tx.set(ref, payload, { merge: true });
            return { save: lastSent, rev, remote };
        });
        if (!sameSession()) return;
        const newer = localRev !== result.rev;
        if (startSwitches === switchRev) applyRemoteSwitches(result.remote);
        merged = settleSave(result.save) || merged;
        saveRetries = 0; clearTimeout(saveRetryTimer);
        if (newer) {
            // edited again while saving: save once more, from the state the cloud holds now
            if (merged) showToastText(t('syncMerged'));
            writePendingBackup();
            saveQueued = true;
            return;
        }
        if (merged) showToastText(t('syncMerged'));
        else showSavedToast();
        pendingSave = false;
        clearPendingBackup();
        writeOfflineCopy();
        setBadge('success', 'syncCloud');
        updateLeaderboardEntry();
        syncSharedLibrary();
    } catch (e) {
        if (!sameSession()) return;
        console.warn('save failed', e && e.code);
        setBadge('error', 'syncErr');
        showToastText(t('savePending'));
        scheduleSaveRetry();
    }
}

// The public link and the ranking can be switched off on another device. This one must notice,
// or its next save would publish the library again.
let switchRev = 0;      // goes up when a switch is flipped here
let closingAccount = false;      // the account is being deleted: nothing may write its records again
function applyRemoteSwitches(data) {
    const share = data.publicShare === true, rank = data.rankingOptIn === true;
    if (share !== publicShareEnabled) { publicShareEnabled = share; lastSharedSig = ''; updatePublicShareUI(); }
    if (rank !== rankingOptIn) { rankingOptIn = rank; rankingCleaned = false; updateRankingUI(); }
}

// picking up changes made on another device when you come back to this tab
async function refreshFromCloud() {
    if (!currentUser || !db || !syncBase || saving || pendingSave || editingIndex > -1) return;
    if (Date.now() - lastCloudCheck < 30000) return;
    lastCloudCheck = Date.now();
    try {
        const uid = currentUser.uid, startSwitches = switchRev, startRev = localRev;
        const doc = await db.collection('users').doc(uid).get({ source: 'server' });
        if (!currentUser || currentUser.uid !== uid || !syncBase) return;
        // a save made while this answer was on its way is newer than the answer
        if (!doc.exists || localRev !== startRev || saving || pendingSave || editingIndex > -1) return;
        if (startSwitches === switchRev) applyRemoteSwitches(doc.data());
        const remoteGames = Array.isArray(doc.data().games) ? doc.data().games : [];
        ensureGameIds(remoteGames);
        if (gamesSig(games) !== gamesSig(syncBase.games)) return;                 // unsaved local changes: the next save merges
        if (gamesSig(wishGoals) !== gamesSig(syncBase.wishGoals)) return;
        // profile changed on the other device (nickname, currencies, theme) and untouched here
        const remoteProfile = Object.assign({}, userProfile, doc.data().profile);
        if (gameSig(userProfile) === gameSig(syncBase.profile) && gameSig(remoteProfile) !== gameSig(userProfile)) {
            userProfile = remoteProfile;
            syncBase.profile = JSON.parse(JSON.stringify(userProfile));
            applyProfile(); updateUserChip();
            renderYearCard(); renderOnThisDay();
        }
        const remoteGoals = Array.isArray(doc.data().wishGoals) ? doc.data().wishGoals : [];
        ensureGoalIds(remoteGoals);
        const gamesNew = gamesSig(remoteGames) !== gamesSig(syncBase.games);
        const goalsNew = gamesSig(remoteGoals) !== gamesSig(syncBase.wishGoals || []);
        if (!gamesNew && !goalsNew) return;                                        // nothing new
        games.splice(0, games.length, ...remoteGames);
        wishGoals = remoteGoals;
        syncBase = takeSnapshot(games, wishGoals, userProfile);
        selectedGames.clear();
        writeOfflineCopy();
        renderTable(); renderGoals();
        showToastText(t('syncRefreshed'));
    } catch (e) { /* stay quiet, the next save merges anyway */ }
}
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (currentUser && !syncBase) retryLoadCloudData();
    else if (pendingSave && !saving && currentUser && db) { saveRetries = 0; persistData(); }   // the automatic retries may have run out
    else refreshFromCloud();
    // an installed app can stay open overnight: "this month", "on this day" and the like start again
    if (shownDay && shownDay !== todayLocal()) renderTable();
});
window.addEventListener('online', () => { if (currentUser && !syncBase) retryLoadCloudData(); });
window.addEventListener('online', () => { if (pendingSave && !saving && currentUser && db) { saveRetries = 0; persistData(); } });
window.addEventListener('beforeunload', (e) => { if (pendingSave && currentUser) { e.preventDefault(); e.returnValue = ''; } });

let authMode = 'login';
let authFormShownAt = 0;

function setAuthMode(mode, silent) {
    authMode = mode;
    if ($('authPass') && $('authPass').type === 'text') toggleAuthPeek();
    document.querySelectorAll('.auth-tab').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    $('passGroup').style.display = (mode === 'reset') ? 'none' : '';
    $('authPass').required = (mode !== 'reset');
    $('rememberGroup').style.display = (mode === 'login') ? '' : 'none';
    if ($('nicknameGroup')) $('nicknameGroup').style.display = (mode === 'register') ? '' : 'none';
    if ($('regConsentGroup')) $('regConsentGroup').style.display = (mode === 'register') ? '' : 'none';
    if ($('regPassHint')) $('regPassHint').style.display = (mode === 'register') ? 'block' : 'none';
    if ($('authNickname')) $('authNickname').required = (mode === 'register');
    if ($('authEmailLabel')) $('authEmailLabel').textContent = t('email');
    if ($('authEmail')) $('authEmail').type = (mode === 'login') ? 'text' : 'email';
    const btnSpan = $('authSubmitBtn').querySelector('span');
    btnSpan.textContent = mode === 'login' ? t('loginBtn') : mode === 'register' ? t('registerBtn') : t('resetBtn');
    if (!silent) hideAuthMsg();
    if (mode === 'register') authFormShownAt = Date.now();
    const box = $('authBox');
    if (box) {
        box.dataset.mode = mode;
        const copy = {
            login: ['Log in', 'Enter the e-mail you registered with.', 'Create account'],
            register: ['Create account', 'Free. Your library syncs across your devices.', 'Log in'],
            reset: ['Reset password', 'Enter your e-mail and we will send you a link.', 'Back to log in']
        }[mode];
        $('authTitle').textContent = copy[0];
        $('authSub').textContent = copy[1];
        $('authSwitch').textContent = copy[2];
    }
}

function authSwitch() { setAuthMode(authMode === 'login' ? 'register' : 'login'); }

function toggleAuthPeek() {
    const input = $('authPass'), btn = $('authPeek');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.textContent = show ? 'Hide' : 'Show';
    btn.setAttribute('aria-pressed', String(show));
    btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
}

function showAuthMsg(key, type) {
    const el = $('authMsg');
    el.textContent = t(key);
    el.className = 'auth-msg show ' + type;
}
function hideAuthMsg() { $('authMsg').className = 'auth-msg'; }

function mapAuthError(code) {
    switch (code) {
        case 'auth/invalid-credential':
        case 'auth/invalid-login-credentials':
        case 'auth/wrong-password': return 'authErrInvalid';
        case 'auth/invalid-email': return 'authErrEmailBad';
        case 'auth/too-many-requests': return 'authErrTooMany';
        case 'auth/network-request-failed':
        case 'unavailable': return 'authErrNetwork';
        case 'auth/email-already-in-use': return 'authErrInUse';
        case 'auth/weak-password': return 'authErrWeak';
        case 'auth/user-not-found': return 'authErrNoUser';
        default: return 'authErrGeneric';
    }
}

$('authForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    hideAuthMsg();
    if (!firebaseReady) { showAuthMsg('firebaseNotConfigured', 'error'); return; }

    const rawInput = $('authEmail').value.trim();
    const pass = $('authPass').value;

    try {
        if (authMode === 'login') {
            const email = rawInput;
            if (!email.includes('@')) { showAuthMsg('authErrEmailOnly', 'error'); return; }
            const remember = $('rememberMe').checked;
            localStorage.setItem('rememberMe', remember ? '1' : '0');
            await auth.setPersistence(remember ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION);
            await auth.signInWithEmailAndPassword(email, pass);
            showToast('loginOk');
            showView('home');
        } else if (authMode === 'register') {
            if ($('authWebsite') && $('authWebsite').value.trim()) {
                showToast('registerCheckEmail');
                showView('home');
                this.reset();
                return;
            }
            if (authFormShownAt && (Date.now() - authFormShownAt) < 1500) {
                showAuthMsg('authErrTooFast', 'error');
                return;
            }
            const lastReg = Math.max(parseInt(localStorage.getItem('lastRegisterAttempt') || '0', 10), registerAttemptAt);
            if (lastReg && (Date.now() - lastReg) < 60000) {
                showAuthMsg('authErrTooSoon', 'error');
                return;
            }

            if (!$('regConsent') || !$('regConsent').checked) { showAuthMsg('authErrConsent', 'error'); return; }
            if (pass.length < 8) { showAuthMsg('authErrWeak', 'error'); return; }
            const email = rawInput;
            const nick = $('authNickname') ? $('authNickname').value.trim().slice(0, 32) : '';
            if (!nick) { showAuthMsg('authErrNicknameRequired', 'error'); return; }
            if (isBadNickname(nick)) { showAuthMsg('authErrNickname', 'error'); return; }
            if (db) {
                if (await nicknameTaken(nick)) { showAuthMsg('authErrNicknameTaken', 'error'); return; }
            }
            registerAttemptAt = Date.now();
            localStorage.setItem('lastRegisterAttempt', String(Date.now()));
            const credU = await auth.createUserWithEmailAndPassword(email, pass);
            // signing up also starts loading the (still empty) account, which resets the profile: so the nickname is passed on its own
            const newProfile = { nickname: nick, currency: '', theme: '' };
            try { await credU.user.updateProfile({ displayName: nick }); } catch (e) {}
            try { await credU.user.sendEmailVerification(); } catch (e) {}
            try {
                if (db) {
                    const userDoc = { profile: newProfile, registeredAt: new Date().toISOString(), termsAcceptedAt: new Date().toISOString(), termsVersion: '2026-11-16' };
                    await db.collection('users').doc(credU.user.uid).set(userDoc, { merge: true });
                    await claimNickname(nick, credU.user.uid);
                    userMeta = { registeredAt: userDoc.registeredAt, termsAcceptedAt: userDoc.termsAcceptedAt, termsVersion: userDoc.termsVersion };
                }
            } catch (e) {
                console.warn(e);
                showToastText('Account created, but your nickname could not be saved. Set it again in your profile.');
            }
            userProfile.nickname = nick;
            if (syncBase) syncBase.profile = JSON.parse(JSON.stringify(userProfile));
            if ($('profNickname')) $('profNickname').value = nick;
            updateUserChip(); updateAuthUI(); renderStoredSummary();
            hideAuthMsg();
            showToast('registerCheckEmail');
            showView('home');
        } else {
            await auth.sendPasswordResetEmail(rawInput);
            showAuthMsg('resetSent', 'ok');
        }
        this.reset();
    } catch (err) {
        console.warn(err.code);
        if (authMode === 'register' && err.code !== 'auth/too-many-requests') { registerAttemptAt = 0; localStorage.removeItem('lastRegisterAttempt'); }
        showAuthMsg(mapAuthError(err.code), 'error');
    }
});

async function doLogout() {
    if (auth) await auth.signOut();
    showToast('logoutOk');
}

function toggleChangePassword(force) {
    const panel = $('changePasswordPanel');
    const show = (force !== undefined) ? force : (panel.style.display === 'none');
    panel.style.display = show ? 'block' : 'none';
    if (!show) {
        $('changePasswordForm').reset();
        $('changePasswordMsg').className = 'auth-msg';
    }
}

const changePasswordForm = $('changePasswordForm');
changePasswordForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const msgEl = $('changePasswordMsg');
    msgEl.className = 'auth-msg';

    if (!firebaseReady || !currentUser) {
        msgEl.textContent = t('firebaseNotConfigured');
        msgEl.className = 'auth-msg show error';
        return;
    }

    const currentPass = $('currentPassword').value;
    const newPass = $('newPassword').value;
    const confirmPass = $('newPasswordConfirm').value;

    if (newPass !== confirmPass) {
        msgEl.textContent = t('passwordMismatch');
        msgEl.className = 'auth-msg show error';
        return;
    }
    if (newPass.length < 8) {
        msgEl.textContent = t('authErrWeak');
        msgEl.className = 'auth-msg show error';
        return;
    }

    try {
        const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, currentPass);
        await currentUser.reauthenticateWithCredential(cred);
        await currentUser.updatePassword(newPass);
        msgEl.textContent = t('passwordChanged');
        msgEl.className = 'auth-msg show ok';
        changePasswordForm.reset();
        showToast('passwordChanged');
    } catch (err) {
        console.warn(err.code);
        const code = mapAuthError(err.code);
        msgEl.textContent = t(code === 'authErrInvalid' ? 'authErrCurrentPass' : code);
        msgEl.className = 'auth-msg show error';
    }
});

function updateUserChip() {
    const chip = $('userChip');
    const txt = $('userChipText');
    const quickLogout = $('quickLogoutBtn');
    document.body.classList.remove('auth-pending');
    document.body.classList.toggle('signed-out', !currentUser);
    if (currentUser) {
        chip.classList.add('logged');
        txt.textContent = (userProfile && userProfile.nickname) || currentUser.email;
        chip.title = currentUser.email;
        quickLogout.style.display = 'flex';
        quickLogout.title = t('logoutBtn');
    } else {
        txt.textContent = '';
        chip.title = '';
        quickLogout.style.display = 'none';
        toggleAcctMenu(false);
    }
    syncAcctUI();
}
setTimeout(() => document.body.classList.remove('auth-pending'), 4000);
// if the login check never answers (blocked script, no network), fall back to the normal page
setTimeout(() => document.documentElement.classList.remove('auth-hint'), 8000);

// ---- account menu in the top bar (narrow screens) ----
const ACCT_STATE_TEXT = { success: 'Synced to cloud', loading: 'Syncing', error: 'Sync error', offline: 'Not synced' };
function syncAcctUI() {
    const btn = $('acctBtn');
    if (!btn) return;
    const name = currentUser ? ((userProfile && userProfile.nickname) || currentUser.email || '') : '';
    const initial = (name.trim().charAt(0) || '?').toUpperCase();
    $('acctInitial').textContent = initial;
    $('acctAvatar').textContent = initial;
    $('acctName').textContent = name;
    btn.dataset.state = lastBadgeState;
    const st = $('acctState');
    st.dataset.state = lastBadgeState;
    st.textContent = ACCT_STATE_TEXT[lastBadgeState] || '';
    btn.setAttribute('aria-label', 'Account menu' + (name ? ': ' + name : '') + ', ' + (ACCT_STATE_TEXT[lastBadgeState] || '').toLowerCase());
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    $('acctThemeDark').setAttribute('aria-pressed', String(!light));
    $('acctThemeLight').setAttribute('aria-pressed', String(light));
}
function toggleAcctMenu(force) {
    const menu = $('acctMenu'), btn = $('acctBtn');
    if (!menu) return;
    const show = (force !== undefined) ? force : menu.hidden;
    if (show && !currentUser) return;
    menu.hidden = !show;
    btn.setAttribute('aria-expanded', String(show));
    if (show) { syncAcctUI(); const first = menu.querySelector('button'); if (first) first.focus(); }
}
function acctGo(view) { toggleAcctMenu(false); showView(view); }
function acctLogout() { toggleAcctMenu(false); doLogout(); }
function setThemeChoice(theme) {
    if ((document.documentElement.getAttribute('data-theme') === 'light') !== (theme === 'light')) toggleTheme();
    syncAcctUI();
}
document.addEventListener('click', (e) => {
    const menu = $('acctMenu');
    if (menu && !menu.hidden && !menu.contains(e.target) && !$('acctBtn').contains(e.target)) toggleAcctMenu(false);
});
document.addEventListener('keydown', (e) => {
    const menu = $('acctMenu');
    if (e.key === 'Escape' && menu && !menu.hidden) { toggleAcctMenu(false); $('acctBtn').focus(); }
});
document.addEventListener('focusin', (e) => {
    const menu = $('acctMenu');
    if (menu && !menu.hidden && !menu.contains(e.target) && !$('acctBtn').contains(e.target)) toggleAcctMenu(false);
});
window.addEventListener('resize', () => { if (window.innerWidth >= 860) toggleAcctMenu(false); });

function updateAuthUI() {
    const logged = !!currentUser;
    $('authForms').style.display = logged ? 'none' : 'block';
    $('authTabs').style.display = logged ? 'none' : 'flex';
    $('loggedInPanel').style.display = logged ? 'flex' : 'none';
    if (logged) $('loggedEmail').textContent = (userProfile && userProfile.nickname) || currentUser.email;
    if ($('accVerifyBanner')) {
        const verified = logged && (currentUser.emailVerified || currentUser.providerData.some(p => p.providerId !== 'password'));
        $('accVerifyBanner').style.display = (logged && !verified) ? 'block' : 'none';
    }
    const navLabel = $('navAuthLabel'), navIcon = $('navAuthIcon');
    if (navLabel) navLabel.textContent = logged ? t('navAccount') : t('navAuth');
    if (navIcon) navIcon.className = logged ? 'fa-solid fa-user-gear' : 'fa-solid fa-right-to-bracket';
    updateHomeGate();
    const libWrap = $('navLibraryWrap');
    if (libWrap) libWrap.style.display = logged ? '' : 'none';
    if (!logged && (onSpending() || ['shelf', 'achievements', 'roulette', 'ranking', 'yearreview', 'goals', 'admin'].some(v => $('view-' + v) && $('view-' + v).classList.contains('active')))) showView('home');
    const navSteam = $('navSteamBtn');
    if (navSteam) navSteam.style.display = logged ? '' : 'none';
    const navRanking = $('navRankingBtn');
    if (navRanking) navRanking.style.display = logged ? '' : 'none';
    const navYearReview = $('navYearReviewBtn');
    if (navYearReview) navYearReview.style.display = logged ? '' : 'none';
    const navGoals = $('navGoalsBtn');
    if (navGoals) navGoals.style.display = logged ? '' : 'none';
    const acctAdmin = $('acctAdminRow');
    if (acctAdmin) acctAdmin.hidden = !isAdmin();
}

if (firebaseReady) {
    let lastUid = null;
    auth.onAuthStateChanged(user => {
        // another account without logging out first: nothing of the previous library may be saved into it
        if (user && lastUid && lastUid !== user.uid) clearSessionData();
        lastUid = user ? user.uid : null;
        currentUser = user;
        try {
            if (user && localStorage.getItem('rememberMe') !== '0') localStorage.setItem('bwSignedIn', '1');
            else localStorage.removeItem('bwSignedIn');
        } catch (e) {}
        updateUserChip();
        updateAuthUI();
        if (user) setLibraryLoading(true);
        document.documentElement.classList.remove('auth-hint');
        if (user) Promise.resolve(loadCloudData()).then(() => applyDeepLink(true));
        else { removeOfflineCopies(); clearSessionData(); applyDeepLink(false); }
    });
} else {
    document.addEventListener('DOMContentLoaded', () => applyDeepLink(false));
}

// links like /?view=faq or /?action=add (also used by the app shortcuts in the installed app)
const DEEP_PUBLIC_VIEWS = ['faq', 'privacy', 'terms', 'rates', 'feedback'];
const DEEP_PRIVATE_VIEWS = ['shelf', 'achievements', 'roulette', 'goals', 'ranking', 'yearreview'];
let deepLinkDone = false;
function applyDeepLink(loggedIn) {
    if (deepLinkDone) return;
    let q;
    try { q = new URLSearchParams(location.search); } catch (e) { return; }
    const view = q.get('view'), action = q.get('action');
    if (!view && !action) { deepLinkDone = true; return; }
    if (view === 'changelog') { location.replace('/changelog/'); return; }
    if (view && DEEP_PUBLIC_VIEWS.includes(view)) { showView(view); deepLinkDone = true; }
    else if (loggedIn) {
        if (view && DEEP_PRIVATE_VIEWS.includes(view)) showView(view);
        else if (action === 'add') {
            showView('home');
            toggleAddForm(true);
            setTimeout(() => { const n = $('gameName'); if (n) { n.scrollIntoView({ block: 'center' }); n.focus({ preventScroll: true }); } }, 150);
        }
        deepLinkDone = true;
    } else if (action || view) { deepLinkDone = true; }   // needs a login: show the normal landing page
    if (deepLinkDone) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
}

function toggleNavGroup(key, forceState) {
    const group = $('navGroup-' + key);
    const chevron = $('navGroupChevron-' + key);
    const btn = chevron ? chevron.closest('.nav-section-toggle') : null;
    if (!group) return;
    const expanded = (forceState !== undefined) ? forceState : group.classList.contains('collapsed');
    group.classList.toggle('collapsed', !expanded);
    if (btn) btn.setAttribute('aria-expanded', String(expanded));
    localStorage.setItem('navGroupExpanded_' + key, expanded ? '1' : '0');
    // only toggle that when it's a real click (forceState undefined), not during initial page-load setup
    if (forceState === undefined) {
        const wrap = btn ? btn.closest('.nav-dropdown') : null;
        if (wrap) {
            document.querySelectorAll('.nav-dropdown.dropdown-open').forEach(d => { if (d !== wrap) d.classList.remove('dropdown-open'); });
            wrap.classList.toggle('dropdown-open');
        }
    }
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown.dropdown-open').forEach(d => d.classList.remove('dropdown-open'));
    }
});

function initNavGroups() {
    ['library', 'tools'].forEach(key => {
        const saved = localStorage.getItem('navGroupExpanded_' + key);
        const expanded = saved === null ? true : saved === '1'; // expanded by default on the first visit
        toggleNavGroup(key, expanded);
    });
}
initNavGroups();

const form = $('addGameForm');
form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (libraryBlocked()) return;      // what was typed stays in the form
    const noPrice = $('gamePrice').value.trim() === '' && !$('gamePrice').required;
    const price = noPrice ? null : parseFloat($('gamePrice').value);
    if (!noPrice && (isNaN(price) || price < 0)) return;
    const currency = $('gameCurrency').value;
    const nameVal = $('gameName').value.trim();
    if (isSuspiciousGameName(nameVal)) { showToast('suspiciousName'); return; }
    const before = editingIndex > -1 ? games[editingIndex] : null;
    const samePrice = !!before && hasPrice(before) && Number(before.price) === price && before.currency === currency;
    if (!samePrice && isPriceTooHigh(price, currency)) { showToast('priceTooHigh'); return; }
    if (editingIndex === -1 && findDuplicateIndex(nameVal, -1) > -1) {
        if (!confirm(t('confirmDuplicate'))) return;
    }

    const gameData = {
        name: nameVal,
        price: price,
        currency: currency,
        source: $('gameSource').value,
        date: $('purchaseDate').value,
        status: $('gameStatus').value || null,
        ownership: $('gameOwnership').value || 'digital',
        priceChf: price * (rates[currency] || 1),
        id: newGameId()
    };

    if (editingIndex > -1) {
        const prev = games[editingIndex];
        gameData.id = prev.id || gameData.id;
        // same price and currency: keep the value from the day it was bought instead of re-pricing it at today's rate
        if (samePrice && Number(prev.priceChf) > 0) gameData.priceChf = Number(prev.priceChf);
        games[editingIndex] = Object.assign({}, prev, gameData);
        renderTable();
        finishEdit();
        persistData();
        return;
    } else {
        if (games.length >= MAX_GAMES) { showToast('libraryFull'); return; }
        games.push(gameData);
        flashNewGames([gameData]);
    }
    renderTable();
    form.reset();
    applyGameFormDefaults();
    persistData();
});

// welcome page for a new, empty library: greets the user by nickname when there is one
function renderFirstRunHello() {
    const el = $('firstRunHello');
    if (!el) return;
    const nick = (typeof userProfile !== 'undefined' && userProfile && userProfile.nickname) || '';
    el.textContent = nick ? `Welcome to Backlog Wallet, ${nick}` : 'Welcome to Backlog Wallet';
}

// first-run buttons: open the add form on the right part
function firstRunStart(mode) {
    toggleAddForm(true);
    if (mode === 'steam') { openSteamImport(); return; }
    else if (mode === 'paste') { if (typeof toggleSmartImport === 'function') toggleSmartImport(true); setTimeout(() => { const ta = $('smartImportTextarea'); if (ta) ta.focus(); }, 160); }
    else setTimeout(() => { const n = $('gameName'); if (n) n.focus(); }, 160);
}

let editReturn = null;      // where the list was and whether the form was open, to go back there after editing
function finishEdit() {
    const back = editReturn;
    cancelEdit();
    if (!back) return;
    if (!back.formOpen) toggleAddForm(false);
    window.scrollTo({ top: back.y, behavior: 'instant' });
}
function editGame(index) {
    if (!games[index] || libraryBlocked()) return;
    editReturn = { y: window.scrollY, formOpen: editReturn ? editReturn.formOpen : $('addFormBody').style.display !== 'none' };
    toggleAddForm(true);
    setAddMode('one');
    const addCard = document.querySelector('.add-card'); if (addCard) addCard.classList.add('editing');
    const addTitle = document.querySelector('.add-card .card-head [data-i18n="addGame"]'); if (addTitle) addTitle.textContent = 'Edit game';
    const game = games[index];
    // a game from Steam has no price or date yet: other changes to it can be saved without them
    $('gamePrice').required = hasPrice(game);
    $('purchaseDate').required = hasDate(game);
    $('gameName').value = game.name;
    $('gamePrice').value = hasPrice(game) ? game.price : '';
    $('gameCurrency').value = game.currency;
    $('gameSource').value = game.source || "Steam";
    $('purchaseDate').value = game.date;
    $('gameStatus').value = game.status || '';
    $('gameOwnership').value = game.ownership || 'digital';

    editingIndex = index;
    $('submitBtn').querySelector('span').textContent = t('saveBtn');
    $('cancelEditBtn').style.display = 'inline-flex';
    if ($('deleteEditBtn')) $('deleteEditBtn').style.display = 'inline-flex';
    const formCard = $('addFormBody').closest('.card') || $('addFormBody');
    formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('gameName').focus({ preventScroll: true });
}

function cancelEdit() {
    editingIndex = -1;
    editReturn = null;
    $('gamePrice').required = $('purchaseDate').required = true;
    const addCard = document.querySelector('.add-card'); if (addCard) addCard.classList.remove('editing');
    const addTitle = document.querySelector('.add-card .card-head [data-i18n="addGame"]'); if (addTitle) addTitle.textContent = t('addGame');
    form.reset();
    applyGameFormDefaults();
    $('submitBtn').querySelector('span').textContent = t('addBtn');
    $('submitBtn').style.backgroundColor = '';
    $('submitBtn').style.color = '';
    $('cancelEditBtn').style.display = 'none';
    if ($('deleteEditBtn')) $('deleteEditBtn').style.display = 'none';
}

// delete from the edit form (on phones the list has no trash icons); Undo in the toast brings it back
function deleteFromEdit() {
    const i = editingIndex;
    if (i < 0 || !games[i]) return;
    cancelEdit();
    toggleAddForm(false);
    deleteGame(i);
}

// a game in the list opens for editing when clicked or tapped; the checkbox, status and buttons keep their own job
document.addEventListener('click', (e) => {
    const row = e.target.closest && e.target.closest('#gameList tbody tr[data-idx]');
    if (!row) return;
    if (e.target.closest('input, button, a, select, label')) return;
    editGame(parseInt(row.dataset.idx, 10));
});

// Deleting is instant, but for a few seconds it can be undone from the toast.
let pendingUndo = null;
let undoToastTimer = null;

function showUndoToast(message, undoFn, onExpire) {
    const el = $('undoToast');
    if (!el) return;
    $('undoToastText').textContent = message;
    el.classList.add('show');
    clearTimeout(undoToastTimer);
    pendingUndo = undoFn;
    undoToastTimer = setTimeout(() => {
        el.classList.remove('show');
        pendingUndo = null;
        if (onExpire) onExpire();
    }, 10000);
}
// forget what could be undone, for example when the account changes
function dropPendingUndo() {
    clearTimeout(undoToastTimer);
    pendingUndo = null;
    deleteUndoStack = [];
    if ($('undoToast')) $('undoToast').classList.remove('show');
}

function runPendingUndo() {
    if (pendingUndo) pendingUndo();
    const el = $('undoToast');
    if (el) el.classList.remove('show');
    clearTimeout(undoToastTimer);
    pendingUndo = null;
}

// Deleting works on a stack: several deletions in a row can be undone together while the toast shows
let deleteUndoStack = [];

function deleteGames(indexes) {
    const sorted = [...new Set(indexes)].filter(i => games[i]).sort((x, y) => x - y);
    if (!sorted.length || libraryBlocked()) return;
    deleteUndoStack.push(sorted.map(i => ({ game: games[i], index: i })));
    [...sorted].reverse().forEach(i => games.splice(i, 1));
    if (sorted.includes(editingIndex)) cancelEdit();
    else if (editingIndex > -1) editingIndex -= sorted.filter(i => i < editingIndex).length;
    selectedGames.clear();
    renderTable();
    persistData();

    const n = deleteUndoStack.reduce((sum, b) => sum + b.length, 0);
    showUndoToast(n === 1 ? t('itemDeleted') : t('itemsDeleted').replace('{n}', n), () => {
        // the returning games move the others, so what is being edited or ticked is found again afterwards
        const editing = editingIndex > -1 ? games[editingIndex] : null;
        const ticked = [...selectedGames].map(i => games[i]);
        const have = new Set(games.map(g => g.id));
        for (let b = deleteUndoStack.length - 1; b >= 0; b--) {
            deleteUndoStack[b].forEach(({ game, index }) => { if (!have.has(game.id)) games.splice(Math.min(index, games.length), 0, game); });
        }
        deleteUndoStack = [];
        if (editing) editingIndex = games.indexOf(editing);
        selectedGames = new Set(ticked.map(g => games.indexOf(g)).filter(i => i > -1));
        renderTable();
        persistData();
    }, () => { deleteUndoStack = []; });
}

function deleteGame(index) { deleteGames([index]); }
function deleteSelectedGames() { deleteGames([...selectedGames]); }

// One click on the status button in a row: not set -> completed -> will play -> in progress -> not set.
// Endless / won't play (set in the edit form) jump to "completed" on the first click.
const STATUS_CYCLE = ['', 'completed', 'not_completed', 'in_progress'];
const STATUS_BUTTON = {
    '':            { icon: 'fa-regular fa-circle',       cls: 'st-none',      key: 'statusNone' },
    completed:     { icon: 'fa-solid fa-check',          cls: 'st-completed', key: 'statusCompleted' },
    not_completed: { icon: 'fa-solid fa-xmark',          cls: 'st-not',       key: 'statusNotCompleted' },
    in_progress:   { icon: 'fa-solid fa-hourglass-half', cls: 'st-progress',  key: 'statusInProgress' },
    endless:       { icon: 'fa-solid fa-infinity',       cls: 'st-endless',   key: 'statusEndless' },
    wont_play:     { icon: 'fa-solid fa-ban',            cls: 'st-wont',      key: 'statusWontPlay' }
};
function statusButtonInfo(status) {
    const s = STATUS_BUTTON[status || ''] || STATUS_BUTTON[''];
    return { icon: s.icon, cls: s.cls, label: t(s.key) };
}
function cycleStatus(index) {
    const g = games[index];
    if (!g || libraryBlocked()) return;
    const pos = STATUS_CYCLE.indexOf(g.status || '');
    const next = pos === -1 ? 'completed' : STATUS_CYCLE[(pos + 1) % STATUS_CYCLE.length];
    g.status = next || null;
    renderTable();
    persistData();
}

function toggleSelectGame(i, checked) {
    if (checked) selectedGames.add(i); else selectedGames.delete(i);
    updateBulkEditBar();
}

function toggleSelectAll(checked) {
    selectedGames.clear();
    if (checked) listVisible.forEach(({ i }) => selectedGames.add(i));   // every game that matches the filters, also those not drawn yet
    renderList();
}

function clearSelection() {
    selectedGames.clear();
    renderList();
}

function updateBulkEditBar() {
    const bar = $('bulkEditBar');
    if (!bar) return;
    const n = selectedGames.size;
    bar.style.display = n > 0 ? 'flex' : 'none';
    if ($('gameList')) $('gameList').classList.toggle('has-selection', n > 0);   // checkboxes stay visible while picking
    const countEl = $('bulkSelectedCount');
    if (countEl) countEl.textContent = t('bulkBarSelected').replace('{n}', n);
    const selectAllCb = $('selectAllCb');
    const allSelected = listVisible.length > 0 && listVisible.every(({ i }) => selectedGames.has(i));
    if (selectAllCb) selectAllCb.checked = allSelected;
    const selectAllCbTools = $('selectAllCbTools');
    if (selectAllCbTools) selectAllCbTools.checked = allSelected;
}

function applyBulkEdit() {
    if (selectedGames.size === 0) { showToastText(t('bulkNoSelection')); return; }
    const newOwnership = $('bulkOwnershipSelect').value;
    const newSource = $('bulkSourceSelect').value;
    const newStatus = $('bulkStatusSelect') ? $('bulkStatusSelect').value : '';
    if (!newOwnership && !newSource && !newStatus) { showToastText(t('bulkNoSelection')); return; }
    if (libraryBlocked()) return;
    let updated = 0;
    selectedGames.forEach(i => {
        if (!games[i]) return;
        if (newOwnership) games[i].ownership = newOwnership;
        if (newSource) games[i].source = newSource;
        if (newStatus) games[i].status = (newStatus === '__clear__') ? null : newStatus;
        updated++;
    });
    selectedGames.clear();
    $('bulkOwnershipSelect').value = '';
    $('bulkSourceSelect').value = '';
    if ($('bulkStatusSelect')) $('bulkStatusSelect').value = '';
    renderTable();
    persistData();
    showToastText(t('bulkApplied').replace('{n}', updated));
}

function toggleAddForm(force) {
    const body = $('addFormBody');
    const show = (force !== undefined) ? force : (body.style.display === 'none');
    body.style.display = show ? 'block' : 'none';
    if ($('addFormToggleIcon')) $('addFormToggleIcon').classList.toggle('fa-chevron-up', show);
    if ($('addFormToggleIcon')) $('addFormToggleIcon').classList.toggle('fa-chevron-down', !show);
    if ($('addFormToggleText')) $('addFormToggleText').textContent = show ? t('addFormHide') : t('addFormShow');
    if ($('addFormToggleBtn')) { $('addFormToggleBtn').classList.toggle('is-open', show); $('addFormToggleBtn').setAttribute('aria-expanded', show ? 'true' : 'false'); }
    const card = body.closest('.add-card'); if (card) card.classList.toggle('form-open', show);
    if (!show && typeof setAddMode === 'function') setAddMode('one');
    if (show && force === undefined) setTimeout(() => $('gameName') && $('gameName').focus({ preventScroll: true }), 60);
}

function toggleBulkAdd(force, fromMode) {
    const panel = $('bulkAddPanel');
    const show = (force !== undefined) ? force : (panel.style.display === 'none');
    if (!fromMode) { setAddMode(show ? 'bulk' : 'one'); return; }
    panel.style.display = show ? 'block' : 'none';
    if (show) $('bulkAddTextarea').focus({ preventScroll: true });
    else $('bulkAddTextarea').value = '';
}

// The add card shows one way of adding at a time: one game (the form), Steam, a receipt or a bulk list
function setAddMode(mode) {
    const ADD_PANELS = { steam: ['steamImportPanel', (on) => toggleSteamImport(on, true)], receipt: ['smartImportPanel', (on) => toggleSmartImport(on, true)], bulk: ['bulkAddPanel', (on) => toggleBulkAdd(on, true)] };
    if (!ADD_PANELS[mode]) mode = 'one';
    Object.entries(ADD_PANELS).forEach(([m, [id, toggle]]) => {
        const open = $(id) && $(id).style.display !== 'none';
        if (m !== mode && open) toggle(false);
        if (m === mode && !open) toggle(true);
    });
    const form = $('addGameForm');
    if (form) form.hidden = mode !== 'one';
    document.querySelectorAll('.add-modes [data-mode]').forEach(b => {
        const on = b.dataset.mode === mode;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
}

// Smart import: paste raw text (a purchase history, an order e-mail, anything) and try to detect
// dates/prices/titles. Steam has no official purchase-history export, so this is best-effort
// with a preview to correct before adding - nothing is ever added without the user reviewing it.

const SMART_MONTHS = {
    jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11
};
function smartPad(n) { return String(n).padStart(2, '0'); }

// For validation and the list in Smart import we use the real, full list from the single-game
// add form, so both parts of the app always agree on which currencies are supported.
function getFullCurrencyList() {
    return [...document.querySelectorAll('#gameCurrency option')].map(o => o.value);
}

// month names as they appear on receipts and store pages: English, and Polish in both forms
// ("grudzień" and "13 grudnia"), with and without Polish letters
const SMART_MONTH_WORDS = (() => {
    const m = {};
    const add = (i, words) => words.forEach(w => { m[w] = i; m[w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l')] = i; });
    // English, Polish, German, French, Spanish, Italian, Portuguese, Dutch. Short forms that are also
    // everyday words ("out", "ago", "set", "gen", "mag") are left out on purpose.
    [['january', 'jan', 'styczeń', 'stycznia', 'januar', 'jänner', 'janvier', 'janv', 'enero', 'ene', 'gennaio', 'janeiro', 'januari'],
     ['february', 'feb', 'luty', 'lutego', 'februar', 'février', 'févr', 'fevr', 'febrero', 'febbraio', 'fevereiro', 'fev', 'februari'],
     ['march', 'mar', 'marzec', 'marca', 'märz', 'maerz', 'mär', 'mars', 'marzo', 'março', 'maart', 'mrt'],
     ['april', 'apr', 'kwiecień', 'kwietnia', 'avril', 'avr', 'abril', 'abr', 'aprile'],
     ['may', 'maj', 'maja', 'mai', 'mayo', 'maggio', 'maio', 'mei'],
     ['june', 'jun', 'czerwiec', 'czerwca', 'juni', 'juin', 'junio', 'giugno', 'giu', 'junho'],
     ['july', 'jul', 'lipiec', 'lipca', 'juli', 'juillet', 'juil', 'julio', 'luglio', 'lug', 'julho'],
     ['august', 'aug', 'sierpień', 'sierpnia', 'août', 'aout', 'agosto', 'augustus'],
     ['september', 'sep', 'sept', 'wrzesień', 'września', 'septembre', 'septiembre', 'setiembre', 'settembre', 'sett', 'setembro'],
     ['october', 'oct', 'październik', 'października', 'oktober', 'okt', 'octobre', 'octubre', 'ottobre', 'ott', 'outubro'],
     ['november', 'nov', 'listopad', 'listopada', 'novembre', 'noviembre', 'novembro'],
     ['december', 'dec', 'grudzień', 'grudnia', 'dezember', 'dez', 'décembre', 'déc', 'diciembre', 'dic', 'dicembre', 'dezembro']]
        .forEach((words, i) => add(i, words));
    return m;
})();
function smartMonthIndex(word) {
    const w = (word || '').toLowerCase().replace(/\.$/, '');
    return SMART_MONTH_WORDS[w] !== undefined ? SMART_MONTH_WORDS[w] : SMART_MONTH_WORDS[w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l')];
}
// a date without a year ("13 grudnia", "Dec 13") is the most recent such day that is not in the future
function smartGuessYear(month, day) {
    const now = new Date();
    const y = now.getFullYear();
    return new Date(y, month, day) > now ? y - 1 : y;
}
// finds a date in a line and also returns the text it was written as, so it can be cut out of the title
function smartFindDate(text) {
    const L = '[A-Za-zÀ-žŁłĄąĘęŚśŹźŻżŃńÓóĆćÄäÖöÜüßÉéÈèÊêÇçÑñÛûÔôÎîÍíÚúÃãÕõ]';
    const iso = (y, mo, d) => mo === undefined ? null : smartIsoDate(y || (d >= 1 && d <= 31 ? smartGuessYear(mo, d) : 0), mo + 1, d);
    let m = text.match(new RegExp(`\\b(\\d{1,2})\\.?\\s+(?:de\\s+)?(${L}{3,12}\\.?)[,]?(?:\\s+(?:de\\s+|del\\s+)?(\\d{4}))?(?!\\d)`));
    if (m) { const date = iso(+m[3], smartMonthIndex(m[2]), +m[1]); if (date) return { date, text: m[0] }; }
    m = text.match(new RegExp(`(${L}{3,12}\\.?)\\s+(\\d{1,2})(?:[,]?\\s+(\\d{4}))?\\b(?![.,]\\d)`));
    if (m) { const date = iso(+m[3], smartMonthIndex(m[1]), +m[2]); if (date) return { date, text: m[0] }; }
    return null;
}

// "2026-02-30" and month 13 are not dates; neither is a year far outside of gaming history
function smartIsoDate(y, mo, d) {
    y = +y; mo = +mo; d = +d;
    if (!(y >= 1970 && y <= new Date().getFullYear() + 1 && mo >= 1 && mo <= 12 && d >= 1)) return null;
    if (d > new Date(y, mo, 0).getDate()) return null;
    return `${y}-${smartPad(mo)}-${smartPad(d)}`;
}
const SMART_DATE_YMD = /\b(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})\b/;
const SMART_DATE_DMY = /\b(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})\b/;
function smartTryParseDate(text) {
    let m = text.match(SMART_DATE_YMD);
    let date = m && smartIsoDate(m[1], m[2], m[3]);
    if (date) return date;

    // day first, as in most of the world; 12/31/2024 can only be the American order
    m = text.match(SMART_DATE_DMY);
    date = m && (smartIsoDate(m[3], m[2], m[1]) || smartIsoDate(m[3], m[1], m[2]));
    if (date) return date;

    m = text.match(/\b(\d{1,2})\s+([A-Za-z]{3,9})[,]?\s+(\d{4})\b/);
    if (m) {
        const mon = SMART_MONTHS[m[2].slice(0,3).toLowerCase()];
        date = mon !== undefined && smartIsoDate(m[3], mon + 1, m[1]);
        if (date) return date;
    }

    m = text.match(/\b([A-Za-z]{3,9})\s+(\d{1,2})[,]?\s+(\d{4})\b/);
    if (m) {
        const mon = SMART_MONTHS[m[1].slice(0,3).toLowerCase()];
        date = mon !== undefined && smartIsoDate(m[3], mon + 1, m[2]);
        if (date) return date;
    }
    const loose = smartFindDate(text);
    return loose ? loose.date : null;
}

// A price with cents: 14.99, 1299.00, or with thousands groups 1,299.00 / 1.299,00 / 1 299,00.
// \b and the last check keep it from starting or ending inside another number or a date ("2077 199,99", "12.03.2024").
const SMART_NUM = String.raw`\b(?:\d{1,3}(?: \d{3})+|\d{1,3}(?:[,.']\d{3})+|\d{1,6})[.,]\d{2}(?![.,]?\d)`;
const SMART_CODES = 'USD|EUR|GBP|PLN|CHF|JPY|CAD|AUD|NZD|SEK|NOK|DKK|CZK|HUF|CNY|HKD|SGD|KRW|INR|TRY|BRL';

// the last separator is the decimal one, unless exactly three digits follow it ("1,299" is a thousand)
function smartNormalizeNum(str) {
    const n = String(str).replace(/[^\d.,]/g, '');
    const cut = Math.max(n.lastIndexOf('.'), n.lastIndexOf(','));
    const digits = (x) => x.replace(/\D/g, '');
    if (cut === -1 || n.length - cut - 1 === 3) return parseFloat(digits(n));
    return parseFloat((digits(n.slice(0, cut)) || '0') + '.' + digits(n.slice(cut + 1)));
}

// "FIFA 23 249,00 zł": the 23 belongs to the title. "Elden Ring 1 299,00 Kč" really is 1299.
// A number split by a space right after a word is taken whole only when that is a believable price.
function smartTrimTitleNumber(num, before, currency) {
    const m = /^\d{1,3} (\d{3}[.,]\d{2})$/.exec(num);
    if (!m || !/\p{L}\s*$/u.test(before) || new RegExp(`(?:${SMART_SYM_RE}|${SMART_CODES}|zł|kr)\\s*$`, 'u').test(before)) return num;
    const chf = smartNormalizeNum(num) * (rates[currency || defaultGameCurrency()] || 1);
    return chf > 150 ? m[1] : num;
}

// symbols with more than one character first: "R$" is not dollars
const SMART_SYMBOLS = [['CA$', 'CAD'], ['C$', 'CAD'], ['AU$', 'AUD'], ['A$', 'AUD'], ['NZ$', 'NZD'], ['HK$', 'HKD'], ['S$', 'SGD'], ['R$', 'BRL'],
    ['US$', 'USD'], ['$', 'USD'], ['€', 'EUR'], ['£', 'GBP'], ['₹', 'INR'], ['₺', 'TRY'], ['TL', 'TRY'], ['Kč', 'CZK'], ['Ft', 'HUF'], ['CHF', 'CHF'], ['Fr.', 'CHF']];
const SMART_SYM_RE = SMART_SYMBOLS.map(([s]) => s.replace(/[$.]/g, '\\$&')).join('|');
function smartTryParsePrice(text) {
    const sym = (s) => (SMART_SYMBOLS.find(([k]) => k.toLowerCase() === s.toLowerCase()) || [])[1] || null;
    // yen and won have no decimals: ¥1,980  ₩12,000  1 980 円
    let m = text.match(/([¥₩])\s?(\d{1,3}(?:[ ,.]\d{3})+|\d{2,7})(?![\d.,]\d)/);
    if (m) return { amount: parseFloat(m[2].replace(/[ ,.]/g, '')), currency: m[1] === '₩' ? 'KRW' : 'JPY' };
    m = text.match(/(\d{1,3}(?:[ ,.]\d{3})+|\d{2,7})\s?(円|원)/);
    if (m) return { amount: parseFloat(m[1].replace(/[ ,.]/g, '')), currency: m[2] === '원' ? 'KRW' : 'JPY' };
    // forints are usually written without decimals: "2 999 Ft"
    m = text.match(/(?:^|[^\d.,])(\d{1,3}(?:[ .]\d{3})+|\d{2,7})\s?Ft(?![\p{L}])/u);
    if (m) return { amount: parseFloat(m[1].replace(/[ .]/g, '')), currency: 'HUF' };
    // "kr" is Swedish, Norwegian or Danish crowns: the device language decides, otherwise the user does
    m = text.match(new RegExp(`(${SMART_NUM})\\s?kr\\.?(?![\\p{L}])|(?:^|[^\\p{L}])kr\\.?\\s?(${SMART_NUM})`, 'iu'));
    if (m) {
        const lang = String(navigator.language || '').slice(0, 2).toLowerCase();
        return { amount: smartNormalizeNum(m[1] || m[2]), currency: { sv: 'SEK', nb: 'NOK', nn: 'NOK', no: 'NOK', da: 'DKK' }[lang] || null };
    }
    // the number that is really the price, and the exact text it was written as
    const found = (num, currency) => {
        const raw = smartTrimTitleNumber(num, text.slice(0, text.indexOf(num)), currency);
        return { amount: smartNormalizeNum(raw), currency, raw };
    };
    // "$17.25", "R$ 17,25" and "17,25 €", "17,25€", "17,25 Kč"
    // a symbol is never the end of a word ("Minecraft 23,95" is not forints) and keeps its case
    m = text.match(new RegExp(`(?:^|[^\\p{L}])(${SMART_SYM_RE})\\s?(${SMART_NUM})`, 'u'));
    if (m) return found(m[2], sym(m[1]));
    m = text.match(new RegExp(`(${SMART_NUM})\\s?(${SMART_SYM_RE})(?![\\p{L}])`, 'u'));
    if (m) return found(m[1], sym(m[2]));

    m = text.match(new RegExp(`(${SMART_NUM})\\s?(${SMART_CODES})\\b`, 'i'));
    if (m) return found(m[1], m[2].toUpperCase());
    m = text.match(new RegExp(`\\b(${SMART_CODES})\\s?(${SMART_NUM})`));      // capitals only: "Don't Try 9,99"
    if (m) return found(m[2], m[1]);

    // text read from a picture often turns "zł" into "zt", "zl" or "z1"
    m = text.match(new RegExp(`(${SMART_NUM})\\s?z[łlt1|](?![\\p{L}])`, 'iu'));
    if (m) return found(m[1], 'PLN');
    m = text.match(new RegExp(`zł\\s?(${SMART_NUM})`, 'i'));
    if (m) return found(m[1], 'PLN');

    m = text.match(new RegExp(SMART_NUM));
    if (m) return found(m[0], null);

    // whole amounts, only right next to a currency: "$15", "60 €", "60 zł", "60 PLN"
    m = text.match(new RegExp(`(?:^|[^\\p{L}])(${SMART_SYM_RE}|${SMART_CODES}|zł)\\s?(\\d{1,4})(?![\\d.,]*\\d)`, 'u'));
    if (m) return { amount: +m[2], currency: m[1] === 'zł' ? 'PLN' : sym(m[1]) || m[1], raw: m[2] };
    m = text.match(new RegExp(`(?:^|[^\\d.,])(\\d{1,4})\\s?(${SMART_SYM_RE}|${SMART_CODES}|zł)(?![\\p{L}])`, 'u'));
    if (m) return { amount: +m[1], currency: m[2] === 'zł' ? 'PLN' : sym(m[2]) || m[2], raw: m[1] };

    return null;
}


// how it was paid, on Steam's purchase page: "8,90 zł Visa ending in 97", "PayPal"
const SMART_PAYMENT_RE = /(^|[^\p{L}])(visa|mastercard|master card|maestro|amex|american express|paypal|apple pay|google pay|blik|paysafecard|klarna|ending in|kończącym się|konczacym sie|koriczacym sie|endet auf|endend auf|se terminant par|terminada en|terminado em|terminando en|terminante in|che termina con|eindigend op)(?![\p{L}])/iu;
function smartLooksLikeNonGame(title) {
    return SMART_PAYMENT_RE.test(title) || /wallet|top.?up|refund|gift card|subscription|dlc bundle only|guthaben|geldbörse|portemonnaie|portefeuille|cartera|portafoglio|carteira|portemonnee|tegoed|portfel|zwrot|rückerstattung|remboursement|reembolso|rimborso/i.test(title);
}
// lines on a shop receipt that are not something you bought
function smartLooksLikeReceiptLine(title) {
    return /(^|[^\p{L}])(suma|total|razem|subtotal|sub total|vat|tax|ptu|podatek|got[oó]wka|cash|karta|card|reszta|change|rabat|discount|zni[żz]ka|[łlt][aą]cznie|torba|bag|paragon|receipt|nip|cz[eę][sś]ciowa|id transakcji|transaction id|zwischensumme|summe|gesamt|gesamtsumme|gesamtbetrag|mwst|ust|steuer|rabatt|sous total|remise|r[ée]duction|tva|taxe|montant|descuento|impuesto|iva|totale|subtotale|sconto|imposta|desconto|imposto|subtotaal|totaal|korting|btw|belasting|transaktions id|id de transaction|id de transacci[oó]n|id transazione|id da transa[cç][aã]o)(?![\p{L}])/iu.test(title);
}

// Text read from a picture mixes up letters and digits in dates: "3 Jun" comes out as "33un",
// "31 Oct" as "310ct". Month names are matched loosely and the date is written back cleanly.
const OCR_LOOK_ALIKE = { o: '[o0]', j: '[j3]', l: '[l1i]', i: '[i1l]', s: '[s5]', b: '[b8]', g: '[g9]' };
function smartFixOcrDates(text) {
    Object.keys(SMART_MONTHS).forEach(mon => {
        const loose = mon.split('').map(c => OCR_LOOK_ALIKE[c] || c).join('');
        const name = mon.charAt(0).toUpperCase() + mon.slice(1);
        text = text.replace(new RegExp(`(^|[^\\d])(\\d{1,2}?)\\s?${loose}[a-z]*\\.?,?\\s*((?:19|20)\\d{2})\\b`, 'gim'),
            (all, pre, day, year) => (+day >= 1 && +day <= 31) ? `${pre}${+day} ${name}, ${year}` : all);
    });
    return text;
}

// opts.fromImage: the text came from a photo or screenshot, so lines with neither a price nor a
// date (headers, the shop's address) are noise and are left out
function parseSmartImport(rawText, opts) {
    opts = opts || {};
    const lines = smartFixOcrDates(rawText).split(/\n+/)
        // shops use special spaces inside prices; and a currency stuck to the number ("EUR14.99") gets one
        .map(l => l.replace(/[\u00a0\u202f\u2009\u2007]/g, ' ').replace(new RegExp(`(^|[^\\p{L}])(${SMART_CODES}|TL|Ft|kr\\.?)(?=\\d)`, 'gu'), '$1$2 ').trim())
        .filter(Boolean);
    const results = [];

    for (const line of lines) {
        const date = smartTryParseDate(line);
        const priceInfo = smartTryParsePrice(line.replace(SMART_DATE_YMD, ' ').replace(SMART_DATE_DMY, ' '));
        const looseDate = date ? smartFindDate(line) : null;
        // "-155,25 zł" or "(-91%)" is a discount, not a purchase
        const discountLine = /(^|\s)[-−]\d|\d\s?%/.test(line);   // a minus stuck to the number, not "Title - 17,25"

        let title = line;
        if (date) {
            title = title
                .replace(SMART_DATE_YMD, '')
                .replace(SMART_DATE_DMY, '')
                .replace(/\b\d{1,2}\s+[A-Za-z]{3,9}[,]?\s+\d{4}\b/, '')
                .replace(/\b[A-Za-z]{3,9}\s+\d{1,2}[,]?\s+\d{4}\b/, '');
            if (looseDate) title = title.replace(looseDate.text, '');
        }
        if (priceInfo) {
            const stripNum = new RegExp(SMART_NUM, 'g');
            if (priceInfo.raw) {
                const at = title.search(new RegExp(`(^|[^\\d.,])${priceInfo.raw.replace(/[.']/g, '\\$&')}(?![\\d]|[.,]\\d)`));
                const from = title.indexOf(priceInfo.raw, Math.max(0, at));
                if (at > -1) title = title.slice(0, from) + '\u0001' + title.slice(from + priceInfo.raw.length);   // the mark shows where the price was
            }
            title = title
                .replace(/[¥₩]\s?(\d{1,3}(?:[ ,.]\d{3})+|\d{2,7})|(\d{1,3}(?:[ ,.]\d{3})+|\d{2,7})\s?(円|원)/g, '')
                .replace(/(\d{1,3}(?:[ .]\d{3})+|\d{2,7})\s?Ft(?![\p{L}])/gu, '')
                .replace(/(^|[^\p{L}])kr\.?(?![\p{L}])/giu, '$1')
                .replace(new RegExp(`(^|[^\\p{L}])(${SMART_SYM_RE})(?![\\p{L}])`, 'gu'), '$1').replace(/[$€£¥₩₹₺円원]/g, '')
                .replace(stripNum, (num, at, all) => num.slice(0, num.length - smartTrimTitleNumber(num, all.slice(0, at), priceInfo.currency).length))
                .replace(new RegExp(`\\b(${SMART_CODES})\\b`, 'g'), '')
                .replace(new RegExp(`\\u0001\\s?(${SMART_CODES})\\b`, 'i'), '').replace(/\u0001/g, '')
                // "zł" ends in a non-ASCII letter, so \b never matches after it: strip it on its own.
                .replace(/(^|[^\p{L}])z[łlt1|](?!\p{L})/giu, '$1')
                .replace(/\(\s*[-−]?\s*\d+\s?%\s*\)/g, '').replace(/(^|\s)[-−]\d+\s?%/g, '$1');
        }
        // separators left over where the date and price were are removed; the ones that belong to the title
        // stay ("Half-Life", "Warhammer 40,000", "Prince of Persia - The Lost Crown", "Steins;Gate")
        title = title.replace(/[|\t]+/g, ' ').replace(/(^|[^\p{L}]);|;(?!\p{L})/gu, '$1 ').replace(/\(\s*\)/g, ' ').replace(/\s{2,}/g, ' ')
            .replace(/(\s[-–—,:;])(?:\s?[-–—,:;])+(?=\s|$)/g, '$1').replace(/\s+,/g, ',')
            .replace(/^[\s,:;\-–—]+|[\s,:;\-–—(]+$/g, '').trim();
        // Steam's purchase history has a "type" column (Purchase, Gift Purchase, Wallet funds...)
        title = title.replace(/\s*\+?\s*(gift purchase|in-game purchase|purchase|wallet funds|market transaction|geschenkkauf|kauf|achat|achat de cadeau|compra|acquisto|aankoop|zakup)\s*\+?$/i, (m, type) => (/wallet|market/i.test(type) ? ' (' + type + ')' : '')).trim();
        // a line with only a date (and a word like "Purchase") is kept for a moment: it belongs to the line next to it
        if ((!title || title.length < 2) && !date) continue;
        if (!title || title.length < 2) title = '';

        results.push({
            name: title,
            date: date || '',
            price: priceInfo ? priceInfo.amount : null,
            currency: priceInfo ? priceInfo.currency : null,
            flagged: smartLooksLikeNonGame(title) || smartLooksLikeReceiptLine(title) || discountLine
        });
    }
    return smartJoinRows(results, opts);
}

// Screenshots and receipts spread one purchase over several lines. Put them back together.
function smartJoinRows(rows, opts) {
    const priced = (r) => r.price !== null && r.price !== undefined;
    const dateOnly = (r) => r.date && !priced(r);
    // a receipt: one date at the top for every item, and the currency on the total line
    const withBoth = rows.filter(r => r.date && priced(r)).length;
    const dates = rows.filter(dateOnly);
    const undated = rows.filter(r => priced(r) && !r.date);
    if (!withBoth && dates.length === 1 && undated.length >= 2) {
        undated.forEach(r => { r.date = dates[0].date; });
        rows = rows.filter(r => r !== dates[0]);
        const cur = (rows.find(r => smartLooksLikeReceiptLine(r.name) && r.currency) || {}).currency;
        if (cur) rows.forEach(r => { if (priced(r) && !r.currency) r.currency = cur; });
    } else {
        const used = new Set();
        // Steam's purchase page: "Purchased: 18 Dec" on its own, then the games and the totals without
        // a date. That date belongs to all of them, up to the next date (the page repeats it further down).
        if (!withBoth) rows.forEach((r, i) => {
            if (!dateOnly(r)) return;
            const block = [];
            for (let j = i + 1; j < rows.length && !rows[j].date; j++) if (priced(rows[j])) block.push(rows[j]);
            if (block.length >= 2) { block.forEach(b => { b.date = r.date; }); used.add(i); }
        });
        // purchase lists: "title  price" with "date  type" on the line below it (or above it)
        rows.forEach((r, i) => {
            if (used.has(i) || !priced(r) || r.date) return;
            const below = rows[i + 1], above = rows[i - 1];
            const pick = (n, j) => { r.date = n.date; used.add(j); if (smartLooksLikeNonGame(n.name)) r.flagged = true; };
            if (below && dateOnly(below) && !used.has(i + 1)) pick(below, i + 1);
            else if (above && dateOnly(above) && !used.has(i - 1)) pick(above, i - 1);
        });
        rows = rows.filter((r, i) => !used.has(i));
    }
    if (opts && opts.fromImage) {
        rows = rows.filter(r => priced(r) || r.date);
        // from a picture, a line without a price is rarely a purchase ("Purchased: 18 Dec 17:37"): shown, not ticked
        rows.forEach(r => { if (!priced(r)) r.flagged = true; });
    }
    return rows.filter(r => r.name);
}

let smartImportRows = [];

function runSmartImportParse() {
    const ta = $('smartImportTextarea');
    const raw = (ta.value || '').trim();
    if (!raw) return;
    smartImportRows = parseSmartImport(raw, { fromImage: ta.dataset.fromImage === '1' });
    renderSmartImportPreview();
}

// ---- Smart import from a photo or a screenshot ----
// The text is read in the browser with Tesseract.js (vendor/tesseract, about 7 MB, loaded only the
// first time someone picks a picture and then cached by the browser). The picture never leaves the device.
let tesseractLoading = null;
// English always; plus the language of the phone or browser, if there is a model for it in vendor/tesseract/lang
const OCR_LANG_FILES = { de: 'deu', fr: 'fra', es: 'spa', it: 'ita', pt: 'por', nl: 'nld', pl: 'pol' };
function ocrLanguages() {
    const out = ['eng'];
    for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])) {
        const f = OCR_LANG_FILES[String(l).slice(0, 2).toLowerCase()];
        if (f) { out.push(f); break; }
    }
    return out;
}
function loadTesseract() {
    if (window.Tesseract) return Promise.resolve();
    if (!tesseractLoading) tesseractLoading = new Promise((resolve, reject) => {
        const sc = document.createElement('script');
        sc.src = '/vendor/tesseract/tesseract.min.js';
        sc.onload = resolve;
        sc.onerror = () => { tesseractLoading = null; reject(new Error('tesseract')); };
        document.head.appendChild(sc);
    });
    return tesseractLoading;
}
// big phone photos are scaled down first: faster, and the text is still large enough to read
async function smartImageForOcr(file) {
    const MAX = 2400;
    let bmp;
    try { bmp = await createImageBitmap(file); }
    catch (e) {
        bmp = await new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = reject; img.src = URL.createObjectURL(file); });
    }
    const w = bmp.width, h = bmp.height, k = Math.min(1, MAX / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return c;
}
function smartPreparedCopy(src) {
    const c = document.createElement('canvas');
    c.width = src.width; c.height = src.height;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, 0, 0);
    c.dark = smartPrepareForOcr(ctx, c.width, c.height);
    return c;
}
// The text reader works best with dark text on a light background. Screenshots in dark mode
// (Steam, store apps) have light or coloured text on a dark background, and coloured text such
// as Steam's blue prices could be skipped entirely. So the picture becomes grey, is inverted when
// the background is dark, and its contrast is stretched.
function smartPrepareForOcr(ctx, w, h) {
    let img;
    try { img = ctx.getImageData(0, 0, w, h); } catch (e) { return false; }
    const d = img.data, n = w * h, hist = new Uint32Array(256);
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) {
        const y = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0;
        d[i] = y; hist[y]++; sum += y;
    }
    const dark = sum / n < 128;
    // stretch between the 1st and 99th percentile, so faint text gets the full range
    let lo = 0, hi = 255, acc = 0;
    for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= n * 0.01) { lo = v; break; } }
    acc = 0;
    for (let v = 255; v >= 0; v--) { acc += hist[v]; if (acc >= n * 0.01) { hi = v; break; } }
    const span = Math.max(1, hi - lo);
    for (let i = 0; i < d.length; i += 4) {
        let v = (d[i] - lo) * 255 / span;
        v = v < 0 ? 0 : v > 255 ? 255 : v;
        if (dark) v = 255 - v;
        d[i] = d[i + 1] = d[i + 2] = v;
    }
    ctx.putImageData(img, 0, 0);
    return dark;
}
async function smartImportFromImage(input) {
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    const status = $('smartOcrStatus'), btn = document.querySelector('.ocr-btn');
    const say = (msg) => { status.hidden = !msg; status.textContent = msg || ''; };
    if (btn) btn.classList.add('is-busy');
    say(window.Tesseract ? 'Reading the picture...' : 'Getting the text reader ready (the first time only, up to 10 MB)...');
    let worker = null;
    try {
        await loadTesseract();
        const picture = await smartImageForOcr(file);
        worker = await Tesseract.createWorker(ocrLanguages(), 1, {
            workerPath: '/vendor/tesseract/worker.min.js', corePath: '/vendor/tesseract/core', langPath: '/vendor/tesseract/lang',
            workerBlobURL: false, gzip: true,
            logger: (m) => { if (m.status === 'recognizing text') say(`Reading the picture... ${Math.round((m.progress || 0) * 100)}%`); }
        });
        // How good a reading is: games with a price count most, a date on top of that helps.
        const score = (t) => parseSmartImport(t, { fromImage: true }).reduce((s, r) => s + (r.flagged ? 0 : (r.price !== null && r.price !== undefined ? 2 : 0) + (r.date ? 1 : 0)), 0);
        const read = async (img) => { const r = await worker.recognize(img); return ((r.data && r.data.text) || '').trim(); };
        let text = await read(picture);
        let best = score(text);
        // Coloured text on a dark screen (Steam's blue games and prices) can be skipped, while the white
        // lines around it are read. So a dark picture, or one where no game with a price was found, is read
        // again as a prepared copy (grey, inverted, more contrast), and then in the mode for scattered text.
        const prepared = smartPreparedCopy(picture);
        if (prepared.dark || !parseSmartImport(text, { fromImage: true }).some(r => !r.flagged && r.price !== null && r.price !== undefined)) {
            say('Reading the picture once more...');
            const tries = [prepared];
            for (const [i, img] of tries.entries()) {
                const t2 = await read(img);
                const s2 = score(t2);
                if (s2 > best) { best = s2; text = t2; }
                if (best > 0) break;
                if (i === 0) { await worker.setParameters({ tessedit_pageseg_mode: '11' }); tries.push(prepared); }
            }
        }
        if (!text) { say("No text found in that picture. Try a sharper photo, or a screenshot."); return; }
        const ta = $('smartImportTextarea');
        ta.value = text;
        ta.dataset.fromImage = '1';
        smartImportRows = parseSmartImport(text, { fromImage: true });
        renderSmartImportPreview();
        const n = smartImportRows.length;
        say(n ? `Found ${n} ${n === 1 ? 'line' : 'lines'}. Check them below. If a title or price is off, fix it in the list, or edit the text above and press Find purchases.`
              : 'The text was read, but no prices or dates were found in it. You can fix the text above and press Find purchases.');
        const wrap = $('smartImportPreviewWrap');
        if (n && wrap) setTimeout(() => wrap.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    } catch (e) {
        console.warn('ocr', e);
        say("Couldn't read the picture. The first time this needs an internet connection; please try again.");
    } finally {
        if (worker) { try { await worker.terminate(); } catch (e) {} }
        if (btn) btn.classList.remove('is-busy');
    }
}

function renderSmartImportPreview() {
    const wrap = $('smartImportPreviewWrap');
    const body = $('smartImportPreviewBody');
    if (!smartImportRows.length) {
        wrap.style.display = 'none';
        body.innerHTML = '';
        return;
    }
    wrap.style.display = 'block';
    body.innerHTML = smartImportRows.map((r, i) => `
        <tr class="smart-row${r.flagged ? ' smart-row-flagged' : ''}">
            <td class="smart-c-cb"><input type="checkbox" class="smart-cb" data-i="${i}" aria-label="Add this row" ${r.flagged ? '' : 'checked'}></td>
            <td class="smart-c-name"><input type="text" class="smart-name" data-i="${i}" aria-label="${escapeHtml(t('gameTitle'))}" value="${escapeHtml(r.name)}">${r.flagged ? `<small class="smart-flag">${escapeHtml(t('smartImportFlag'))}</small>` : ''}</td>
            <td class="smart-c-price"><input type="number" class="smart-price" data-i="${i}" aria-label="${escapeHtml(t('colOrigPrice'))}" step="0.01" min="0" value="${r.price != null ? escapeHtml(r.price) : ''}"></td>
            <td class="smart-c-cur">
                <select class="smart-currency" data-i="${i}" aria-label="${escapeHtml(t('currency'))}">
                    ${getFullCurrencyList().map(c => `<option value="${c}" ${(r.currency || defaultGameCurrency()) === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
            </td>
            <td class="smart-c-date"><input type="date" class="smart-date" data-i="${i}" aria-label="${escapeHtml(t('purchaseDate'))}" value="${escapeHtml(r.date || '')}"></td>
        </tr>
    `).join('');
}

function commitSmartImport() {
    if (libraryBlocked()) return;
    const rows = [...document.querySelectorAll('#smartImportPreviewBody tr')];
    if (!rows.some(tr => tr.querySelector('.smart-cb').checked)) { showToastText('Tick at least one game first.'); return; }
    let added = 0, skipped = 0, duplicates = 0;
    const newlyAdded = [];
    const existingNames = new Set(games.map(g => (g.name || '').trim().toLowerCase()));

    rows.forEach(tr => {
        const cb = tr.querySelector('.smart-cb');
        if (!cb.checked) return;

        const name = (tr.querySelector('.smart-name').value || '').trim();
        const price = parseFloat(tr.querySelector('.smart-price').value);
        let currency = tr.querySelector('.smart-currency').value;
        let date = tr.querySelector('.smart-date').value;

        if (!name || isNaN(price) || price < 0) { skipped++; return; }
        if (isSuspiciousGameName(name)) { skipped++; return; }
        const nameKey = name.toLowerCase();
        if (existingNames.has(nameKey)) { duplicates++; tr.remove(); return; }
        if (!getFullCurrencyList().includes(currency)) currency = defaultGameCurrency();
        if (isPriceTooHigh(price, currency)) { skipped++; return; }
        if (!hasDate({ date })) date = '';      // no date on the receipt: left empty and listed under games to complete

        const newGame = { name, price, currency, source: defaultGameSource(), date, ownership: 'digital', priceChf: price * (rates[currency] || 1), id: newGameId() };
        if (games.length >= MAX_GAMES) { skipped++; return; }
        games.push(newGame);
        existingNames.add(nameKey);
        newlyAdded.push(newGame);
        added++;
        tr.remove();
    });

    if (added > 0) {
        flashNewGames(newlyAdded);
        renderTable();
        persistData();
    }

    const msg = added > 0
        ? (duplicates > 0
            ? t('bulkAddResultDup').replace('{added}', added).replace('{skipped}', skipped).replace('{dup}', duplicates)
            : t('bulkAddResult').replace('{added}', added).replace('{skipped}', skipped))
        : (duplicates > 0 ? t('bulkAddAllDup').replace('{dup}', duplicates) : t('bulkAddNone'));
    showToastText(msg);

    // rows that could not be added stay on the screen, so nothing typed in is lost
    if (skipped) return;
    smartImportRows = [];
    toggleSmartImport(false);
}

function toggleSmartImport(forceState, fromMode) {
    const panel = $('smartImportPanel');
    const show = forceState !== undefined ? forceState : panel.style.display === 'none';
    if (!fromMode) { setAddMode(show ? 'receipt' : 'one'); return; }
    panel.style.display = show ? 'block' : 'none';
    if (!show) {
        $('smartImportTextarea').value = '';
        delete $('smartImportTextarea').dataset.fromImage;
        if ($('smartOcrStatus')) { $('smartOcrStatus').hidden = true; $('smartOcrStatus').textContent = ''; }
        smartImportRows = [];
        renderSmartImportPreview();
    }
}

// ---- Import from Steam: the games on a public Steam account, without dates or prices ----
// The list comes from the Steam Web API through backlogwallet.com/api/steam (tools/steam-worker/).
// Steam does not share when a game was bought or what was paid, so those stay empty until you add them.
const STEAM_API_URL = '/api/steam';
const STEAM_ERRORS = {
    bad_input: "That doesn't look like a Steam profile. Paste a link such as steamcommunity.com/id/yourname or steamcommunity.com/profiles/7656...",
    not_found: 'No Steam account was found for that link or name.',
    private: 'This Steam profile is private. In Steam, open Edit Profile, then Privacy Settings, set My profile to Public and try again.',
    games_private: 'The profile is public, but its game list is not. In Steam\'s Privacy Settings, set Game details to Public. You can switch it back after the import.',
    busy: 'Steam is busy right now. Wait a minute and try again.',
    timeout: 'Steam did not answer in time. Try again in a moment.',
    upstream: 'Steam did not answer. Try again in a moment.',
    not_configured: 'Import from Steam is not set up on the server yet (the Steam key is missing).',
    bad_key: 'Steam refused the server\'s key, so the import cannot run right now.',
    forbidden: 'The import only works on backlogwallet.com.'
};
let steamImport = null;

// The last Steam import is remembered in this browser, so all its games can be removed in one go.
// Removing goes through deleteGames, so the usual Undo toast can bring them back.
function steamImportKey() { return 'steamLastImport:' + ((typeof currentUser !== 'undefined' && currentUser && currentUser.uid) || 'local'); }
function lastSteamImport() {
    let rec = null;
    try { rec = JSON.parse(localStorage.getItem(steamImportKey()) || 'null'); } catch (e) {}
    if (!rec || !Array.isArray(rec.ids)) return null;
    const ids = new Set(rec.ids);
    const present = games.filter(g => ids.has(g.id));
    return present.length ? { at: rec.at, games: present } : null;
}
function undoSteamImport(skipConfirm) {
    if (libraryBlocked()) return;
    const rec = lastSteamImport();
    if (!rec) { showToastText('Nothing from the last Steam import is left to remove.'); return; }
    const n = rec.games.length;
    const edited = rec.games.filter(g => hasPrice(g) || hasDate(g)).length;
    if (!skipConfirm) {
        const msg = `Remove the ${n} ${n === 1 ? 'game' : 'games'} added by your last Steam import?` +
            (edited ? ` ${edited} of them already ${edited === 1 ? 'has' : 'have'} a price or date you added.` : '');
        if (!confirm(msg)) return;
    }
    const ids = new Set(rec.games.map(g => g.id));
    deleteGames(games.map((g, i) => ids.has(g.id) ? i : -1).filter(i => i > -1));
    renderSteamUndoNote();
}
function renderSteamUndoNote() {
    const rec = lastSteamImport();
    const n = rec ? rec.games.length : 0;
    const label = n ? `Undo last import (${n})` : '';
    ['steamUndoNote', 'missingUndoBtn'].forEach(id => { const el = $(id); if (el) el.hidden = !n; });
    const txt = $('steamUndoText');
    if (txt && n) {
        const when = rec.at ? new Date(rec.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
        txt.textContent = `Your last import${when ? ` on ${when}` : ''} added ${n} ${n === 1 ? 'game' : 'games'} that ${n === 1 ? 'is' : 'are'} still in your library.`;
    }
    const mb = $('missingUndoBtn');
    if (mb && n) mb.textContent = label;
}

// every "Import from Steam" button: home page, add form open, panel in view
function openSteamImport() {
    if (!onHome()) showView('home');
    toggleAddForm(true);
    toggleSteamImport(true);
    setTimeout(() => { const p = $('steamImportPanel'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 160);
}

function toggleSteamImport(forceState, fromMode) {
    const panel = $('steamImportPanel');
    if (!panel) return;
    const show = forceState !== undefined ? forceState : panel.style.display === 'none';
    if (!fromMode) { setAddMode(show ? 'steam' : 'one'); return; }
    panel.style.display = show ? 'block' : 'none';
    if (show) {
        const inp = $('steamProfileInput');
        try { const last = localStorage.getItem('steamProfile'); if (last && !inp.value) inp.value = last; } catch (e) {}
        renderSteamUndoNote();
        setTimeout(() => inp.focus({ preventScroll: true }), 60);
    } else {
        steamImport = null;
        $('steamImportResult').innerHTML = '';
        $('steamImportResult').hidden = true;
        setSteamStatus('');
    }
}

function setSteamStatus(msg, isErr) {
    const el = $('steamImportStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
    el.classList.toggle('steam-status-err', !!isErr);
}

function steamCleanName(n) {
    return String(n || '').replace(/[™®©]/g, '').replace(/\s+/g, ' ').trim().slice(0, 100);
}

async function loadSteamGames() {
    if (libraryBlocked()) return;      // compared with an empty list, every game would look new
    const input = ($('steamProfileInput').value || '').trim();
    if (!input) { setSteamStatus('Paste the link to your Steam profile first.', true); return; }
    const btn = $('steamLoadBtn');
    btn.disabled = true;
    $('steamImportResult').hidden = true;
    setSteamStatus('Loading your Steam library...');
    let data = null, status = 0;
    try {
        const res = await fetch(STEAM_API_URL, {
            method: 'POST', credentials: 'omit',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ profile: input })
        });
        status = res.status;
        data = await res.json().catch(() => null);
    } catch (e) { data = null; }
    btn.disabled = false;
    if (!data) {
        setSteamStatus(status ? 'Import from Steam is not available right now. Try again later.' : 'Could not connect. Check your internet connection and try again.', true);
        return;
    }
    if (data.error || !Array.isArray(data.games)) {
        const code = `${data.error || 'no_games'}${data.status ? ' ' + data.status : ''}${status ? ', HTTP ' + status : ''}`;
        setSteamStatus(`${STEAM_ERRORS[data.error] || STEAM_ERRORS.upstream} (code: ${code})`, true);
        return;
    }
    try { localStorage.setItem('steamProfile', input); } catch (e) {}
    steamImport = matchSteamGames(data);
    setSteamStatus('');
    renderSteamImport();
}

// Sorts every Steam game into: new (not in the library), owned (already there) or check
// (a similar title is there, e.g. "Half-Life" for "Half-Life 2", so you decide).
// Titles are compared the way Library check compares them: edition words dropped, then equal.
// Only Steam and key-store entries can stand for a Steam copy; the same game on a console is a second copy.
const STEAM_LIKE_SOURCES = ['Steam', 'Kluczykarnia'];
const STEAM_EXTRA_RE = /\b(test server|public test|pts|playtest|open beta|closed beta|beta|dedicated server|sdk|soundtrack|sneak peek|benchmark)\b/i;
function matchSteamGames(data) {
    const steamLike = (g) => STEAM_LIKE_SOURCES.includes(g.source || 'Steam');
    const lib = games.map(g => ({ g, key: titleKey(g.name) }));
    const byApp = new Map();
    lib.forEach(x => { const a = Number(x.g.steamAppId); if (a && !byApp.has(a)) byApp.set(a, x); });
    const byKey = new Map();
    lib.forEach(x => { if (x.key) { if (!byKey.has(x.key)) byKey.set(x.key, []); byKey.get(x.key).push(x); } });
    const squash = (k) => k.replace(/ /g, '');
    // one title inside the other as whole words: a sequel, a prefix like "Tom Clancy's", or a subtitle
    const near = (a, b) => {
        const short = a.length < b.length ? a : b, long = short === a ? b : a;
        if (short.length < 4) return false;
        return squash(a) === squash(b) || (' ' + long + ' ').includes(' ' + short + ' ');
    };
    const STOP = new Set(['of', 'and', 'the', 'a', 'in', 'to']);
    const words = (k) => k.split(' ').filter(w => w && !STOP.has(w));
    const nums = (k) => k.match(/\b\d+\b/g) || [];
    // "Fear 2" and "Fear 3" are different games; "Left 4 Dead 2" and "Left for Dead 2" may be the same
    const numsClash = (a, b) => { const x = nums(a), y = nums(b); return !x.every(n => y.includes(n)) && !y.every(n => x.includes(n)); };
    const sameWord = (a, b) => a === b || (a.length >= 5 && b.length >= 5 && editDistance(a, b, 1) <= 1);
    // how alike two titles are, 0 when not alike enough to ask about. Typos ("Terarria", "Hitman World of
    // Assasination Part One") count, a different number does not ("Fear 2" is not "Fear 3").
    const likeness = (a, b) => {
        const ratio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
        if (near(a, b)) return 0.5 + ratio / 2;
        // past this point the sequel number at the end must agree: "Half-Life 2" is not "Half-Life Limited"
        const last = (k) => (k.match(/ (\d+)$/) || [])[1] || '';
        if (numsClash(a, b) || last(a) !== last(b)) return 0;
        if (Math.min(a.length, b.length) >= 6 && editDistance(a, b, 2) <= 2) return 0.5 + ratio / 2;
        const wa = words(a), wb = words(b);
        const shared = wa.filter(w => wb.some(v => sameWord(w, v))).length;
        const dice = wa.length + wb.length ? 2 * shared / (wa.length + wb.length) : 0;
        return shared >= 2 && dice >= 0.6 ? dice * 0.9 : 0;
    };
    const linking = new Set();      // library games that get a Steam app id in this import
    const matchedLib = new Set();   // library games that stand for something on the account
    const seen = new Set();
    const rows = [];
    // first pass: the same app id, or the same title on Steam or a key store
    data.games.forEach(s => {
        const appid = Number(s.appid);
        const name = steamCleanName(s.name);
        if (!appid || !name || seen.has(appid)) return;
        seen.add(appid);
        const row = { appid, name, key: titleKey(name), minutes: Number(s.minutes) || 0, kind: 'new', libId: null, link: false, note: '' };
        rows.push(row);
        const byId = byApp.get(appid);
        if (byId) { row.kind = 'owned'; row.libId = byId.g.id; matchedLib.add(byId.g.id); return; }
        // a library game already tied to another Steam app is a different game with the same name
        const free = (row.key ? (byKey.get(row.key) || []) : []).filter(x => !x.g.steamAppId && steamLike(x.g));
        if (!free.length) return;
        const unlinked = free.filter(x => !linking.has(x.g.id));
        const pick = unlinked.find(x => (x.g.source || 'Steam') === 'Steam') || unlinked[0] || free[0];
        row.kind = 'owned'; row.libId = pick.g.id;
        if (!linking.has(pick.g.id)) { row.link = true; linking.add(pick.g.id); }
        free.forEach(x => matchedLib.add(x.g.id));
    });
    // second pass, for what is left: a similar title you should look at, or the same game on another platform
    const open = [];
    rows.forEach(row => {
        if (row.kind !== 'new' || !row.key) return;
        const same = byKey.get(row.key) || [];
        const sameSteam = same.find(x => steamLike(x.g));     // same name, but tied to another Steam app
        if (sameSteam) { row.kind = 'check'; row.libId = sameSteam.g.id; matchedLib.add(sameSteam.g.id); return; }
        if (same.length) row.note = `also on ${platformMeta(same[0].g.source).label()}`;
        // betas, test servers and playtests come with the account but aren't games of their own
        if (STEAM_EXTRA_RE.test(row.name)) { row.kind = 'extra'; return; }
        open.push(row);
    });
    // similar titles, closest pairs first, so "Assassin's Creed" goes to "Assassin's Creed Director's Cut"
    // and not to the first "Assassin's Creed ..." in the library
    const spare = lib.filter(x => x.key && steamLike(x.g) && !x.g.steamAppId && !linking.has(x.g.id) && !matchedLib.has(x.g.id));
    const pairs = [];
    open.forEach(row => spare.forEach(x => { const v = likeness(row.key, x.key); if (v) pairs.push({ row, x, v }); }));
    pairs.sort((p, q) => q.v - p.v);
    pairs.forEach(({ row, x }) => {
        if (row.kind !== 'new' || matchedLib.has(x.g.id)) return;
        row.kind = 'check'; row.libId = x.g.id; matchedLib.add(x.g.id);
    });
    const onSteam = new Set(rows.map(r => r.appid));
    const notOnSteam = games.filter(g => (g.source || 'Steam') === 'Steam' && !matchedLib.has(g.id) &&
        !(g.steamAppId && onSteam.has(Number(g.steamAppId)))).map(g => g.id);
    rows.sort((a, b) => a.name.localeCompare(b.name));
    return { persona: data.persona || '', total: rows.length, rows, notOnSteam };
}

function editGameById(id) {
    const i = games.findIndex(g => g.id === id);
    if (i > -1) editGame(i);
}

function renderSteamImport() {
    const el = $('steamImportResult');
    const S = steamImport;
    if (!el || !S) return;
    const libGame = (id) => games.find(g => g.id === id) || null;
    const played = (m) => m >= 60 ? `played ${Math.round(m / 60)} h` : (m > 0 ? `played ${m} min` : 'not played');
    const fresh = S.rows.filter(r => r.kind === 'new');
    const check = S.rows.filter(r => r.kind === 'check');
    const owned = S.rows.filter(r => r.kind === 'owned');
    const extra = S.rows.filter(r => r.kind === 'extra');
    const item = (r, checked, note) => `<li class="steam-item"><label><input type="checkbox" class="steam-cb" data-appid="${r.appid}"${checked ? ' checked' : ''} onchange="updateSteamCommit()"><span class="steam-name">${escapeHtml(r.name)}</span><span class="steam-meta">${note}</span></label></li>`;
    const whereNote = (g) => g && (g.source || 'Steam') !== 'Steam' ? ` on ${platformMeta(g.source).label()}` : '';
    const who = S.persona ? `<b>${escapeHtml(S.persona)}</b> has` : 'This account has';
    let html = `<p class="steam-head">${who} ${S.total} ${S.total === 1 ? 'game' : 'games'} on Steam: ${fresh.length} not in your library yet, ${owned.length} already in it${check.length ? `, ${check.length} to check` : ''}.</p>`;

    if (fresh.length) {
        html += `<div class="steam-group"><div class="steam-group-head"><h5>Not in your library yet <span class="check-count">${fresh.length}</span></h5>
            <span class="steam-pick"><button type="button" class="btn-chip" onclick="steamSelectAll(true)">Select all</button><button type="button" class="btn-chip" onclick="steamSelectAll(false)">Select none</button></span></div>
            <ul class="steam-list">${fresh.map(r => item(r, true, escapeHtml(r.note ? `${played(r.minutes)}, ${r.note}` : played(r.minutes)))).join('')}</ul></div>`;
    }
    if (check.length) {
        html += `<div class="steam-group"><div class="steam-group-head"><h5>Check these <span class="check-count">${check.length}</span></h5></div>
            <p class="steam-sub">Your library has a game with a similar title. Tick one only if it is a different game, for example a sequel.</p>
            <ul class="steam-list">${check.map(r => { const g = libGame(r.libId); return item(r, false, g ? `you have ${escapeHtml(g.name)}${escapeHtml(whereNote(g))}` : ''); }).join('')}</ul></div>`;
    }
    if (extra.length) {
        html += `<details class="steam-group steam-fold"><summary>Betas and test servers <span class="check-count">${extra.length}</span></summary>
            <p class="steam-sub">They come with your account but aren't games of their own. Tick one to add it anyway.</p>
            <ul class="steam-list">${extra.map(r => item(r, false, escapeHtml(played(r.minutes)))).join('')}</ul></details>`;
    }
    if (owned.length) {
        html += `<details class="steam-group steam-fold"><summary>Already in your library <span class="check-count">${owned.length}</span></summary>
            <ul class="steam-list steam-list-plain">${owned.map(r => {
                const g = libGame(r.libId);
                const as = g && g.name !== r.name ? ` as ${g.name}` : '';
                return `<li class="steam-item"><span class="steam-name">${escapeHtml(r.name)}</span><span class="steam-meta">${escapeHtml(as + whereNote(g))}</span></li>`;
            }).join('')}</ul></details>`;
    }
    if (S.notOnSteam.length) {
        html += `<details class="steam-group steam-fold"><summary>In your library as Steam, but not on this account <span class="check-count">${S.notOnSteam.length}</span></summary>
            <p class="steam-sub">Refunded, gifted away, free to play, or written differently on Steam? Click a game to edit it.</p>
            <ul class="steam-list steam-list-plain">${S.notOnSteam.map(id => { const g = libGame(id); return g ? `<li class="steam-item"><button type="button" class="check-link" data-id="${escapeHtml(id)}" onclick="editGameById(this.dataset.id)">${escapeHtml(g.name)}</button></li>` : ''; }).join('')}</ul></details>`;
    }
    if (!fresh.length && !check.length) html += `<p class="steam-sub">Every game on this Steam account is already in your library.</p>`;
    html += `<p class="hltb-note steam-warn">Steam only shares which games you own. Imported games come in without a purchase date and price, so you will need to add both yourself, game by game. Until you do, they are left out of spending totals and averages.</p>
        <div class="steam-actions"><button type="button" class="btn-primary" id="steamCommitBtn" onclick="commitSteamImport()"></button>
        <button type="button" class="btn-tool" onclick="toggleSteamImport(false)">Cancel</button></div>
        <p class="steam-sub" id="steamCapNote" hidden></p>`;
    el.innerHTML = html;
    el.hidden = false;
    updateSteamCommit();
}

function steamSelectAll(on) {
    const S = steamImport;
    if (!S) return;
    const fresh = new Set(S.rows.filter(r => r.kind === 'new').map(r => r.appid));
    document.querySelectorAll('#steamImportResult .steam-cb').forEach(cb => { if (fresh.has(Number(cb.dataset.appid))) cb.checked = on; });
    updateSteamCommit();
}

function updateSteamCommit() {
    const btn = $('steamCommitBtn');
    if (!btn) return;
    const n = document.querySelectorAll('#steamImportResult .steam-cb:checked').length;
    btn.textContent = n ? `Add ${n} ${n === 1 ? 'game' : 'games'} without date and price` : 'Done';
    const room = MAX_GAMES - games.length;
    const cap = $('steamCapNote');
    if (cap) {
        cap.hidden = n <= room;
        cap.textContent = n > room ? `A library holds up to ${MAX_GAMES} games, so only the first ${Math.max(0, room)} will be added.` : '';
    }
}

function commitSteamImport() {
    const S = steamImport;
    if (!S || libraryBlocked()) return;
    const ticked = new Set([...document.querySelectorAll('#steamImportResult .steam-cb:checked')].map(cb => Number(cb.dataset.appid)));
    let added = 0, skipped = 0, linked = 0;
    const newlyAdded = [];
    // games already in the library remember their Steam app, so the next import recognises them by it
    S.rows.forEach(r => {
        if (r.kind !== 'owned' || !r.link) return;
        const g = games.find(x => x.id === r.libId);
        if (g && !g.steamAppId) { g.steamAppId = r.appid; linked++; }
    });
    const haveApp = new Set(games.map(g => Number(g.steamAppId)).filter(Boolean));
    S.rows.forEach(r => {
        if (r.kind === 'owned' || !ticked.has(r.appid)) return;
        if (haveApp.has(r.appid) || isSuspiciousGameName(r.name) || games.length >= MAX_GAMES) { skipped++; return; }
        const g = { name: r.name, price: null, currency: defaultGameCurrency(), source: 'Steam', date: '', ownership: 'digital', status: null, priceChf: 0, id: newGameId(), steamAppId: r.appid };
        games.push(g);
        haveApp.add(r.appid);
        newlyAdded.push(g);
        added++;
    });
    toggleSteamImport(false);
    if (added || linked) {
        if (added) flashNewGames(newlyAdded);
        renderTable();
        persistData();
    }
    if (added) {
        try { localStorage.setItem(steamImportKey(), JSON.stringify({ at: Date.now(), ids: newlyAdded.map(g => g.id) })); } catch (e) {}
        toggleAddForm(false);
        setOnlyMissing(true);
        dropPendingUndo();      // this Undo takes the place of an earlier one
        showUndoToast(`${added} ${added === 1 ? 'game' : 'games'} added from Steam. Add a purchase date and price to each one.${skipped ? ` ${skipped} skipped.` : ''}`, () => setTimeout(() => undoSteamImport(true), 0));
    } else {
        showToastText(ticked.size ? `Nothing was added (${skipped} skipped).` : 'No games were added.');
    }
}

const STORE_ALIASES = {
    'steam': 'Steam', 'steampowered': 'Steam', 'gog': 'GOG', 'gog.com': 'GOG',
    'epic': 'Epic Games', 'egs': 'Epic Games', 'epic games': 'Epic Games', 'epic games store': 'Epic Games', 'epic store': 'Epic Games',
    'ps': 'PlayStation', 'ps3': 'PlayStation', 'ps4': 'PlayStation', 'ps5': 'PlayStation', 'psn': 'PlayStation', 'ps store': 'PlayStation', 'playstation': 'PlayStation', 'playstation store': 'PlayStation', 'playstation 4': 'PlayStation', 'playstation 5': 'PlayStation',
    'xbox': 'Xbox', 'xbox one': 'Xbox', 'xbox series': 'Xbox', 'xbox series x': 'Xbox', 'xbox series s': 'Xbox', 'xbox store': 'Xbox', 'microsoft': 'Xbox', 'microsoft store': 'Xbox',
    'nintendo': 'Nintendo', 'switch': 'Nintendo', 'switch 2': 'Nintendo', 'nintendo switch': 'Nintendo', 'nintendo switch 2': 'Nintendo', 'eshop': 'Nintendo', 'nintendo eshop': 'Nintendo',
    'key': 'Kluczykarnia', 'keys': 'Kluczykarnia', 'key store': 'Kluczykarnia', 'key shop': 'Kluczykarnia', 'keyshop': 'Kluczykarnia', 'kluczykarnia': 'Kluczykarnia'
};
function storeFromText(text) {
    const k = String(text || '').trim().toLowerCase();
    if (!k) return defaultGameSource();
    // any other shop sells keys (Kinguin, Eneba, Humble, Fanatical...)
    return STORE_ALIASES[k] || STORE_ALIASES[k.replace(/\s+store$/, '')] || 'Kluczykarnia';
}

// One game per line: Title;Price;Currency;Source;Date. Lines that cannot be added stay in the box.
function submitBulkAdd() {
    if (libraryBlocked()) return;
    const box = $('bulkAddTextarea');
    const lines = box.value.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) { showToastText('Paste at least one line first.'); return; }
    let added = 0, duplicates = 0;
    const left = [], newlyAdded = [];
    const existingNames = new Set(games.map(g => (g.name || '').trim().toLowerCase()));

    lines.forEach((line, n) => {
        const parts = line.replace(/[\u00a0\u202f]/g, ' ').split(/[;\t]/).map(p => p.trim());
        // a title may hold a semicolon ("Steins;Gate"): the price is the first part after it that is only an amount
        const isAmount = (x) => /^[^\d-]{0,4}\d[\d .,']*[^\d]{0,4}$/.test(x);
        const at = parts.findIndex((x, i) => i > 0 && isAmount(x));
        if (at === -1) { if (n === 0 && /^(title|name|game)$/i.test(parts[0])) return; left.push(line); return; }
        const name = parts.slice(0, at).join(';').trim();
        const price = smartNormalizeNum(parts[at]);
        if (!name || isNaN(price) || isSuspiciousGameName(name)) { left.push(line); return; }
        const nameKey = name.toLowerCase();
        if (existingNames.has(nameKey)) { duplicates++; return; }

        const all = getFullCurrencyList();
        const inPrice = (smartTryParsePrice(parts[at]) || {}).currency;
        const typed = (parts[at + 1] || '').toUpperCase();
        const currency = all.includes(typed) ? typed : all.includes(inPrice) ? inPrice : defaultGameCurrency();
        if (isPriceTooHigh(price, currency) || games.length >= MAX_GAMES) { left.push(line); return; }

        const dateText = parts[at + 3] || '';
        const date = dateText ? smartTryParseDate(dateText) : '';
        if (date === null) { left.push(line); return; }      // something is written there, but it is not a date

        const newGame = { name, price, currency, source: storeFromText(parts[at + 2]), date, ownership: 'digital', priceChf: price * (rates[currency] || 1), id: newGameId() };
        games.push(newGame);
        existingNames.add(nameKey);
        newlyAdded.push(newGame);
        added++;
    });

    if (added > 0) {
        flashNewGames(newlyAdded);
        renderTable();
        persistData();
    }
    const skipped = left.length;
    const msg = added > 0
        ? (duplicates > 0
            ? t('bulkAddResultDup').replace('{added}', added).replace('{skipped}', skipped).replace('{dup}', duplicates)
            : t('bulkAddResult').replace('{added}', added).replace('{skipped}', skipped))
        : (duplicates > 0 && !skipped ? t('bulkAddAllDup').replace('{dup}', duplicates) : t('bulkAddNone'));
    showToastText(msg);
    if (skipped) box.value = left.join('\n');
    else toggleBulkAdd(false);
}

let listHidden = false;
function toggleListHidden() {
    listHidden = !listHidden;
    $('libraryListBody').style.display = listHidden ? 'none' : 'block';
    $('showListBtn').hidden = !listHidden;
}

let listExpanded = false;
// phones show the first rows of the list and a "Show all" button below it, instead of a box that
// scrolls inside the page (a finger moving through the list would scroll the list, not the page)
const LIST_ROWS = 12;
let listVisible = [];   // games that match the search and filters, in list order; only the first LIST_ROWS are drawn until the list is expanded
function toggleListExpand(fromMoreBtn) {
    listExpanded = !listExpanded;
    $('tableWrapper').classList.toggle('expanded', listExpanded);
    $('expandCollapseText').textContent = listExpanded ? t('collapseList') : t('expandList');
    renderList();
    // collapsing from the bottom of a long list: go back to the top of it, not to the charts below
    if (fromMoreBtn && !listExpanded) $('tableWrapper').scrollIntoView({ block: 'start' });
}
function updateListMoreBtn() {
    const btn = $('listMoreBtn');
    if (!btn) return;
    const rows = listVisible.length;
    btn.hidden = rows <= LIST_ROWS;
    btn.textContent = listExpanded ? 'Show fewer' : `Show all ${rows} games`;
}

function getDisplayCurrency() {
    const el = $('totalCurrency');
    return el && el.value ? el.value : 'CHF';
}

function valueColLabel(cur) {
    return `Value in ${cur || getDisplayCurrency()}`;
}

function updateFilterCurrencyLabels(cur) {
    const currency = cur || getDisplayCurrency();
    const valueTh = document.querySelector('th[data-sort="priceChf"] [data-i18n="colChfPrice"]');
    if (valueTh) valueTh.textContent = valueColLabel(currency);
    const minLbl = $('priceMinFilterLbl');
    const maxLbl = $('priceMaxFilterLbl');
    if (minLbl) minLbl.textContent = `${t('priceMin')} (${currency})`;
    if (maxLbl) maxLbl.textContent = `${t('priceMax')} (${currency})`;
}

// A game that still waits to be played. "Won't play" and "Endless" are decisions, not a backlog.
function isWaiting(g) { return !g.status || g.status === 'not_completed'; }

function computeBacklogHealth() {
    if (games.length === 0) return { state: 'empty' };
    const completed = games.filter(g => g.status === 'completed').length;
    const notCompleted = games.filter(g => g.status === 'not_completed').length;
    const inProgress = games.filter(g => g.status === 'in_progress').length;
    const tracked = completed + notCompleted + inProgress;
    // only games you mean to finish count towards the score; "Won't play" and "Endless" are set aside
    const toFinish = games.filter(g => g.status !== 'wont_play' && g.status !== 'endless').length;
    if (tracked === 0 && toFinish > 0) return { state: 'untracked' };
    // Previously, marking 4 of 369 games as completed gave 100% (4/4) and an artificially high score,
    // even though 365 games in the library still had no status at all.
    const completionRatio = toFinish ? completed / toFinish : 1;
    const trackingRatio = games.filter(g => g.status).length / games.length;
    const score = Math.round((completionRatio * 0.7 + trackingRatio * 0.3) * 100);
    let grade;
    if (score >= 80) grade = 'Exemplary';
    else if (score >= 60) grade = 'Good';
    else if (score >= 40) grade = 'Average';
    else if (score >= 20) grade = 'Growing';
    else grade = 'Overwhelmed';
    return { state: 'scored', score, grade };
}

function renderBacklogHealth() {
    const fill = $('healthFill'), numEl = $('healthScoreNum'), gradeEl = $('healthGrade'), msgEl = $('healthMessage');
    if (!fill) return;
    const result = computeBacklogHealth();

    if (result.state === 'empty') {
        fill.style.width = '0%';
        numEl.textContent = '-';
        gradeEl.textContent = '';
        msgEl.textContent = t('healthEmptyMsg');
        if (fill.closest('.health-card')) fill.closest('.health-card').classList.add('is-empty');
        return;
    }
    if (fill.closest('.health-card')) fill.closest('.health-card').classList.remove('is-empty');
    if (result.state === 'untracked') {
        fill.style.width = '50%';
        fill.style.background = 'var(--text-dim)';
        numEl.textContent = '?';
        gradeEl.textContent = t('healthGradeUnknown');
        msgEl.textContent = t('healthNoStatusMsg');
        return;
    }
    const { score, grade } = result;
    const colors = { Exemplary: 'var(--ok)', Good: 'var(--steam-blue)', Average: 'var(--steam-blue)', Growing: 'var(--warn)', Overwhelmed: 'var(--err)' };
    fill.style.width = score + '%';
    fill.style.background = colors[grade] || 'var(--steam-blue)';
    numEl.textContent = score;
    gradeEl.textContent = t('healthGrade' + grade);
    msgEl.textContent = t('healthMsg' + grade);
}

function toggleAdvFilters(force) {
    const show = (force !== undefined) ? force : $('advFiltersPanel').hidden;
    $('advFiltersPanel').hidden = !show;
    $('libraryListBody').classList.toggle('filters-open', show);   // phones keep the platform, format and sorting menus here too
    $('advFiltersToggleBtn').setAttribute('aria-expanded', String(show));
}
// how many filters narrow the list, shown on the button: on phones they are out of sight when it is closed
function activeFilters() {
    const on = (id, empty) => $(id) && $(id).value !== empty;
    return [on('sourceFilter', 'all'), on('ownershipFilter', 'all'), on('priceMinFilter', '') || on('priceMaxFilter', ''), on('dateFromFilter', '') || on('dateToFilter', '')].filter(Boolean).length;
}
function updateFilterCount() {
    const n = activeFilters();
    $('filterCount').hidden = !n;
    $('filterCount').textContent = n || '';
}

function resetAdvancedFilters() {
    if ($('priceMinFilter')) $('priceMinFilter').value = '';
    if ($('priceMaxFilter')) $('priceMaxFilter').value = '';
    if ($('dateFromFilter')) $('dateFromFilter').value = '';
    if ($('dateToFilter')) $('dateToFilter').value = '';
    ['sourceFilter', 'ownershipFilter'].forEach(id => { if ($(id)) $(id).value = 'all'; });
    renderList();
}

function setSort(key) {
    if (sortKey === key) sortDir = -sortDir;
    else { sortKey = key; sortDir = 1; }
    renderList();
    updateAriaSort();
}

function updateAriaSort() {
    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.setAttribute('aria-sort', th.dataset.sort === sortKey ? (sortDir === 1 ? 'ascending' : 'descending') : 'none');
    });
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// newly added games are highlighted for a moment. Kept apart from the games, so the mark is never saved with them.
const flashIds = new Set();
let flashTimer = null;
function flashNewGames(newGames) {
    newGames.forEach(g => flashIds.add(g.id));
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => {
        flashIds.clear();      // all of them: a game added a moment earlier lost its own timer above
        renderTable();
    }, 2200);
}

function renderGoals() {
    const list = $('goalsList');
    if (!list) return;
    list.innerHTML = '';
    $('goalsEmptyMsg').style.display = wishGoals.length === 0 ? 'block' : 'none';
    wishGoals.forEach((goal, idx) => {
        const target = Number(goal.targetAmount) || 0;
        const saved = Number(goal.savedAmount) || 0;
        const pct = target > 0 ? Math.min(100, Math.floor((saved / target) * 100)) : 0;
        const reached = saved >= target && target > 0;
        const remaining = Math.max(0, target - saved);
        const card = document.createElement('div');
        card.className = 'goal-card';
        card.innerHTML = `
            <div class="goal-card-head">
                <span class="goal-card-title">${escapeHtml(goal.name)}</span>
                <span class="goal-card-amounts">${amt(saved.toFixed(2))} / ${amt(target.toFixed(2))} ${escapeHtml(goal.currency)}</span>
            </div>
            <div class="goal-progress-track"><div class="goal-progress-fill ${reached ? 'reached' : ''}" style="width:${pct}%;"></div></div>
            <div class="goal-card-footer">
                <span style="font-size:13px; color:${reached ? 'var(--ok)' : 'var(--text-dim)'};">
                    ${reached ? `<i class="fa-solid fa-check"></i> ${t('goalReached')}` : `${t('goalRemaining')}: ${amt(remaining.toFixed(2))} ${escapeHtml(goal.currency)} (${pct}%)`}
                </span>
                <div class="goal-card-actions">
                    <input type="number" step="0.01" min="0" inputmode="decimal" ${amountsHidden ? `placeholder="${AMOUNT_MASK}"` : `value="${saved}"`} id="goalSavedInput-${idx}" aria-label="${t('goalSavedAmount')}">
                    <button type="button" class="btn-tool" style="width:auto; padding:0 12px;" onclick="updateGoalSaved(${idx})"><span>${t('goalUpdateSaved')}</span></button>
                    <button type="button" class="del" onclick="deleteGoal(${idx})" aria-label="Delete"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`;
        list.appendChild(card);
    });
}

function updateGoalSaved(idx) {
    const input = $('goalSavedInput-' + idx);
    if (!input || !wishGoals[idx] || libraryBlocked()) return;
    const val = parseFloat(input.value);
    if (isNaN(val) || val < 0) return;
    wishGoals[idx].savedAmount = val;
    renderGoals();
    persistData();
}

function deleteGoal(idx) {
    if (libraryBlocked()) return;
    if (confirm(t('goalDeleteConfirm'))) {
        wishGoals.splice(idx, 1);
        renderGoals();
        persistData();
    }
}

const goalForm = document.getElementById('addGoalForm');
if (goalForm) {
    goalForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (libraryBlocked()) return;
        const name = $('goalName').value.trim();
        const targetAmount = parseFloat($('goalTargetAmount').value);
        const currency = $('goalCurrency').value;
        const savedAmount = parseFloat($('goalSavedAmount').value) || 0;
        if (!name || isNaN(targetAmount) || targetAmount <= 0) return;
        if (isSuspiciousGameName(name)) { showToast('suspiciousName'); return; }
        wishGoals.push({ id: newId('w'), name, targetAmount, currency, savedAmount });
        renderGoals();
        persistData();
        goalForm.reset();
        $('goalSavedAmount').value = 0;
        $('goalCurrency').value = defaultGameCurrency();
    });
}

const ACHIEVEMENTS = [
    { id: 'first_game', icon: 'fa-flag-checkered', titleKey: 'achFirstGameT', descKey: 'achFirstGameD', kind: 'bool',
        check: (g) => g.length >= 1 },
    { id: 'collector', icon: 'fa-box-open', titleKey: 'achCollectorT', descKey: 'achCollectorD', kind: 'tier', tiers: [10, 50, 100, 250, 500, 1000],
        valueFn: (g) => g.length },
    { id: 'diversity', icon: 'fa-shuffle', titleKey: 'achDiversityT', descKey: 'achDiversityD', kind: 'tier', tiers: [3, 5, 7],
        valueFn: (g) => new Set(g.map(x => x.source || 'Steam')).size },
    { id: 'finisher', icon: 'fa-trophy', titleKey: 'achFinisherT', descKey: 'achFinisherD', kind: 'tier', tiers: [5, 20, 50, 100],
        valueFn: (g) => g.filter(x => x.status === 'completed').length },
    { id: 'physical', icon: 'fa-compact-disc', titleKey: 'achPhysicalT', descKey: 'achPhysicalD', kind: 'tier', tiers: [5, 20, 50],
        valueFn: (g) => g.filter(x => x.ownership === 'physical').length },
    { id: 'investor', icon: 'fa-sack-dollar', titleKey: 'achInvestorT', descKey: 'achInvestorD', kind: 'tier', tiers: [1000, 5000, 10000, 25000, 50000], unit: 'CHF',
        valueFn: (g) => g.reduce((s, x) => s + gameChf(x), 0) },
    { id: 'currencies', icon: 'fa-coins', titleKey: 'achCurrenciesT', descKey: 'achCurrenciesD', kind: 'tier', tiers: [2, 4, 6],
        valueFn: (g) => new Set(g.filter(hasPrice).map(x => (x.currency || 'EUR').toUpperCase())).size },
    { id: 'veteran', icon: 'fa-hourglass-half', titleKey: 'achVeteranT', descKey: 'achVeteranD', kind: 'tier', tiers: [1, 3, 5], unit: 'years',
        valueFn: (g) => {
            if (g.length === 0) return 0;
            const dates = g.map(x => parseLocalDate(x.date)).filter(d => !isNaN(d));
            if (dates.length === 0) return 0;
            const earliest = new Date(Math.min(...dates));
            return (Date.now() - earliest.getTime()) / (365.25 * 24 * 3600 * 1000);
        } },
    { id: 'balanced', icon: 'fa-scale-balanced', titleKey: 'achBalancedT', descKey: 'achBalancedD', kind: 'bool',
        check: (g) => g.some(x => x.ownership === 'physical') && g.some(x => (x.ownership || 'digital') === 'digital') },
    { id: 'dream', icon: 'fa-piggy-bank', titleKey: 'achDreamT', descKey: 'achDreamD', kind: 'bool',
        check: (g, goals) => (goals || []).some(x => (x.savedAmount || 0) >= (x.targetAmount || 0) && (x.targetAmount || 0) > 0) },
];

const ACH_NOUN = { collector: 'games', diversity: 'platforms', finisher: 'games finished', physical: 'physical games', currencies: 'currencies' };

function renderAchievements() {
    const list = $('achievementsList');
    if (!list) return;
    list.className = 'ach-list';
    let doneCount = 0;
    const cards = ACHIEVEMENTS.map(def => {
        let done, pct = 0, state, progress = '';
        if (def.kind === 'bool') {
            done = !!def.check(games, wishGoals);
            state = done ? 'Done' : 'Not yet';
        } else {
            const money = def.unit === 'CHF';
            // money levels are round numbers in the chosen currency (1,000 EUR, not 1,087 EUR)
            const tiers = money ? def.tiers.map(th => niceRound(chfToDisplay(th))) : def.tiers;
            const value = money ? chfToDisplay(def.valueFn(games)) : def.valueFn(games);
            let tierIdx = -1;
            tiers.forEach((th, i) => { if (value >= th) tierIdx = i; });
            done = tierIdx >= 0;
            const maxed = tierIdx === tiers.length - 1;
            const next = maxed ? tiers[tierIdx] : tiers[tierIdx + 1];
            pct = maxed ? 100 : Math.min(100, Math.floor((value / next) * 100));
            state = maxed ? 'Done' : tierIdx < 0 ? 'Not yet' : `Level ${tierIdx + 1} of ${tiers.length}`;
            const num = (v) => Math.round(v).toLocaleString(currentLang);
            if (maxed) progress = `All ${tiers.length} levels done.`;
            else if (money) progress = `${amt(num(value))} of ${num(next)} ${displayCurrency()} for the next level.`;
            else if (def.unit === 'years') progress = `${Math.floor(value * 12)} of ${next * 12} months for the next level.`;
            else progress = `${Math.floor(value)} of ${next} ${ACH_NOUN[def.id] || ''} for the next level.`;
            def._target = money ? `${num(next)} ${displayCurrency()}`
                : def.unit === 'years' ? `${next} year${next === 1 ? '' : 's'}` : next;
        }
        const desc = t(def.descKey).replace('{target}', def._target || '');
        if (done) doneCount++;
        return `<div class="ach-row${done ? ' is-done' : ''}">
            <div class="ach-head"><h3>${escapeHtml(t(def.titleKey))}</h3><span class="ach-state">${state}</span></div>
            <p class="ach-desc">${escapeHtml(desc)}</p>
            ${def.kind === 'tier' ? `<div class="ach-bar"><i style="width:${pct}%"></i></div><p class="ach-progress">${progress}</p>` : ''}
        </div>`;
    }).join('');
    const sum = $('achSummary');
    if (sum) {
        sum.innerHTML = `<b>${doneCount}</b> of ${ACHIEVEMENTS.length} unlocked<span class="ach-sum-bar"><i style="width:${Math.round(doneCount / ACHIEVEMENTS.length * 100)}%"></i></span>`;
    }
    list.innerHTML = cards;
}

let rouletteSpinTimer = null;
let rouletteLastPickIdx = -1;

function getBacklogPool() {
    const platform = $('roulettePlatformFilter') ? $('roulettePlatformFilter').value : 'all';
    return games
        .map((g, i) => ({ g, i }))
        .filter(({ g }) => g.status === 'not_completed')
        .filter(({ g }) => platform === 'all' || (g.source || 'Steam') === platform);
}

function rollBacklogRoulette() {
    clearInterval(rouletteSpinTimer);
    const result = $('rouletteResult');
    if (!result) return;

    if (games.length === 0) {
        result.innerHTML = `<div class="empty-state">${t('rouletteEmptyLib')}</div>`;
        return;
    }

    const pool = getBacklogPool();
    if (pool.length === 0) {
        result.innerHTML = `<div class="empty-state">${t('rouletteAllDone')}</div>`;
        return;
    }

    let pick;
    if (pool.length === 1) {
        pick = pool[0];
    } else {
        do { pick = pool[Math.floor(Math.random() * pool.length)]; } while (pick.i === rouletteLastPickIdx);
    }
    rouletteLastPickIdx = pick.i;

    result.innerHTML = `
        <div class="roulette-pick" id="rouletteCard">
            <div id="rouletteSpinName" class="roulette-name roulette-spinning">...</div>
        </div>`;

    const spinEl = $('rouletteSpinName');
    let spins = 0;
    const maxSpins = Math.min(14, pool.length * 3);
    rouletteSpinTimer = setInterval(() => {
        const r = pool[Math.floor(Math.random() * pool.length)];
        if (spinEl) spinEl.textContent = r.g.name;
        spins++;
        if (spins >= maxSpins) {
            clearInterval(rouletteSpinTimer);
            renderRouletteFinalCard(pick.g);
        }
    }, 90);
}

function renderRouletteFinalCard(g) {
    const result = $('rouletteResult');
    if (!result) return;
    const store = platformMeta(g.source || 'Steam').label();
    const copy = g.ownership === 'physical' ? 'physical copy' : 'digital copy';
    const when = /^\d{4}-\d{2}-\d{2}$/.test(g.date || '') ? ` in ${new Date(g.date + 'T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}` : '';
    result.innerHTML = `
        <div class="roulette-pick" id="rouletteCard">
            <div class="roulette-name">${escapeHtml(g.name)}</div>
            <p class="roulette-meta">Bought${when} on ${store}${hasPrice(g) ? ` for ${moneyStr(gameChf(g))} ${displayCurrency()}` : ''}, ${copy}.</p>
            <button type="button" class="btn-tool" onclick="rollBacklogRoulette()">${t('rouletteRerollBtn')}</button>
        </div>`;
}


function hashStringToHue(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) { hash = (hash * 31 + str.charCodeAt(i)) >>> 0; }
    return hash % 360;
}

const CANVAS_SANS = '"Onest", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
const CANVAS_MONO = '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace';   // receipt only
const CANVAS_NUM = CANVAS_SANS;

let canvasFontsReady = false;
function ensureCanvasFonts() {
    if (canvasFontsReady || !document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
        document.fonts.load('400 14px "Onest"'),
        document.fonts.load('600 14px "Onest"'),
        document.fonts.load('700 40px "Onest"'),
        document.fonts.load('500 26px "IBM Plex Mono"'),
        document.fonts.load('700 64px "IBM Plex Mono"')
    ]).then(() => { canvasFontsReady = true; }, () => {});
}

// Saves a canvas as a PNG. Everything up to the share/download call is synchronous, because iOS
// Safari ignores downloads and the share sheet once the tap is no longer "fresh". Phones get the
// share sheet (Save Image), desktops a normal download, and the image opens in a tab as a last resort.
function canvasToPngBlob(canvas) {
    const bin = atob(canvas.toDataURL('image/png').split(',')[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: 'image/png' });
}
function savePng(canvas, filename) {
    const blob = canvasToPngBlob(canvas);
    const coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    let file = null;
    try { file = new File([blob], filename, { type: 'image/png' }); } catch (e) {}
    const url = URL.createObjectURL(blob);
    const fallback = () => {
        const link = document.createElement('a');
        link.href = url; link.download = filename;
        document.body.appendChild(link); link.click(); link.remove();
        if (coarse) setTimeout(() => { if (!document.hidden) window.open(url, '_blank'); }, 600);
        setTimeout(() => URL.revokeObjectURL(url), 60000);
    };
    if (coarse && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).then(() => URL.revokeObjectURL(url), err => {
            if (err && err.name === 'AbortError') URL.revokeObjectURL(url); else fallback();
        });
    } else fallback();
}

let _shelfMeasureCanvas = null;
function measureShelfTextWidth(text, fontPx) {
    if (!_shelfMeasureCanvas) _shelfMeasureCanvas = document.createElement('canvas');
    const ctx = _shelfMeasureCanvas.getContext('2d');
    ctx.font = `600 ${fontPx}px ${CANVAS_SANS}`;
    return ctx.measureText(text).width;
}

// Long titles get a smaller font so the whole title fits; only below 7px are they cut with "…"
function fitShelfTitles() {
    document.querySelectorAll('#shelfWrap .game-box-title').forEach(titleEl => {
        const wrapEl = titleEl.parentElement;
        const available = wrapEl.clientHeight - 8;
        if (available <= 0) return; // view not visible yet - we'll fit it on the next render
        const text = titleEl.textContent;
        const refSize = 12;
        const measured = measureShelfTextWidth(text, refSize) || 1;
        let fontSize = Math.min(11.5, (refSize * available) / measured);
        fontSize = Math.max(fontSize, 7);
        titleEl.style.fontSize = fontSize.toFixed(1) + 'px';
        titleEl.style.width = available + 'px';
        // the canvas guess can be off by a few pixels (font not loaded yet, rounding): check the real width
        const real = titleEl.scrollWidth;
        if (real > available && fontSize > 7) {
            fontSize = Math.max(7, fontSize * available / real - 0.2);
            titleEl.style.fontSize = fontSize.toFixed(1) + 'px';
        }
        // below 7px nobody can read it: shorten with "…" (the full title is in the tooltip)
        titleEl.title = text;
    });
}

let shelfResizeTimer = null;
window.addEventListener('resize', () => {
    clearTimeout(shelfResizeTimer);
    shelfResizeTimer = setTimeout(() => {
        const shelfView = $('view-shelf');
        if (shelfView && shelfView.classList.contains('active')) fitShelfTitles();
    }, 200);
});

function renderShelf() {
    const wrap = $('shelfWrap');
    if (!wrap) return;
    const ownFilter = $('shelfOwnershipFilter') ? $('shelfOwnershipFilter').value : 'all';
    const srcFilter = $('shelfSourceFilter') ? $('shelfSourceFilter').value : 'all';
    const filtered = games.filter(g => {
        const matchesOwnership = (ownFilter === 'all') || ((g.ownership || 'digital') === ownFilter);
        const matchesSource = (srcFilter === 'all') || ((g.source || 'Steam') === srcFilter);
        return matchesOwnership && matchesSource;
    }).sort((a, b) => a.name.localeCompare(b.name));

    wrap.innerHTML = '';
    $('shelfEmptyMsg').style.display = filtered.length === 0 ? 'block' : 'none';
    wrap.style.display = filtered.length === 0 ? 'none' : 'flex';

    filtered.forEach(g => {
        const srcRaw = g.source || 'Steam';
        const displaySrc = shelfDisplaySource(srcRaw);
        const meta = platformMeta(displaySrc);
        // muted, slightly warm versions of the platform colours, so the shelf belongs to the rest of the site
        const platformColors = {
            Steam: '#3e5568', PlayStation: '#33405a', Xbox: '#4b5a3c', Nintendo: '#8a3f33',
            GOG: '#5c4862', 'Epic Games': '#3a3632'
        };
        const baseColor = platformColors[displaySrc] || '#6a5947';
        const hue = hashStringToHue(g.name + srcRaw);
        const own = g.ownership || 'digital';
        const ownIcon = own === 'physical' ? 'fa-solid fa-compact-disc' : 'fa-solid fa-cloud';
        const box = document.createElement('div');
        box.className = 'game-box';
        // one flat colour per platform, a little lighter or darker per game, like real boxes on a shelf
        box.style.background = `color-mix(in srgb, ${baseColor} ${82 + (hue % 18)}%, ${hue % 2 ? '#000' : '#fff'})`;
        box.title = g.name;
        box.innerHTML = `
            <div class="game-box-top">${displaySrc === 'PlayStation' ? '<span class="gb-short">PS</span>' : ''}<span class="gb-long">${escapeHtml(meta.label())}</span></div>
            <div class="game-box-title-wrap"><div class="game-box-title">${escapeHtml(g.name)}</div></div>
            <div class="game-box-own" title="${own === 'physical' ? t('ownPhysical') : t('ownDigital')}"><i class="${ownIcon}"></i></div>`;
        wrap.appendChild(box);
    });

    fitShelfTitles();
}

const PLATFORM_META = {
    'Steam': { cls: 'src-steam', label: () => t('steam') },
    'PlayStation': { cls: 'src-playstation', label: () => 'PlayStation' },
    'Xbox': { cls: 'src-xbox', label: () => 'Xbox' },
    'Nintendo': { cls: 'src-nintendo', label: () => 'Nintendo' },
    'GOG': { cls: 'src-gog', label: () => 'GOG' },
    'Epic Games': { cls: 'src-epic', label: () => 'Epic Games' },
    'Kluczykarnia': { cls: 'src-key', label: () => t('keyStore') }
};
function platformMeta(source) {
    return PLATFORM_META[source] || PLATFORM_META['Kluczykarnia'];
}
// (form, filters, bulk edit, stats) - swapping in "Steam" ONLY affects
// the look of the virtual shelf (box cover), it does not change the real game data.
function shelfDisplaySource(source) {
    return (source === 'Kluczykarnia') ? 'Steam' : (source || 'Steam');
}

// "On this day" - looks for a game bought on today's month/day in a past year.
// Dismissal is remembered for the current day (localStorage); the banner's
// content changes daily, so it can show again on a later date.
function renderOnThisDay() {
    const banner = $('onThisDayBanner');
    if (!banner) return;

    const todayKey = todayLocal();
    let dismissed = null;
    try { dismissed = localStorage.getItem('onThisDayDismissed'); } catch (e) {}
    if (dismissed === todayKey || !$('yearCard').hidden) {   // one message at a time
        banner.style.display = 'none';
        return;
    }

    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const todayMonthDay = `${mm}-${dd}`;
    const thisYear = now.getFullYear();

    const matches = games.filter(g => {
        if (!g.date || g.date.length < 10) return false;
        const gy = parseInt(g.date.slice(0, 4), 10);
        return g.date.slice(5, 10) === todayMonthDay && gy < thisYear;
    });

    if (!matches.length) {
        banner.style.display = 'none';
        return;
    }

    // the oldest purchase is usually the most interesting one to bring up
    matches.sort((a, b) => parseInt(a.date.slice(0, 4), 10) - parseInt(b.date.slice(0, 4), 10));
    const g = matches[0];
    const yearsAgo = thisYear - parseInt(g.date.slice(0, 4), 10);
    const extra = matches.length > 1 ? t('onThisDayExtra').replace('{n}', matches.length - 1) : '';

    $('onThisDayText').innerHTML = t('onThisDayText')
        .replace('{years}', yearsAgo === 1 ? '1 year ago' : yearsAgo + ' years ago')
        .replace('{name}', () => `<strong>${escapeHtml(g.name)}</strong>`) + extra;
    banner.style.display = 'grid';
}

function dismissOnThisDay() {
    const banner = $('onThisDayBanner');
    if (banner) banner.style.display = 'none';
    try { localStorage.setItem('onThisDayDismissed', todayLocal()); } catch (e) {}
}

// From 15 December to the end of January the home page points to the year that ends (or has just ended)
function yearInReviewSeason(now = new Date()) {
    if (now.getMonth() === 11 && now.getDate() >= 15) return now.getFullYear();
    return now.getMonth() === 0 ? now.getFullYear() - 1 : 0;
}
function yearCardSeen(year) {
    let here = '';
    try { here = localStorage.getItem('yearCardDismissed') || ''; } catch (e) {}
    return here === String(year) || userProfile.yearCardSeen === String(year);
}
// closed in this browser while the account does not know it yet (closed offline, or before it was kept there)
function carryYearCardSeen() {
    const year = yearInReviewSeason();
    if (!year || userProfile.yearCardSeen === String(year) || !yearCardSeen(year)) return false;
    userProfile.yearCardSeen = String(year);
    return true;
}
// Closed or opened once, the card is done for this year. Kept on the account, so the other devices know it too.
function finishYearCard() {
    const year = yearInReviewSeason();
    if (!year) return;
    try { localStorage.setItem('yearCardDismissed', String(year)); } catch (e) {}
    $('yearCard').hidden = true;
    renderOnThisDay();
    if (currentUser && userProfile.yearCardSeen !== String(year)) { userProfile.yearCardSeen = String(year); writeProfile(); }
}
function renderYearCard() {
    const card = $('yearCard'), year = yearInReviewSeason();
    const s = year && libraryReady && !yearCardSeen(year) ? yearStats(String(year)) : null;
    card.hidden = !s || s.count < 3;      // a year with one or two games is not much of a story
    if (card.hidden) return;
    const cur = displayCurrency();
    $('yearCardTitle').textContent = `Your ${year} is ready`;
    $('yearCardText').textContent = `${s.count} games, ${amt((s.totalChf / (rates[cur] || 1)).toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))} ${cur}`;
}
function openYearCard(asWrapped) {
    const year = yearInReviewSeason();
    showView('yearreview');
    const sel = $('yearReviewSelect'), cmp = $('yearCompareSelect'), before = String(year - 1);
    sel.value = String(year);
    if (cmp && !cmp.dataset.picked && [...cmp.options].some(o => o.value === before)) cmp.value = before;
    renderYearReview();
    if (asWrapped) openWrapped();
    finishYearCard();
}

// everything on the home page that depends on the games
let shownDay = '';      // the day the page was last drawn on
function renderTable() {
    shownDay = todayLocal();
    document.body.classList.toggle('lib-empty', libraryReady && games.length === 0);
    // when every game was bought in the currency on screen, "Value in" would only repeat the price
    const curNow = getDisplayCurrency();
    $('gameList').classList.toggle('one-currency', games.length > 0 && games.every(g => g.currency === curNow));
    renderBacklogHealth();
    renderYearCard();
    renderOnThisDay();
    renderFirstRunHello();
    updateMissingBar();
    renderList();
    updateTotalDisplay();
    updateStats();
    updateCharts();
    renderShelf();
}

// typing in the search: a short list is redrawn at once, an expanded one when the typing pauses
let listSearchTimer = null;
function onListSearch() {
    clearTimeout(listSearchTimer);
    if (listExpanded) listSearchTimer = setTimeout(renderList, 140); else renderList();
}

// only the list: enough for search, filters, sorting and selection, which change nothing else on the page
const nameOrder = new Intl.Collator();
function renderList() {
    clearTimeout(listSearchTimer);
    const tbody = document.querySelector('#gameList tbody');

    ['name','source','ownership','date','price','priceChf'].forEach(k => {
        const el = $('si-' + k);
        if (el) el.textContent = (sortKey === k) ? (sortDir === 1 ? '▲' : '▼') : '';
    });

    const q = ($('searchInput').value || '').toLowerCase();
    const srcFilter = $('sourceFilter') ? $('sourceFilter').value : 'all';
    const ownFilter = $('ownershipFilter') ? $('ownershipFilter').value : 'all';
    const priceMinF = $('priceMinFilter') ? parseFloat($('priceMinFilter').value) : NaN;
    const priceMaxF = $('priceMaxFilter') ? parseFloat($('priceMaxFilter').value) : NaN;
    const dateFromF = $('dateFromFilter') ? $('dateFromFilter').value : '';
    const dateToF = $('dateToFilter') ? $('dateToFilter').value : '';
    const filterCur = getDisplayCurrency();
    const toChf = (v) => v * (rates[filterCur] || 1);
    updateFilterCurrencyLabels(filterCur);
    const indexed = games.map((g, i) => ({ g, i }));

    let visible = indexed.filter(({ g }) => {
        const matchesSearch = g.name.toLowerCase().includes(q);
        const matchesSource = (srcFilter === 'all') || ((g.source || 'Steam') === srcFilter);
        const matchesOwnership = (ownFilter === 'all') || ((g.ownership || 'digital') === ownFilter);
        const matchesPriceMin = isNaN(priceMinF) || (hasPrice(g) && gameChf(g, filterCur) >= toChf(priceMinF) - 1e-6);
        const matchesPriceMax = isNaN(priceMaxF) || (hasPrice(g) && gameChf(g, filterCur) <= toChf(priceMaxF) + 1e-6);
        const matchesDateFrom = !dateFromF || (g.date && g.date >= dateFromF);
        const matchesDateTo = !dateToF || (g.date && g.date <= dateToF);
        const matchesMissing = !onlyMissing || isIncomplete(g);
        return matchesSearch && matchesSource && matchesOwnership && matchesPriceMin && matchesPriceMax && matchesDateFrom && matchesDateTo && matchesMissing;
    });
    const byValue = sortKey === 'price' || sortKey === 'priceChf';
    const hasKey = byValue ? hasPrice : sortKey === 'date' ? hasDate : () => true;
    visible.sort((a, b) => {
        // games without a price or date come last, whichever way the list is sorted
        const ka = hasKey(a.g), kb = hasKey(b.g);
        if (!ka || !kb) return ka === kb ? nameOrder.compare(a.g.name, b.g.name) : ka ? -1 : 1;
        let va = a.g[sortKey], vb = b.g[sortKey];
        if (byValue) { va = gameChf(a.g, filterCur); vb = gameChf(b.g, filterCur); }
        if (sortKey === 'source') { va = va || 'Steam'; vb = vb || 'Steam'; }
        if (sortKey === 'ownership') { va = va || 'digital'; vb = vb || 'digital'; }
        if (typeof va === 'string') return nameOrder.compare(va, vb) * sortDir;
        return (va - vb) * sortDir;
    });

    listVisible = visible;

    if (games.length === 0) {
        tbody.innerHTML = `<tr class="empty-row"><td colspan="9"><div class="empty-state">${t('emptyLib')}</div></td></tr>`;
    } else if (visible.length === 0) {
        tbody.innerHTML = `<tr class="empty-row"><td colspan="9"><div class="empty-state">${t('noResults')}${activeFilters() ? ' <button type="button" class="btn-chip" onclick="resetAdvancedFilters()">Clear filters</button>' : ''}</div></td></tr>`;
    } else {
        // a list like a bank statement: newest first is grouped by month, with the month's total
        // the amount, then the currency, like everywhere else on the page
        const sum = (n, cur) => `${amt(n.toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))}\u00a0${escapeHtml(cur)}`;
        const money = (chf, cur) => sum(chf / (rates[cur] || 1), cur);
        const paid = (g) => sum(Number(g.price) || 0, g.currency || 'EUR');
        const byMonth = sortKey === 'date';
        const monthOf = (g) => hasDate(g) ? g.date.slice(0, 7) : 'none';
        const monthName = (k) => k === 'none' ? 'No date' : new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
        const monthTotals = {};
        if (byMonth) visible.forEach(({ g }) => { if (hasPrice(g)) monthTotals[monthOf(g)] = (monthTotals[monthOf(g)] || 0) + gameChf(g, filterCur); });
        let lastMonth = null;
        const out = [];
        (listExpanded ? visible : visible.slice(0, LIST_ROWS)).forEach(({ g, i }) => {
            if (byMonth && monthOf(g) !== lastMonth) {
                lastMonth = monthOf(g);
                out.push(`<tr class="tx-month"><td colspan="9"><div class="tx-month-in"><span>${escapeHtml(monthName(lastMonth))}</span><span class="tx-month-sum">${monthTotals[lastMonth] ? money(monthTotals[lastMonth], filterCur) : ''}</span></div></td></tr>`);
            }
            const meta = platformMeta(g.source || 'Steam');
            const srcDisplay = meta.label();
            const own = g.ownership || 'digital';
            const st = statusButtonInfo(g.status);
            const sub = [escapeHtml(srcDisplay)];
            if (own === 'physical') sub.push(t('ownPhysical'));
            sub.push(hasDate(g) ? `<time datetime="${escapeHtml(g.date)}">${escapeHtml(humanDate(g.date))}</time>` : '<span class="cell-missing">No date</span>');
            const amount = hasPrice(g)
                ? `<b>${money(gameChf(g, filterCur), filterCur)}</b>${g.currency && g.currency !== filterCur ? `<small>${paid(g)}</small>` : ''}`
                : '<span class="cell-missing">No price</span>';
            out.push(`<tr class="tx-row${flashIds.has(g.id) ? ' row-new' : ''}" data-idx="${i}"><td colspan="9"><div class="tx-in">
                <input type="checkbox" class="row-select-cb" aria-label="Select ${escapeHtml(g.name)}" data-idx="${i}" onchange="toggleSelectGame(${i}, this.checked)" ${selectedGames.has(i) ? 'checked' : ''}>
                <span class="tx-logo ${meta.cls}" aria-hidden="true">${escapeHtml(srcDisplay.charAt(0).toUpperCase())}</span>
                <div class="tx-main">
                    <div class="tx-title"><span class="name-text" title="${escapeHtml(g.name)}">${escapeHtml(g.name)}</span><button type="button" class="pill pill-${escapeHtml(g.status || 'none')}" onclick="cycleStatus(${i})" title="${t('statusToggleHint')}" aria-label="${escapeHtml(g.name)}: ${g.status ? st.label : 'no status'} (${t('statusToggleHint')})">${g.status ? st.label : 'No status'}</button></div>
                    <div class="tx-sub">${sub.join(' · ')}</div>
                </div>
                <div class="tx-amt">${amount}</div>
                <div class="tx-acts action-icons">
                    <button class="edit" onclick="editGame(${i})" aria-label="Edit ${escapeHtml(g.name)}"><i class="fa-solid fa-pen"></i></button>
                    <button class="del" onclick="deleteGame(${i})" aria-label="Delete ${escapeHtml(g.name)}"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div></td></tr>`);
        });
        tbody.innerHTML = out.join('');
    }

    $('gameList').classList.toggle('is-expanded', listExpanded);
    updateListMoreBtn();
    updateFilterCount();
    updateBulkEditBar();
}

// the currency picked next to the library value; every money figure is shown in it
function displayCurrency() { return ($('totalCurrency') && $('totalCurrency').value) || 'EUR'; }
// What one game is worth in CHF for showing it in `cur`. A game bought in that same currency
// keeps exactly the price that was paid (24.99 PLN stays 24.99 PLN); other games use the CHF
// value saved at purchase time, converted at today's rate.
// games imported from Steam have no price or purchase date until you add them
function hasPrice(g) { return !!g && g.price !== null && g.price !== undefined && g.price !== '' && isFinite(Number(g.price)); }
function hasDate(g) { return !!g && /^\d{4}-\d{2}-\d{2}$/.test(g.date || '') && !isNaN(new Date(g.date + 'T12:00:00')); }
function isIncomplete(g) { return !hasPrice(g) || !hasDate(g); }
function gameChf(g, cur) {
    if (!g) return 0;
    cur = cur || displayCurrency();
    const p = Number(g.price);
    if (g.currency === cur && rates[cur] && isFinite(p)) return p * rates[cur];
    return Number(g.priceChf) || 0;
}
function chfToDisplay(chf) { return (chf || 0) / (rates[displayCurrency()] || 1); }
function moneyStr(chf) { return amt(chfToDisplay(chf).toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })); }

function setAmountsHidden(hidden) {
    amountsHidden = !!hidden;
    try { if (amountsHidden) localStorage.setItem('hideAmounts', '1'); else localStorage.removeItem('hideAmounts'); } catch (e) {}
    updateAmountsUI();
    rerenderAmounts();
}
function toggleAmounts() { setAmountsHidden(!amountsHidden); }

function updateAmountsUI() {
    const label = amountsHidden ? 'Show amounts' : 'Hide amounts';
    const eye = $('amtEyeBtn');
    if (eye) {
        eye.setAttribute('aria-pressed', amountsHidden ? 'true' : 'false');
        eye.setAttribute('aria-label', label);
        eye.title = label;
        const i = eye.querySelector('i');
        if (i) i.className = 'fa-solid ' + (amountsHidden ? 'fa-eye-slash' : 'fa-eye');
    }
    if ($('acctAmtShow')) $('acctAmtShow').setAttribute('aria-pressed', amountsHidden ? 'false' : 'true');
    if ($('acctAmtHide')) $('acctAmtHide').setAttribute('aria-pressed', amountsHidden ? 'true' : 'false');
}

// redraw everything that shows money, on the home page and on the page that is open
function rerenderAmounts() {
    try { updateTotalDisplay(); renderTable(); updateStats(); } catch (e) { console.warn(e); }
    const active = document.querySelector('.view.active');
    const v = active ? active.id.replace('view-', '') : '';
    try {
        if (v === 'goals') renderGoals();
        if (v === 'achievements') renderAchievements();
        if (v === 'ranking') renderRanking();
        if (v === 'yearreview') {
            renderYearReview();
            const wrap = $('yrAllYearsWrap');
            if (wrap && wrap.style.display === 'block') { wrap.style.display = 'none'; showAllYearsChart(); }
        }
        if (v === 'roulette' && rouletteLastPickIdx > -1 && games[rouletteLastPickIdx] && $('rouletteCard')) renderRouletteFinalCard(games[rouletteLastPickIdx]);
    } catch (e) { console.warn(e); }
}

function updateTotalDisplay() {
    const currency = $('totalCurrency').value;
    globalTotalChf = (games || []).reduce((t, g) => t + gameChf(g, currency), 0);
    let total = globalTotalChf;
    if (currency !== 'CHF' && rates[currency]) {
        total = globalTotalChf / rates[currency];
    }
    // the cents are set smaller, like a balance in a banking app
    const txt = total.toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const el = $('totalAmount');
    if (amountsHidden) el.textContent = AMOUNT_MASK;
    else {
        const m = /^(.*)([.,]\d{2})$/.exec(txt);
        el.textContent = m ? m[1] : txt;
        if (m) { const c = document.createElement('small'); c.className = 'cents'; c.textContent = m[2]; el.appendChild(c); }
    }
    el.classList.toggle('masked', amountsHidden);
}

function onTotalCurrencyChange() {
    const cur = $('totalCurrency').value;
    localStorage.setItem('totalCurrencyManual', cur);
    // the same setting as "Preferred display currency": without saving it, the old one would be back after a reload
    if (currentUser && syncBase && userProfile.currency !== cur) {
        userProfile.currency = cur;
        if ($('profCurrency')) $('profCurrency').value = cur;
        writeProfile();
    }
    updateFilterCurrencyLabels();
    rerenderAmounts();
}

async function initCurrencyPreference() {
    const manual = localStorage.getItem('totalCurrencyManual');
    $('totalCurrency').value = manual || 'EUR';
    updateTotalDisplay();
}

// ---- games waiting the longest (What to play? page) ----
// "waiting" = status Will play or not set, with a real purchase date
function backlogAge(dateStr) {
    const d = new Date(dateStr + 'T12:00:00');
    const now = new Date();
    let months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
    if (now.getDate() < d.getDate()) months--;
    if (months >= 12) { const y = Math.floor(months / 12); return `${y} year${y === 1 ? '' : 's'}`; }
    if (months >= 1) return `${months} month${months === 1 ? '' : 's'}`;
    const days = Math.max(0, Math.floor((now - d) / 86400000));
    return `${days} day${days === 1 ? '' : 's'}`;
}

function renderOldestBacklog() {
    const el = $('oldestList');
    if (!el) return;
    const platform = $('roulettePlatformFilter') ? $('roulettePlatformFilter').value : 'all';
    const today = todayLocal();
    const rows = games.map((g, i) => ({ g, i }))
        .filter(({ g }) => (!g.status || g.status === 'not_completed') && /^\d{4}-\d{2}-\d{2}$/.test(g.date || '') && g.date <= today)
        .filter(({ g }) => platform === 'all' || (g.source || 'Steam') === platform)
        .sort((a, b) => a.g.date.localeCompare(b.g.date))
        .slice(0, 5);
    if (!rows.length) {
        el.innerHTML = `<p class="side-empty">${games.length
            ? (platform === 'all' ? 'Nothing is waiting here: every game with a purchase date has been started, finished or set aside.' : 'Nothing from this store is waiting to be played.')
            : 'Your library is empty. Games you buy and do not start yet will show up here.'}</p>`;
        return;
    }
    el.innerHTML = `<ul class="oldest-list">${rows.map(({ g, i }) => {
        const when = new Date(g.date + 'T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
        return `<li class="oldest-row">
            <div class="oldest-main">
                <div class="oldest-name">${escapeHtml(g.name)}</div>
                <div class="oldest-meta">Bought in ${escapeHtml(when)} on ${platformMeta(g.source || 'Steam').label()}, waiting <span class="oldest-age">${backlogAge(g.date)}</span></div>
            </div>
            <div class="oldest-actions">
                <button type="button" class="btn-chip" onclick="setOldestStatus(${i}, 'in_progress')">Playing now</button>
                <button type="button" class="btn-chip" onclick="setOldestStatus(${i}, 'wont_play')">Won't play</button>
            </div>
        </li>`;
    }).join('')}</ul>`;
}

function setOldestStatus(index, status) {
    const g = games[index];
    if (!g || libraryBlocked()) return;
    g.status = status;
    renderTable();
    persistData();
    renderOldestBacklog();
    showToastText(`${g.name}: ${status === 'in_progress' ? 'marked as In progress' : "marked as Won't play"}`);
}

// "Show games without a date or price": narrows the library list until you switch it off
function setOnlyMissing(on) {
    onlyMissing = !!on;
    // a search or a filter left on would hide some of these games
    if (on) {
        ['searchInput', 'priceMinFilter', 'priceMaxFilter', 'dateFromFilter', 'dateToFilter'].forEach(id => { if ($(id)) $(id).value = ''; });
        ['sourceFilter', 'ownershipFilter'].forEach(id => { if ($(id)) $(id).value = 'all'; });
    }
    renderTable();
    if (on) {
        const card = $('tableWrapper') && $('tableWrapper').closest('.card');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
function updateMissingBar() {
    const bar = $('missingBar');
    if (!bar) return;
    const n = games.filter(isIncomplete).length;
    if (onlyMissing && !n) onlyMissing = false;
    bar.hidden = !onlyMissing;
    if (onlyMissing) renderSteamUndoNote();
    if (onlyMissing) $('missingBarText').textContent = `Showing ${n} ${n === 1 ? 'game' : 'games'} without a purchase date or price. Edit each one to add them.`;
}

// ---- library check (home page): entries that would make the statistics wrong ----
const TITLE_ROMAN = { ii: '2', iii: '3', iv: '4', vi: '6', vii: '7', viii: '8', ix: '9', xi: '11', xii: '12' };
// names a game is known by in more than one way (renamed on Steam, or the Polish title)
const TITLE_ALIASES = [[/^counter strike global offensive$/, 'counter strike 2'], [/^resident evil 8$/, 'resident evil village'],
    [/\bwiedzmin\b/g, 'witcher'], [/\bdziki gon\b/g, 'wild hunt']];
function titleKey(name) {
    let k = String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ł/g, 'l')
        .replace(/[™®©]/g, '').replace(/&/g, ' and ')
        .replace(/\((?:\d{4}|classic|original)\)/g, ' ')                  // "BioShock (2007)", "Mafia II (Classic)"
        .replace(/\b[a-z](?:\.[a-z])+\b\.?/g, m => m.replace(/\./g, ''))   // S.T.A.L.K.E.R., F.E.A.R, L.A. Noire
        .replace(/['’‘`]/g, '')                                             // Assassin's = Assassin’s = Assassins
        .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(the|a) /, '')
        .replace(/\b(ii|iii|iv|vi|vii|viii|ix|xi|xii)\b/g, r => TITLE_ROMAN[r]);   // Darksiders III = Darksiders 3
    for (let n = 0; n < 4; n++) {
        const before = k;
        k = k.replace(/\s*\bedycja(?: [a-z]+)?$/, '')   // Polish "Edycja Kompletna"
             .replace(/\s*\b(?:the )?(game of the year|goty|digital deluxe|deluxe|complete|definitive|ultimate|gold|standard|premium|enhanced|special|collectors?|royal|legendary|classic|anniversary|legacy|anthology|bundle|season pass|directors cut)( edition)?$/, '')
             .replace(/\s*\b(?:and )?(?:all )?dlcs?$/, '')
             .replace(/\s*\bedition$/, '').trim();
        if (!k) { k = before; break; }      // a game called just "Gold" keeps its name
        if (k === before) break;
    }
    TITLE_ALIASES.forEach(([re, to]) => { k = k.replace(re, to); });
    return k;
}
// Damerau distance (a swap counts once), for typos such as "Terarria" or "Issac"; gives up above max
function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = null, p = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const c = [i];
        let low = i;
        for (let j = 1; j <= b.length; j++) {
            let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
            c.push(v); low = Math.min(low, v);
        }
        if (low > max) return max + 1;
        p2 = p; p = c;
    }
    return p[b.length];
}

function libraryIssues() {
    const today = todayLocal();
    const x = { noDate: [], future: [], noPrice: [], dupGroups: [] };
    const byKey = {};
    games.forEach((g, i) => {
        const d = g.date || '';
        const valid = /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d + 'T12:00:00'));
        if (!valid) x.noDate.push(i); else if (d > today) x.future.push(i);
        if (g.price === null || g.price === undefined || g.price === '' || isNaN(Number(g.price))) x.noPrice.push(i);
        const tk = titleKey(g.name);
        // the same game bought on two different stores is normal, so only the same store counts
        if (tk) { const key = tk + '|' + (g.source || 'Steam'); (byKey[key] = byKey[key] || []).push(i); }
    });
    Object.values(byKey).forEach(list => { if (list.length > 1) x.dupGroups.push(list); });
    // the same Steam game added twice under different titles
    const byApp = {};
    games.forEach((g, i) => { if (g.steamAppId) (byApp[g.steamAppId] = byApp[g.steamAppId] || []).push(i); });
    const known = new Set(x.dupGroups.map(l => l.join(',')));
    Object.values(byApp).forEach(list => { if (list.length > 1 && !known.has(list.join(','))) x.dupGroups.push(list); });
    return x;
}

function libraryCheckSignature(x) {
    const ref = (i) => games[i] ? (games[i].id || games[i].name) : '';
    const str = JSON.stringify([x.noDate.map(ref), x.future.map(ref), x.noPrice.map(ref), x.dupGroups.map(l => l.map(ref))]);
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return String(h);
}

function renderLibraryCheck() {
    const card = $('checkCard'), el = $('checkList');
    if (!card || !el) return;
    const x = libraryIssues();
    const total = x.noDate.length + x.future.length + x.noPrice.length + x.dupGroups.length;
    const sig = libraryCheckSignature(x);
    card.dataset.sig = sig;
    let dismissed = '';
    try { dismissed = localStorage.getItem('libCheckDismissed') || ''; } catch (e) {}
    if (!total || dismissed === sig) { card.style.display = 'none'; return; }
    card.style.display = '';
    $('checkTotal').textContent = total;
    const link = (i) => `<button type="button" class="check-link" onclick="editGame(${i})">${escapeHtml(games[i].name || '(no name)')}</button>`;
    const group = (title, items) => {
        if (!items.length) return '';
        return `<div class="check-group"><h5>${title} <span class="check-count">${items.length}</span></h5><ul>${items.slice(0, 5).map(it => `<li>${it}</li>`).join('')}</ul>` +
            (items.length > 5 ? `<p class="check-more">and ${items.length - 5} more</p>` : '') + `</div>`;
    };
    el.innerHTML = `<p class="check-intro">A few entries may need a look. Click a game to edit it.</p>` +
        group('No purchase date', x.noDate.map(link)) +
        group('Purchase date in the future', x.future.map(i => `${link(i)} <span class="check-note">${escapeHtml(humanDate(games[i].date))}</span>`)) +
        group('No price', x.noPrice.map(link)) +
        group('Possible duplicates', x.dupGroups.map(l => l.map(link).join(' <span class="check-note">and</span> ') +
            ` <span class="check-note">(${platformMeta(games[l[0]].source || 'Steam').label()})</span>`)) +
        (games.some(isIncomplete) ? `<button type="button" class="btn-chip check-filter" onclick="setOnlyMissing(true)">Show games without a date or price in the list</button>` : '');
}

// phones show one line with the number of entries; the list opens on demand
function openLibraryCheck() {
    $('checkCard').classList.add('is-open');
    const b = document.querySelector('#checkCard .check-open');
    if (b) b.setAttribute('aria-expanded', 'true');
}
function dismissLibraryCheck() {
    const card = $('checkCard');
    if (!card) return;
    try { localStorage.setItem('libCheckDismissed', card.dataset.sig || ''); } catch (e) {}
    card.style.display = 'none';
}

function renderSideCards() {
    try { renderLibraryCheck(); } catch (e) { console.warn(e); }
    const bars = $('storeBars'), info = $('infoList');
    if (!bars || !info) return;
    if (!games.length) {
        bars.innerHTML = `<p class="side-empty">${t('sideEmpty')}</p>`;
        info.innerHTML = `<p class="side-empty">${t('sideEmpty')}</p>`;
        if ($('costList')) $('costList').innerHTML = `<p class="side-empty">${t('sideEmpty')}</p>`;
        if ($('habitsList')) $('habitsList').innerHTML = `<p class="side-empty">${t('sideEmpty')}</p>`;
        return;
    }
    const cur = ($('totalCurrency') && $('totalCurrency').value) || 'EUR';
    const rate = rates[cur] || 1;
    const fmt = (chf) => amt((chf / rate).toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

    const bySrc = {};
    games.forEach(g => { const s = g.source || 'Steam'; bySrc[s] = (bySrc[s] || 0) + gameChf(g); });
    const rows = Object.entries(bySrc).filter(([, v], i, all) => v > 0 || all.every(x => !x[1])).sort((x, y) => y[1] - x[1]);
    const top = rows.length ? (rows[0][1] || 1) : 1;
    bars.innerHTML = rows.map(([s, v]) => `<div class="bar-row"><span class="bar-name">${platformMeta(s).label()}</span><span class="bar-val">${fmt(v)} <small>${cur}</small></span><span class="bar-track"><i style="width:${v > 0 ? Math.max(2, Math.round(v / top * 100)) : 0}%"></i></span></div>`).join('');

    const dated = games.filter(g => g.date && g.date.length >= 10).map(g => g.date).sort();
    const sumChf = games.reduce((s, g) => s + gameChf(g), 0);
    const priced = games.filter(hasPrice);
    const priciest = priced.reduce((m, g) => !m || gameChf(g) > gameChf(m) ? g : m, null);
    const physical = games.filter(g => (g.ownership || 'digital') === 'physical').length;
    const tracked = games.filter(g => g.status).length;
    const niceDate = humanDate;
    const yNowInfo = String(new Date().getFullYear());
    const boughtThisYear = games.filter(g => (g.date || '').startsWith(yNowInfo)).length;
    const untracked = games.length - tracked;
    const facts = [
        [dated.length ? niceDate(dated[0]) : '-', 'First purchase', ''],
        [dated.length ? niceDate(dated[dated.length - 1]) : '-', 'Latest purchase', ''],
        [priced.length ? `${fmt(sumChf / priced.length)} ${cur}` : '-', 'Average price per game', priced.length < games.length ? `Games without a price are left out.` : ''],
        [priciest ? `${fmt(gameChf(priciest))} ${cur}` : '-', 'Most expensive game', priciest ? priciest.name : ''],
        [String(boughtThisYear), 'Games bought this year', ''],
        [`${games.length - physical} / ${physical}`, 'Digital / physical copies', ''],
        [String(untracked), untracked === 1 ? 'Game without a status' : 'Games without a status', untracked ? 'Set a status so the numbers above are accurate.' : 'Every game has a status.']
    ];
    info.className = 'facts facts-grid';
    info.innerHTML = facts.map(([v, l, n]) => `<div class="fact"><dd>${escapeHtml(String(v))}</dd><dt>${escapeHtml(l)}</dt>${n ? `<small>${escapeHtml(String(n))}</small>` : ''}</div>`).join('');

    // cost insights: what the library costs per finished game, and how much money sits in games nobody is playing
    const costEl = $('costList');
    if (costEl) {
        const completed = games.filter(g => g.status === 'completed').length;
        const dead = games.filter(isWaiting);
        const deadChf = dead.reduce((s, g) => s + gameChf(g), 0);
        const nowD = new Date();
        const yNow = String(nowD.getFullYear()), yPrev = String(nowD.getFullYear() - 1);
        const todayMd = `${String(nowD.getMonth() + 1).padStart(2, '0')}-${String(nowD.getDate()).padStart(2, '0')}`;
        const sumWhere = (fn) => games.filter(fn).reduce((s, g) => s + gameChf(g), 0);
        const thisYearChf = sumWhere(g => (g.date || '').startsWith(yNow));
        const samePeriodChf = sumWhere(g => (g.date || '').startsWith(yPrev) && (g.date || '').slice(5, 10) <= todayMd);
        let change = '-';
        if (samePeriodChf > 0) {
            const pct = Math.round((thisYearChf - samePeriodChf) / samePeriodChf * 100);
            change = `${pct > 0 ? '+' : ''}${pct}%`;
        }
        const deadPct = sumChf > 0 ? Math.round(deadChf / sumChf * 100) : 0;
        const costFacts = [
            [completed ? `${fmt(sumChf / completed)} ${cur}` : '-', 'Spent for every game you finished',
                completed ? `Everything you spent, divided by the ${completed} ${completed === 1 ? 'game' : 'games'} marked Completed.` : 'Mark a game as Completed to see this.'],
            [`${fmt(deadChf)} ${cur}`, 'Sitting in games you have not played through',
                `${dead.length} of ${games.length} games (${deadPct}% of what you spent) have no status or are marked Will play.`],
            [`${fmt(thisYearChf)} ${cur}`, 'Spent this year',
                samePeriodChf > 0 ? `${change} compared with ${fmt(samePeriodChf)} ${cur} by this date last year.` : 'No spending recorded by this date last year.']
        ];
        costEl.innerHTML = `<dl class="facts">${costFacts.map(([v, l, n]) => `<div class="fact"><dd>${escapeHtml(String(v))}</dd><dt>${escapeHtml(l)}</dt><small>${escapeHtml(String(n))}</small></div>`).join('')}</dl>`;
    }

    // buying habits: when, how often and in what size the money goes out
    const habitsEl = $('habitsList');
    if (habitsEl) {
        const MS_DAY = 86400000;
        const dayNum = (d) => Math.round(Date.parse(d + 'T00:00:00Z') / MS_DAY);
        const dates = [...new Set(games.map(g => g.date).filter(d => d && d.length >= 10 && !isNaN(new Date(d + 'T12:00:00'))))].sort();
        const todayNum = dayNum(todayLocal());
        const monthName = (i) => new Date(2000, i, 15).toLocaleDateString('en-GB', { month: 'long' });
        const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
        const habitFacts = [];

        // days since the last purchase and the longest pause between purchases
        if (dates.length) {
            const since = Math.max(0, todayNum - dayNum(dates[dates.length - 1]));
            let longest = 0;
            for (let i = 1; i < dates.length; i++) longest = Math.max(longest, dayNum(dates[i]) - dayNum(dates[i - 1]));
            longest = Math.max(longest, since);
            habitFacts.push([plural(since, 'day'), 'Since your last purchase',
                dates.length > 1 ? `Your longest break between purchases so far: ${plural(longest, 'day')}.` : 'Buy a second game to see your longest break.']);
        }

        // calendar month with the most money spent, all years together
        const byMonth = new Array(12).fill(0);
        let datedSum = 0;
        games.forEach(g => {
            const m = parseInt((g.date || '').slice(5, 7), 10);
            if (m >= 1 && m <= 12) { byMonth[m - 1] += gameChf(g); datedSum += gameChf(g); }
        });
        if (datedSum > 0) {
            const best = byMonth.indexOf(Math.max(...byMonth));
            habitFacts.push([monthName(best), 'Your biggest spending month',
                `${Math.round(byMonth[best] / datedSum * 100)}% of everything you spent was in ${monthName(best)} (${fmt(byMonth[best])} ${cur}), all years together.`]);
        }

        // the single most expensive calendar month
        const bySpecific = {};
        games.forEach(g => { const k = (g.date || '').slice(0, 7); if (/^\d{4}-\d{2}$/.test(k)) bySpecific[k] = (bySpecific[k] || 0) + gameChf(g); });
        const recordMonth = Object.entries(bySpecific).sort((a, b) => b[1] - a[1])[0];
        if (recordMonth) {
            const [ry, rm] = recordMonth[0].split('-');
            habitFacts.push([`${fmt(recordMonth[1])} ${cur}`, 'Most spent in one month', `${monthName(parseInt(rm, 10) - 1)} ${ry}.`]);
        }

        // typical price: the median, and how the games split into price ranges (all in the chosen currency;
        // the range limits are 10, 30 and 60 EUR converted and rounded to a round number)
        const chfSorted = priced.map(g => gameChf(g)).sort((a, b) => a - b);
        if (chfSorted.length) {
        const medianChf = (chfSorted[Math.floor((chfSorted.length - 1) / 2)] + chfSorted[Math.floor(chfSorted.length / 2)]) / 2;
        const roundNice = (x) => {
            const mag = Math.pow(10, Math.floor(Math.log10(x)));
            const steps = [1, 1.5, 2, 3, 4, 5, 6, 7.5, 10];
            const r = x / mag;
            return steps.reduce((best, st) => Math.abs(st - r) < Math.abs(best - r) ? st : best, steps[0]) * mag;
        };
        const limits = [10, 30, 60].map(eur => roundNice(eur * (rates.EUR || 1) / rate));
        const inCur = chfSorted.map(v => v / rate);
        // whole percentages that always add up to 100 (largest remainder), so 3 games read 34/33/33, not 33/33/33
        const edges = [0, limits[0], limits[1], limits[2], Infinity];
        const raw = edges.slice(0, 4).map((lo, k) => inCur.filter(v => v >= lo && v < edges[k + 1]).length / inCur.length * 100);
        const pcts = raw.map(Math.floor);
        raw.map((r, k) => [r - pcts[k], k]).sort((a, b) => b[0] - a[0]).slice(0, 100 - pcts.reduce((a, b) => a + b, 0)).forEach(([, k]) => pcts[k]++);
        const band = (lo) => pcts[edges.indexOf(lo)];
        const nf = (n) => n.toLocaleString(currentLang, { maximumFractionDigits: 2 });
        habitFacts.push([`${fmt(medianChf)} ${cur}`, 'Median price per game',
            `Half of your games cost this much or less. By price: ${band(0, limits[0])}% under ${nf(limits[0])} ${cur}, ${band(limits[0], limits[1])}% ${nf(limits[0])}-${nf(limits[1])} ${cur}, ${band(limits[1], limits[2])}% ${nf(limits[1])}-${nf(limits[2])} ${cur}, ${band(limits[2], Infinity)}% over ${nf(limits[2])} ${cur}.`]);
        }

        // which currencies you pay in
        const byCur = {};
        priced.forEach(g => { const c = g.currency || 'EUR'; byCur[c] = (byCur[c] || 0) + 1; });
        const curRows = Object.entries(byCur).sort((a, b) => b[1] - a[1]);
        if (curRows.length) {
        const curPct = curRows.slice(0, 3).map(([c, n]) => [c, Math.round(n / priced.length * 100)]);
        const tied = curRows.filter(([, n]) => n === curRows[0][1]).map(([c]) => c);
        habitFacts.push(tied.length > 1
            ? [tied.slice(0, 3).join(' / '), 'Currencies you pay in most', `A tie: ${tied.length === curRows.length ? 'each currency' : 'each of these'} has ${curPct[0][1]}% of your purchases.`]
            : [curRows[0][0], 'Currency you pay in most', curRows.length === 1
                ? `All of your purchases were in ${curRows[0][0]}.`
                : `${curPct[0][1]}% of your purchases were in ${curPct[0][0]}` + curPct.slice(1).map(([c, p]) => `, ${p}% in ${c}`).join('') + '.']);
        }

        habitsEl.innerHTML = `<dl class="facts">${habitFacts.map(([v, l, n]) => `<div class="fact"><dd>${escapeHtml(String(v))}</dd><dt>${escapeHtml(l)}</dt><small>${escapeHtml(String(n))}</small></div>`).join('')}</dl>`;
    }
}

function updateStats() {
    renderSideCards();
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const y = String(now.getFullYear());
    $('statTotal').textContent = games.length;
    // a year or month without a purchase yet shows the one before it instead of a zero
    const boughtIn = (year) => games.filter(g => (g.date || '').startsWith(year)).length;
    const lastY = String(now.getFullYear() - 1), boughtThisYear = boughtIn(y), showLastYear = !boughtThisYear && boughtIn(lastY) > 0;
    $('statYear').textContent = showLastYear ? boughtIn(lastY) : boughtThisYear;
    $('statYearLabel').textContent = showLastYear ? `Bought in ${lastY}` : 'Bought this year';

    // games not played through: same rule as "Sitting in games you have not played through"
    const unplayed = games.filter(isWaiting).length;
    $('statUnplayed').textContent = unplayed;
    const unplayedNote = $('statUnplayedNote');
    if (unplayedNote) unplayedNote.textContent = games.length ? `${Math.round(unplayed / games.length * 100)}% of the library` : '';

    // this month so far against the same days of last month (on the 21st: 1-21 Oct vs 1-21 Nov),
    // so a month that has just started is not compared with a whole one
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevYm = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;
    const dayCut = String(now.getDate()).padStart(2, '0');
    const inMonth = (g) => (g.date || '').startsWith(ym);
    const inPrevSoFar = (g) => (g.date || '').startsWith(prevYm) && (g.date || '').slice(8, 10) <= dayCut;
    const spentThisMonth = games.filter(inMonth).reduce((s, g) => s + gameChf(g), 0);
    const spentPrevSoFar = games.filter(inPrevSoFar).reduce((s, g) => s + gameChf(g), 0);

    const spentCurrency = displayCurrency();
    const rate = rates[spentCurrency] || 1;
    const spentEl = $('statSpentMonth');
    if (spentEl) {
        const lastMonthChf = games.filter(g => (g.date || '').startsWith(prevYm)).reduce((s, g) => s + gameChf(g), 0);
        const money = (chf) => amt((chf / rate).toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' ' + spentCurrency;
        const showLastMonth = !games.some(inMonth) && lastMonthChf > 0;
        spentEl.textContent = money(showLastMonth ? lastMonthChf : spentThisMonth);
        $('statMonthLabel').textContent = showLastMonth ? `Spent in ${WRAP_MONTHS[prevDate.getMonth()]}` : 'Spent this month';
        // phones: the same facts in a line under the library value, without the zeros
        const count = (n, text) => `<span><b>${n}</b> ${text}</span>`;
        const library = [count(games.length, games.length === 1 ? 'game' : 'games')], lately = [];
        if (unplayed) library.push(count(unplayed, 'not played through'));
        if (boughtThisYear) lately.push(count(boughtThisYear, 'this year'));
        if (spentThisMonth > 0) lately.push(count(money(spentThisMonth), 'this month'));
        $('summaryLine').innerHTML = [library, lately].filter(r => r.length).map(r => `<span class="summary-row">${r.join(' ')}</span>`).join(' ');
    }
    const spentTrendEl = $('statSpentMonthTrend');
    if (spentTrendEl) {
        spentTrendEl.className = 'trend';
        spentTrendEl.style.color = '';
        if (spentPrevSoFar > 0 && games.some(inMonth)) {
            const pct = Math.round(((spentThisMonth - spentPrevSoFar) / spentPrevSoFar) * 100);
            if (pct === 0) spentTrendEl.textContent = 'Same as last month so far';
            else {
                // spending less is the good direction for a wallet
                spentTrendEl.classList.add(pct > 0 ? 'trend-up' : 'trend-down');
                spentTrendEl.innerHTML = `<i class="fa-solid fa-arrow-${pct > 0 ? 'up' : 'down'}"></i> ${pct > 0 ? '+' : ''}${pct}% vs 1-${Math.min(now.getDate(), new Date(now.getFullYear(), now.getMonth(), 0).getDate())} ${monthLabel(prevYm)}`;
            }
        } else {
            spentTrendEl.textContent = '';
        }
    }
}

function applyChartDefaults() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = cssVar('--text-dim') || '#8f897e';
    Chart.defaults.font.family = '"Onest", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
    Chart.defaults.plugins.tooltip.cornerRadius = 4;
}

// Chart.js is fetched only after the page has finished loading, so it does not compete with the first paint
let chartLoading = null;
function loadChartJs() {
    if (typeof Chart !== 'undefined') return Promise.resolve();
    if (chartLoading) return chartLoading;
    chartLoading = new Promise((resolve, reject) => {
        const inject = () => {
            const sc = document.createElement('script');
            sc.src = '/vendor/chartjs/chart-4.4.7.umd.js';
            sc.onload = () => { applyChartDefaults(); resolve(); };
            sc.onerror = () => { chartLoading = null; reject(new Error('chart.js')); };
            document.head.appendChild(sc);
        };
        if (document.readyState === 'complete') inject();
        else window.addEventListener('load', inject, { once: true });
    });
    return chartLoading;
}
let chartRenderQueued = false;
function whenChartReady(fn) {
    if (typeof Chart !== 'undefined') { fn(); return; }
    if (chartRenderQueued) return;
    chartRenderQueued = true;
    loadChartJs().then(() => { chartRenderQueued = false; fn(); }).catch(() => { chartRenderQueued = false; });
}
applyChartDefaults();

const percentLabelPlugin = {
    id: 'percentLabels',
    afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const meta = chart.getDatasetMeta(0);
        if (!meta || !meta.data || !meta.data.length) return;
        const data = chart.data.datasets[0].data;
        const total = data.reduce((s, v) => s + v, 0);
        if (total <= 0) return;
        ctx.save();
        meta.data.forEach((arc, i) => {
            const value = data[i];
            if (!value) return;
            const pct = Math.round((value / total) * 100);
            const pos = arc.tooltipPosition();
            ctx.font = `600 12px ${CANVAS_NUM}`;
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0,0,0,0.55)';
            ctx.shadowBlur = 4;
            ctx.fillText(`${value} (${pct}%)`, pos.x, pos.y);
        });
        ctx.restore();
    }
};

// "2026-03-01" read as a calendar day where the user is (new Date("2026-03-01") is UTC midnight,
// which is still February in the Americas)
function parseLocalDate(dateStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : new Date(NaN);
}
function periodKey(dateStr, gran) {
    const d = parseLocalDate(dateStr);
    if (isNaN(d)) return null;
    if (gran === 'year') return String(d.getFullYear());
    if (gran === 'quarter') return `Q${Math.floor(d.getMonth() / 3) + 1} ${d.getFullYear()}`;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
// every period from the first purchase to today (or the last purchase, if later), so months without
// purchases still take their place on the time axis instead of being skipped
function fillPeriods(keys, gran) {
    if (!keys.length) return keys;
    const toIdx = (k) => {
        if (gran === 'year') return parseInt(k, 10);
        if (gran === 'quarter') { const [q, y] = k.split(' '); return parseInt(y, 10) * 4 + parseInt(q[1], 10) - 1; }
        return parseInt(k.slice(0, 4), 10) * 12 + parseInt(k.slice(5, 7), 10) - 1;
    };
    const fromIdx = (i) => {
        if (gran === 'year') return String(i);
        if (gran === 'quarter') return `Q${(i % 4) + 1} ${Math.floor(i / 4)}`;
        return `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`;
    };
    const idx = keys.map(toIdx);
    const nowKey = periodKey(todayLocal(), gran);
    const lo = Math.min(...idx), hi = Math.max(...idx, nowKey ? toIdx(nowKey) : -Infinity);
    if (hi - lo > 600) return keys;   // a typo like year 1900 would make thousands of empty months
    const out = [];
    for (let i = lo; i <= hi; i++) out.push(fromIdx(i));
    return out;
}
function periodSortValue(key, gran) {
    if (gran === 'quarter') {
        const [q, y] = key.split(' ');
        return parseInt(y) * 10 + parseInt(q[1]);
    }
    return key;
}

// 1, 2, 2.5 or 5 times a power of ten, whichever is closest (4,574 -> 5,000; 1,087 -> 1,000)
function niceRound(v) {
    if (!(v > 0)) return 0;
    const mag = Math.pow(10, Math.floor(Math.log10(v)));
    const best = [1, 2, 2.5, 5, 10].map(n => n * mag).reduce((a, b) => Math.abs(Math.log(b / v)) < Math.abs(Math.log(a / v)) ? b : a);
    return Math.round(best);
}

// "2026-03" reads as "Mar" when every point is in one year, otherwise "Mar ’26"
function periodLabels(keys, gran) {
    if (gran !== 'month') return keys;
    const oneYear = new Set(keys.map(k => k.slice(0, 4))).size <= 1;
    return keys.map(k => monthLabel(k) + (oneYear ? '' : ` ’${k.slice(2, 4)}`));
}
const X_TICKS = { maxRotation: 0, autoSkipPadding: 14 };

function niceStepSize(maxValue) {
    if (maxValue <= 10) return 1;
    const roughStep = maxValue / 8;
    const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
    const normalized = roughStep / magnitude;
    let niceNormalized;
    if (normalized <= 1) niceNormalized = 1;
    else if (normalized <= 2) niceNormalized = 2;
    else if (normalized <= 5) niceNormalized = 5;
    else niceNormalized = 10;
    return niceNormalized * magnitude;
}

function chartTitle(text) {
    return { display: true, text, align: 'start', color: cssVar('--text-light'), font: { size: 13, weight: '600' }, padding: { bottom: 14 } };
}

// money charts: with amounts hidden the value axis and the tooltip numbers are hidden too,
// the shape of the line stays
function moneyTicks(extra) { return Object.assign({}, extra || {}, amountsHidden ? { display: false } : {}); }
function moneyTooltip(isMoney) {
    if (!amountsHidden) return {};
    return { callbacks: { label: (c) => (c.dataset.label ? c.dataset.label + ': ' : '') + ((!isMoney || isMoney(c)) ? AMOUNT_MASK : c.formattedValue) } };
}

function updateCharts() {
    // phones: the chart is on the Spending screen, drawn (and its library downloaded) when that opens
    if (!desktopNavQuery.matches && !onSpending()) return;
    if (typeof Chart === 'undefined') { whenChartReady(updateCharts); return; }
    const type = $('chartType').value;
    const gran = document.querySelector('input[name="chartPeriod"]:checked').value;
    $('chartPeriod').hidden = type === 'sources' || type === 'ownership' || type === 'yoy';

    if (mainChart) mainChart.destroy();
    try { const sel = $('chartType'); $('mainChart').setAttribute('aria-label', 'Chart: ' + sel.options[sel.selectedIndex].text + (!$('chartPeriod').hidden ? ' (per ' + gran + ')' : '')); } catch (e) {}
    const ctx = $('mainChart');
    const gridColor = cssVar('--border');

    if (type === 'yoy') {
        const cur = ($('totalCurrency') && $('totalCurrency').value) || 'EUR';
        const rate = rates[cur] || 1;
        const nowD = new Date();
        const thisY = nowD.getFullYear();
        const yearsShown = [thisY - 2, thisY - 1, thisY].filter(y => y === thisY || games.some(g => (g.date || '').startsWith(String(y))));
        const palette = [cssVar('--text-dim'), cssVar('--coin'), cssVar('--steam-blue')];
        const datasets = yearsShown.map((y, idx) => {
            const perMonth = new Array(12).fill(0);
            games.forEach(g => {
                if (!g.date || !g.date.startsWith(String(y))) return;
                const m = parseInt(g.date.slice(5, 7), 10) - 1;
                if (m >= 0 && m < 12) perMonth[m] += gameChf(g) / rate;
            });
            let run = 0;
            const data = perMonth.map((v, m) => {
                run += v;
                return (y === thisY && m > nowD.getMonth()) ? null : Math.round(run * 100) / 100;
            });
            const colour = palette[palette.length - yearsShown.length + idx];
            return { label: String(y), data, borderColor: colour, backgroundColor: colour, borderWidth: y === thisY ? 2.5 : 1.5, fill: false, tension: 0, pointRadius: 0, pointHoverRadius: 4, spanGaps: false };
        });
        mainChart = new Chart(ctx, {
            type: 'line',
            data: { labels: Array.from({ length: 12 }, (_, m) => monthLabel(`2000-${String(m + 1).padStart(2, '0')}`)), datasets },
            options: {
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    y: { beginAtZero: true, ticks: moneyTicks(), grid: { color: gridColor }, border: { display: false } },
                    x: { grid: { display: false }, border: { display: false }, ticks: X_TICKS }
                },
                plugins: {
                    legend: { display: true, labels: { color: cssVar('--text-main'), boxWidth: 12 } },
                    title: chartTitle(t('chartYoyTitle').replace('{cur}', cur)),
                    tooltip: moneyTooltip()
                }
            }
        });
        return;
    }

    if (type === 'sources') {
        const counts = {};
        games.forEach(g => {
            const src = g.source || 'Steam';
            counts[src] = (counts[src] || 0) + 1;
        });
        const srcKeys = Object.keys(counts);
        mainChart = new Chart(ctx, {
            type: 'pie',
            plugins: [percentLabelPlugin],
            data: {
                labels: srcKeys.map(k => platformMeta(k).label()),
                datasets: [{
                    data: srcKeys.map(k => counts[k]),
                    backgroundColor: srcKeys.map(k => {
                        const colors = { Steam: '#5b8fc9', PlayStation: '#8aa8c8', Xbox: '#6f9f7e', Nintendo: '#c0786a', GOG: '#9a86b5', 'Epic Games': '#9a9a9a', Kluczykarnia: '#c7a252' };
                        return colors[k] || cssVar('--key-purple');
                    }),
                    borderWidth: 1, borderColor: cssVar('--bg-panel')
                }]
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right', labels: { color: cssVar('--text-main'), boxWidth: 12 } },
                    title: chartTitle(t('chartSources'))
                }
            }
        });
        return;
    }

    if (type === 'ownership') {
        const ownCounts = { digital: 0, physical: 0 };
        games.forEach(g => { ownCounts[g.ownership || 'digital']++; });
        mainChart = new Chart(ctx, {
            type: 'doughnut',
            plugins: [percentLabelPlugin],
            data: {
                labels: [t('ownDigital'), t('ownPhysical')],
                datasets: [{
                    data: [ownCounts.digital, ownCounts.physical],
                    backgroundColor: [cssVar('--steam-blue'), cssVar('--text-dim')],
                    borderWidth: 1, borderColor: cssVar('--bg-panel')
                }]
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right', labels: { color: cssVar('--text-main'), boxWidth: 12 } },
                    title: chartTitle(t('chartOptOwnership'))
                }
            }
        });
        return;
    }

    if (type === 'cumspend') {
        const cur = ($('totalCurrency') && $('totalCurrency').value) || 'EUR';
        const rate = rates[cur] || 1;
        const sums = {};
        games.forEach(g => {
            const k = periodKey(g.date, gran);
            if (k) sums[k] = (sums[k] || 0) + gameChf(g);
        });
        const keys = fillPeriods(Object.keys(sums).sort((a, b) => {
            const va = periodSortValue(a, gran), vb = periodSortValue(b, gran);
            return va < vb ? -1 : va > vb ? 1 : 0;
        }), gran);
        let run = 0;
        const data = keys.map(k => Math.round((run += (sums[k] || 0) / rate) * 100) / 100);
        mainChart = new Chart(ctx, {
            type: 'line',
            data: { labels: periodLabels(keys, gran), datasets: [{ label: cur, data, borderColor: cssVar('--text-light'), backgroundColor: 'rgba(127,127,127,0.10)', borderWidth: 2, fill: true, tension: 0, pointRadius: 0, pointHoverRadius: 4, pointBackgroundColor: cssVar('--steam-blue') }] },
            options: {
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    y: { beginAtZero: true, ticks: moneyTicks(), grid: { color: gridColor }, border: { display: false } },
                    x: { grid: { display: false }, border: { display: false }, ticks: X_TICKS }
                },
                plugins: { legend: { display: false }, title: chartTitle(t('chartCumSpendTitle').replace('{cur}', cur)), tooltip: moneyTooltip() }
            }
        });
        return;
    }

    const counts = {};
    games.forEach(g => {
        const k = periodKey(g.date, gran);
        if (k) counts[k] = (counts[k] || 0) + 1;
    });
    const labels = fillPeriods(Object.keys(counts).sort((a, b) => {
        const va = periodSortValue(a, gran), vb = periodSortValue(b, gran);
        return va < vb ? -1 : va > vb ? 1 : 0;
    }), gran);
    labels.forEach(l => { counts[l] = counts[l] || 0; });

    if (type === 'spend') {
        const cur = displayCurrency(), rate = rates[cur] || 1;
        const sums = {};
        games.forEach(g => { const k = periodKey(g.date, gran); if (k) sums[k] = (sums[k] || 0) + gameChf(g) / rate; });
        mainChart = new Chart(ctx, {
            type: 'bar',
            data: { labels: periodLabels(labels, gran), datasets: [{ label: cur, data: labels.map(l => Math.round((sums[l] || 0) * 100) / 100), backgroundColor: labels.map(l => l === periodKey(todayLocal(), gran) ? cssVar('--steam-blue') : cssVar('--text-dim')), hoverBackgroundColor: cssVar('--text-light'), borderRadius: 0, maxBarThickness: 28 }] },
            options: {
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, ticks: moneyTicks(), grid: { color: gridColor }, border: { display: false } },
                    x: { grid: { display: false }, border: { display: false }, ticks: X_TICKS }
                },
                plugins: { legend: { display: false }, title: chartTitle(t('chartSpendTitle').replace('{gran}', gran).replace('{cur}', cur)), tooltip: moneyTooltip() }
            }
        });
    } else if (type === 'purchases') {
        const maxCount = Math.max(1, ...labels.map(l => counts[l]));
        mainChart = new Chart(ctx, {
            type: 'bar',
            data: { labels: periodLabels(labels, gran), datasets: [{ data: labels.map(l => counts[l]), backgroundColor: labels.map(l => l === periodKey(todayLocal(), gran) ? cssVar('--steam-blue') : cssVar('--text-dim')), hoverBackgroundColor: cssVar('--text-light'), borderRadius: 0, maxBarThickness: 28 }] },
            options: {
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, ticks: { stepSize: niceStepSize(maxCount), precision: 0 }, grid: { color: gridColor }, border: { display: false } },
                    x: { grid: { display: false }, border: { display: false }, ticks: X_TICKS }
                },
                plugins: { legend: { display: false }, title: chartTitle(`Games bought per ${gran}`) }
            }
        });
    } else {
        let running = 0;
        const cumData = labels.map(l => (running += counts[l]));
        const maxTotal = Math.max(1, ...cumData);
        mainChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: periodLabels(labels, gran),
                datasets: [{
                    data: cumData,
                    borderColor: cssVar('--steam-blue'),
                    borderWidth: 2,
                    fill: false,
                    tension: 0,
                    pointBackgroundColor: cssVar('--steam-blue'),
                    pointRadius: 0,
                    pointHoverRadius: 4
                }]
            },
            options: {
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, ticks: { stepSize: niceStepSize(maxTotal), precision: 0 }, grid: { color: gridColor }, border: { display: false } },
                    x: { grid: { display: false }, border: { display: false }, ticks: X_TICKS }
                },
                plugins: { legend: { display: false }, title: chartTitle(t('chartCumulative')) }
            }
        });
    }
}

// Chart -> PNG on the panel colour (the raw canvas is transparent), with a small credit line
function exportChartPng(chart, filename) {
    if (!chart || !chart.canvas) { showToastText('Chart is not ready yet.'); return; }
    const src = chart.canvas;
    const extra = Math.round(28 * (window.devicePixelRatio || 1));
    const c = document.createElement('canvas');
    c.width = src.width; c.height = src.height + extra;
    const ctx = c.getContext('2d');
    ctx.fillStyle = cssVar('--bg-panel') || '#181c23';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(src, 0, 0);
    ctx.fillStyle = cssVar('--text-dim') || '#78829a';
    ctx.font = `${Math.round(11 * (window.devicePixelRatio || 1))}px ${CANVAS_NUM}`;
    ctx.textAlign = 'right';
    ctx.fillText('backlogwallet.com', c.width - 12, c.height - Math.round(9 * (window.devicePixelRatio || 1)));
    savePng(c, filename);
}
function exportMainChart() {
    exportChartPng(mainChart, `backlog-wallet-${$('chartType').value}.png`);
}

// ---- Receipt: the purchases of a period drawn as a shop receipt (PNG) ----
const RECEIPT_W = 576;              // CSS px, roughly an 80 mm till roll
const RECEIPT_MAX_ITEMS = 600;      // longer lists show the newest ones; totals always count everything
let receiptCanvas = null, receiptPeriodValue = 'all';

function receiptGames(period) {
    const dated = (g) => /^\d{4}-\d{2}-\d{2}$/.test(g.date || '');
    const list = games.filter(g => period === 'all' ? true : (dated(g) && g.date.slice(0, 4) === period));
    // oldest first, like a till roll; games without a date go last
    return list.slice().sort((a, b) => {
        const da = dated(a) ? a.date : '9999', db = dated(b) ? b.date : '9999';
        return da < db ? -1 : da > db ? 1 : 0;
    });
}

function receiptYears() {
    return [...new Set(games.map(g => (g.date || '').slice(0, 4)).filter(y => /^\d{4}$/.test(y)))].sort().reverse();
}

function wrapReceiptText(ctx, text, maxW, maxLines) {
    const words = String(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    const push = (w) => {
        // a single word wider than the line is cut into pieces
        while (ctx.measureText(w).width > maxW) {
            let n = w.length;
            while (n > 1 && ctx.measureText(w.slice(0, n)).width > maxW) n--;
            lines.push(w.slice(0, n)); w = w.slice(n);
        }
        return w;
    };
    words.forEach(w => {
        const test = cur ? cur + ' ' + w : w;
        if (ctx.measureText(test).width <= maxW) { cur = test; return; }
        if (cur) lines.push(cur);
        cur = push(w);
    });
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
        const keep = lines.slice(0, maxLines);
        let last = keep[maxLines - 1] + '…';
        while (ctx.measureText(last).width > maxW && last.length > 2) last = last.slice(0, -2) + '…';
        keep[maxLines - 1] = last;
        return keep;
    }
    return lines.length ? lines : [''];
}

// draw=false only measures and returns the height
function layoutReceipt(ctx, period, draw) {
    const INK = '#1d1b17', SOFT = '#5f5a51', PAPER = '#f7f4ec';
    const PAD = 34, W = RECEIPT_W, L = PAD, Rx = W - PAD, CW = W - PAD * 2;
    const cur = ($('totalCurrency') && $('totalCurrency').value) || 'EUR';
    const rate = rates[cur] || 1;
    const money = (chf) => amt((chf / rate).toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    const all = receiptGames(period);
    const shown = all.length > RECEIPT_MAX_ITEMS ? all.slice(all.length - RECEIPT_MAX_ITEMS) : all;
    const totalChf = all.reduce((t, g) => t + gameChf(g), 0);
    const deadChf = all.filter(isWaiting).reduce((t, g) => t + gameChf(g), 0);
    let y = 0;

    const font = (w, px) => { ctx.font = `${w} ${px}px ${CANVAS_MONO}`; };
    const text = (str, x, baseline, align, color) => {
        if (!draw) return;
        ctx.fillStyle = color || INK; ctx.textAlign = align || 'left'; ctx.fillText(str, x, baseline);
    };
    const rule = (gapAbove, gapBelow, double) => {
        y += gapAbove;
        if (draw) { ctx.fillStyle = INK; ctx.fillRect(L, y, CW, 1.5); if (double) ctx.fillRect(L, y + 4, CW, 1.5); }
        y += (double ? 5.5 : 1.5) + gapBelow;
    };
    const pair = (label, value, px, weight, color) => {
        font(weight || 400, px || 14); y += (px || 14) + 7;
        text(label, L, y, 'left', color); text(value, Rx, y, 'right', color);
    };

    if (draw) { ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, ctx.canvas.height / (ctx.getTransform().a || 1)); }

    // header
    y = 40;
    font(700, 28); y += 28; text('BACKLOG WALLET', W / 2, y, 'center');
    font(400, 13); y += 22; text('backlogwallet.com', W / 2, y, 'center', SOFT);
    y += 22;
    const periodLabel = period === 'all' ? 'All time' : period;
    pair('RECEIPT', periodLabel.toUpperCase());
    pair('Printed', new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }));
    const nick = (userProfile && userProfile.nickname) || '';
    if (nick) pair('Customer', nick.length > 28 ? nick.slice(0, 27) + '…' : nick);
    pair('Amounts in', cur);
    rule(16, 14);

    // items
    if (shown.length < all.length) {
        font(400, 13); y += 18;
        text(`+ ${all.length - shown.length} earlier purchases, counted in the total`, L, y, 'left', SOFT);
        y += 10;
    }
    shown.forEach(g => {
        const price = hasPrice(g) ? money(gameChf(g)) : 'no price';
        font(500, 15);
        const pw = ctx.measureText(price).width;
        const lines = wrapReceiptText(ctx, g.name || '(no name)', CW - pw - 18, 2);
        lines.forEach((ln, i) => {
            y += 15 + (i ? 4 : 8);
            text(ln, L, y);
            if (i === 0) text(price, Rx, y, 'right');
        });
        const sub = [/^\d{4}-\d{2}-\d{2}$/.test(g.date || '') ? g.date : 'no date', platformMeta(g.source || 'Steam').label()];
        if (hasPrice(g) && g.currency && g.currency !== cur && !amountsHidden) sub.push(`paid ${(Number(g.price) || 0).toFixed(2)} ${g.currency}`);
        font(400, 12.5); y += 12.5 + 5;
        text(sub.join(' · '), L, y, 'left', SOFT);
        y += 6;
    });

    rule(14, 4);
    pair('ITEMS', String(all.length));

    // breakdown by store, like the tax table at the bottom of a receipt
    const byStore = {};
    all.forEach(g => {
        const k = platformMeta(g.source || 'Steam').label();
        (byStore[k] = byStore[k] || { n: 0, chf: 0 }); byStore[k].n++; byStore[k].chf += gameChf(g);
    });
    rule(12, 4);
    font(400, 12.5); y += 12.5 + 8;
    text('STORE', L, y, 'left', SOFT); text('GAMES', Rx - 150, y, 'right', SOFT); text('AMOUNT', Rx, y, 'right', SOFT);
    Object.entries(byStore).sort((a, b) => b[1].chf - a[1].chf).forEach(([name, v]) => {
        font(400, 14); y += 14 + 7;
        text(name, L, y); text(String(v.n), Rx - 150, y, 'right'); text(money(v.chf), Rx, y, 'right');
    });
    rule(14, 4);
    pair('of which dead backlog', money(deadChf), 14, 400, SOFT);

    // total
    rule(14, 6, true);
    font(700, 24); y += 24 + 6;
    text('TOTAL', L, y); text(`${money(totalChf)} ${cur}`, Rx, y, 'right');
    rule(14, 0, true);

    // barcode: decorative, the same library always gives the same bars
    y += 28;
    let h = 2166136261;
    const seed = `${period}|${all.length}|${totalChf.toFixed(2)}|${all.map(g => g.id || g.name).join(',')}`;
    for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    const bars = [];
    let bw = 0;
    while (bw < 300) { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0; const bar = 1 + (h % 3), gap = 1 + ((h >>> 3) % 3); bars.push([bar, gap]); bw += bar + gap; }
    if (draw) {
        let x = (W - bw) / 2;
        ctx.fillStyle = INK;
        bars.forEach(([bar, gap]) => { ctx.fillRect(x, y, bar, 58); x += bar + gap; });
    }
    y += 58;
    font(400, 12.5); y += 12.5 + 8;
    text(`BW ${period === 'all' ? 'ALL' : period} ${String(all.length).padStart(4, '0')}`, W / 2, y, 'center', SOFT);

    // footer
    y += 18;
    font(500, 14); y += 14 + 8; text('THANK YOU', W / 2, y, 'center');
    font(400, 13); y += 13 + 6; text('Now go play something.', W / 2, y, 'center', SOFT);
    y += 44;
    return Math.ceil(y);
}

function buildReceiptCanvas(period) {
    const scratch = document.createElement('canvas').getContext('2d');
    const H = layoutReceipt(scratch, period, false);
    // phones refuse very large canvases (iOS: about 16.7 million pixels), so long receipts get a smaller scale
    const scale = Math.max(0.5, Math.min(2, Math.sqrt(16000000 / (RECEIPT_W * H)), 32000 / H));
    const c = document.createElement('canvas');
    c.width = Math.round(RECEIPT_W * scale);
    c.height = Math.round(H * scale);
    const ctx = c.getContext('2d');
    ctx.scale(scale, scale);
    ctx.textBaseline = 'alphabetic';
    layoutReceipt(ctx, period, true);
    return c;
}

function openReceipt(period) {
    const sel = $('receiptPeriod');
    if (!sel) return;
    const years = receiptYears();
    sel.innerHTML = `<option value="all">All time</option>` + years.map(y => `<option value="${y}">${y}</option>`).join('');
    sel.value = (period && (period === 'all' || years.includes(period))) ? period : 'all';
    $('receiptOverlay').style.display = 'flex';
    renderReceiptPreview();
}

function closeReceipt() {
    $('receiptOverlay').style.display = 'none';
}

function renderReceiptPreview() {
    const period = $('receiptPeriod').value || 'all';
    receiptPeriodValue = period;
    const img = $('receiptImg'), empty = $('receiptEmpty'), btn = $('receiptDownloadBtn');
    const list = receiptGames(period);
    if (!list.length) {
        receiptCanvas = null;
        img.style.display = 'none'; empty.style.display = 'block'; btn.disabled = true;
        return;
    }
    empty.style.display = 'none'; btn.disabled = true;
    Promise.all([ensureCanvasFonts(), document.fonts && document.fonts.load ? document.fonts.load('400 13px "IBM Plex Mono"') : null])
        .catch(() => {})
        .then(() => {
            if (receiptPeriodValue !== period) return;   // the period changed while fonts were loading
            receiptCanvas = buildReceiptCanvas(period);
            img.src = receiptCanvas.toDataURL('image/png');
            img.style.display = 'block';
            const cur = ($('totalCurrency') && $('totalCurrency').value) || 'EUR';
            const total = list.reduce((t, g) => t + gameChf(g), 0) / (rates[cur] || 1);
            img.alt = `Receipt for ${period === 'all' ? 'all time' : period}: ${list.length} game${list.length === 1 ? '' : 's'}` +
                (amountsHidden ? '' : `, total ${total.toFixed(2)} ${cur}`);
            btn.disabled = false;
        });
}

function downloadReceipt() {
    // the canvas is ready before the tap, so the download/share sheet opens straight from it (iOS needs that)
    if (!receiptCanvas) return;
    savePng(receiptCanvas, `backlog-wallet-receipt-${receiptPeriodValue === 'all' ? 'all-time' : receiptPeriodValue}.png`);
}

function exportCSV() {
    if (libraryBlocked()) return;
    const rows = [['Name', 'Source', 'Ownership', 'Date', 'Price', 'Currency', 'PriceCHF', 'Status']];
    games.forEach(g => rows.push([g.name, g.source || 'Steam', g.ownership || 'digital', g.date || '', hasPrice(g) ? g.price : '', g.currency, hasPrice(g) ? (Number(g.priceChf) || 0).toFixed(2) : '', g.status || '']));
    // a cell starting with = + - @ would be run as a formula by spreadsheet apps, so it gets a leading apostrophe
    const csvCell = v => { let x = String(v); if (/^[=+\-@\t\r]/.test(x)) x = "'" + x; return `"${x.replace(/"/g, '""')}"`; };
    const csv = rows.map(r => r.map(csvCell).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'games-library.csv';
    a.click();
    // released a little later: Safari can drop the download if the link is revoked right away
    const href = a.href; setTimeout(() => URL.revokeObjectURL(href), 30000);
}

function updateCookieConsentTexts() {
    $('cookieConsentText').textContent = t('cookieConsentText');
    $('cookieMoreInfoBtn').textContent = 'Privacy';
    $('cookieAcceptBtn').textContent = t('cookieAcceptBtn');
}
async function clearLocalData() {
    if (!confirm(t('clearLocalConfirm') + (pendingSave ? ' Some changes are not saved to your account yet and will be lost.' : ''))) return;
    pendingSave = false; clearTimeout(saveRetryTimer);
    try { if (auth && currentUser) await auth.signOut(); } catch (e) {}
    try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
    // files kept for working offline, and the language files of the text reader
    try { if (window.caches) await Promise.all((await caches.keys()).map(k => caches.delete(k))); } catch (e) {}
    try { indexedDB.deleteDatabase('keyval-store'); } catch (e) {}
    location.href = '/';
}

function dismissStorageNotice() {
    try { localStorage.setItem('storageNoticeSeen', '1'); } catch (e) {}
    $('cookieConsent').style.display = 'none';
}
function initCookieConsent() {
    updateCookieConsentTexts();
    let seen = false;
    try { seen = !!(localStorage.getItem('storageNoticeSeen') || localStorage.getItem('cookieConsent')); } catch (e) {}
    if (!seen) {
        $('cookieConsent').style.display = 'flex';
    }
}

window.addEventListener('scroll', () => {
    $('backToTopBtn').hidden = window.scrollY <= 400;
}, { passive: true });

function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

let themePickedAt = 0;
function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
function applyTheme(theme, persist) {
    theme = (theme === 'light') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.querySelector('#themeToggleBtn i');
    if (icon) icon.className = (theme === 'light') ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    if (typeof syncAcctUI === 'function') syncAcctUI();
    const ps = document.getElementById('profTheme');
    if (ps) ps.value = theme;
    if (typeof Chart !== 'undefined') Chart.defaults.color = cssVar('--text-dim');
    if (persist) { localStorage.setItem('theme', theme); themePickedAt = Date.now(); }
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', theme === 'light' ? '#f1f2f6' : '#0b0c10'));
    try { if (typeof updateCharts === 'function') updateCharts(); } catch (e) {}
}
function toggleTheme() {
    const next = (document.documentElement.getAttribute('data-theme') === 'light') ? 'dark' : 'light';
    applyTheme(next, true);
    if (currentUser) { userProfile.theme = next; writeProfile(); }
}
// "/" jumps to the search box, like on most sites
document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (document.activeElement && document.activeElement.isContentEditable)) return;
    const box = document.getElementById('searchInput');
    if (!box || box.offsetParent === null) return;
    e.preventDefault();
    box.focus();
});

// no saved choice: follow the system setting
function systemTheme() { return (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark'; }
function initTheme() { applyTheme(localStorage.getItem('theme') || systemTheme(), false); }
if (window.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: light)');
    if (mq.addEventListener) mq.addEventListener('change', () => { if (!localStorage.getItem('theme')) initTheme(); });
}

function updateHomeGate() {
    const logged = !!currentUser;
    const verified = logged && (currentUser.emailVerified || currentUser.providerData.some(p => p.providerId !== 'password'));
    if (banGateActive) {
        if ($('homeApp')) $('homeApp').style.display = 'none';
        if ($('homeLanding')) $('homeLanding').style.display = 'none';
        if ($('verifyGate')) $('verifyGate').style.display = 'none';
        if ($('banGate')) $('banGate').style.display = 'block';
        return;
    }
    if ($('banGate')) $('banGate').style.display = 'none';
    if (document.getElementById('homeApp')) document.getElementById('homeApp').style.display = (logged && verified) ? 'block' : 'none';
    if (document.getElementById('homeLanding')) document.getElementById('homeLanding').style.display = logged ? 'none' : 'block';
    if (document.getElementById('verifyGate')) document.getElementById('verifyGate').style.display = (logged && !verified) ? 'block' : 'none';
}

function showBanGate(reason, until) {
    banGateActive = true;
    if ($('banGateReason')) $('banGateReason').textContent = reason || t('banGateNoReason');
    if ($('banGateUntil')) $('banGateUntil').textContent = until ? (t('banGateUntilPrefix') + ' ' + until.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) + '.') : t('banGatePermanent');
    updateHomeGate();
}

function dismissBanGate() {
    banGateActive = false;
    updateHomeGate();
    showView('home');
}

async function resendVerificationEmail() {
    if (!currentUser) return;
    try {
        await currentUser.sendEmailVerification();
        showToast('verifyEmailSent');
    } catch (e) {
        showToast(mapAuthError(e && e.code));
    }
}

async function recheckVerification() {
    if (!currentUser) return;
    try {
        await currentUser.reload();
        currentUser = auth.currentUser;
        if (currentUser && currentUser.emailVerified) {
            try { await currentUser.getIdToken(true); } catch (e) {}   // the login token still says "not verified" until it is renewed
            showToast('verifyNowVerified');
            updateHomeGate();
            updateAuthUI();
        } else {
            showToast('verifyStillNotVerified');
        }
    } catch (e) { showToast(mapAuthError(e && e.code)); }
}

function goRegister() { showView('auth'); setAuthMode('register'); }
function goLogin() { showView('auth'); setAuthMode('login'); }

// Saves the profile only. The game list has one way to the cloud, persistData, which merges.
async function writeProfile() {
    if (!(currentUser && db && syncBase)) return false;
    const profile = JSON.parse(JSON.stringify(userProfile));
    try {
        await db.collection('users').doc(currentUser.uid).set({ profile }, { merge: true });
        if (syncBase) syncBase.profile = profile;
        writeOfflineCopy();
        syncSharedLibrary();
        updateLeaderboardEntry();      // the ranking shows the nickname too
        return true;
    } catch (e) { console.warn('writeProfile', e); return false; }
}

// default store and currency for new games (saved in the profile, so they follow the account)
function defaultGameCurrency() {
    const c = userProfile && userProfile.defaultCurrency;
    return (c && getFullCurrencyList().includes(c)) ? c : 'EUR';
}
function defaultGameSource() {
    const src = userProfile && userProfile.defaultSource;
    return (src && PLATFORM_META[src]) ? src : 'Steam';
}
function applyGameFormDefaults() {
    if (editingIndex !== -1) return;
    if ($('gameCurrency')) $('gameCurrency').value = defaultGameCurrency();
    if ($('gameSource')) $('gameSource').value = defaultGameSource();
    if ($('goalCurrency')) $('goalCurrency').value = defaultGameCurrency();
}
function fillDefaultSelects() {
    const ds = $('profDefSource'), dc = $('profDefCurrency');
    if (ds && $('gameSource') && !ds.options.length) ds.innerHTML = $('gameSource').innerHTML;
    if (dc && $('gameCurrency') && !dc.options.length) dc.innerHTML = $('gameCurrency').innerHTML;
    if (ds) ds.value = defaultGameSource();
    if (dc) dc.value = defaultGameCurrency();
}

function applyProfile() {
    fillDefaultSelects();
    applyGameFormDefaults();
    const nick = (userProfile && userProfile.nickname) ? userProfile.nickname : '';
    if ($('profNickname')) $('profNickname').value = nick;
    if ($('profCurrency')) $('profCurrency').value = (userProfile && userProfile.currency) || $('totalCurrency').value;
    const th = (userProfile && userProfile.theme) ? userProfile.theme : (localStorage.getItem('theme') || systemTheme());
    applyTheme(th, false);
    // only a real choice is remembered; without one the app keeps following the system setting
    if (userProfile && userProfile.theme) localStorage.setItem('theme', th);
    if ($('loggedEmail') && currentUser) $('loggedEmail').textContent = nick || currentUser.email;
    if (userProfile && userProfile.currency) {
        $('totalCurrency').value = userProfile.currency;
        localStorage.setItem('totalCurrencyManual', userProfile.currency);
        updateTotalDisplay();
        renderTable();
    }
}

function updateAccountMetaUI() {
    const el = $('accRegisteredAt');
    if (!el) return;
    if (myRegisteredAt) {
        const d = new Date(myRegisteredAt);
        el.textContent = isNaN(d) ? '-' : d.toLocaleString(currentLang, { dateStyle: 'medium', timeStyle: 'short' });
    } else {
        el.textContent = '-';
    }
}

(function () {
    const pf = document.getElementById('profileForm');
    if (!pf) return;
    pf.addEventListener('submit', async function (e) {
        e.preventDefault();
        const msg = $('profileMsg'); msg.className = 'auth-msg';
        if (libraryBlocked()) return;
        const newNick = $('profNickname').value.trim().slice(0, 32);
        if (newNick && isBadNickname(newNick)) { msg.textContent = t('authErrNickname'); msg.className = 'auth-msg show error'; return; }
        const oldNick = (syncBase && syncBase.profile && syncBase.profile.nickname) || '';      // the one the account holds
        // a changed nickname must be free; its record is claimed before the profile is saved
        if (db && currentUser && newNick && newNick !== oldNick) {
            try {
                if (await nicknameTaken(newNick)) {
                    msg.textContent = t('authErrNicknameTaken'); msg.className = 'auth-msg show error';
                    return;
                }
                await claimNickname(newNick, currentUser.uid);
            } catch (err) {
                console.warn(err);
                msg.textContent = t('authErrGeneric'); msg.className = 'auth-msg show error';
                return;
            }
        }
        userProfile.nickname = newNick;
        userProfile.currency = $('profCurrency').value;
        userProfile.theme = $('profTheme').value;
        if ($('profDefSource')) userProfile.defaultSource = $('profDefSource').value;
        if ($('profDefCurrency')) userProfile.defaultCurrency = $('profDefCurrency').value;
        applyGameFormDefaults();
        $('totalCurrency').value = userProfile.currency;
        localStorage.setItem('totalCurrencyManual', userProfile.currency);
        updateTotalDisplay();
        renderTable();
        applyTheme(userProfile.theme, true);
        try {
            if (currentUser && currentUser.updateProfile) await currentUser.updateProfile({ displayName: userProfile.nickname });
            if (!await writeProfile()) throw new Error('profile');
            // release the previous nickname record so the name can be used again
            if (db && currentUser) await releaseNickname(oldNick, currentUser.uid, newNick);
            if ($('loggedEmail')) $('loggedEmail').textContent = userProfile.nickname || (currentUser ? currentUser.email : '');
            updateUserChip();
            msg.textContent = t('profileSaved'); msg.className = 'auth-msg show ok';
            showToastText(t('profileSaved'));
        } catch (err) {
            console.warn(err);
            msg.textContent = t('authErrGeneric'); msg.className = 'auth-msg show error';
        }
    });
})();

function exportMyData() {
    if (libraryBlocked()) return;      // an empty file would look like a backup
    const data = {
        app: 'Backlog Wallet',
        exportedAt: new Date().toISOString(),
        account: currentUser ? { email: currentUser.email, uid: currentUser.uid } : null,
        profile: userProfile,
        games: games,
        wishGoals: wishGoals,
        settings: { rankingOptIn: rankingOptIn, publicShare: publicShareEnabled },
        records: {
            registeredAt: userMeta.registeredAt || null,
            termsAcceptedAt: userMeta.termsAcceptedAt || null,
            termsVersion: userMeta.termsVersion || null,
            nicknameRecord: (userProfile && userProfile.nickname) ? { nickname: userProfile.nickname, accountId: currentUser ? currentUser.uid : null } : null
        },
        note: 'Public ranking entry (nickname, total value in EUR, number of games) is derived from the data above and exists only while rankingOptIn is true.'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'backlog-wallet-backup.json';
    a.click();
    // released a little later: Safari can drop the download if the link is revoked right away
    const href = a.href; setTimeout(() => URL.revokeObjectURL(href), 30000);
}

async function handleImportFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = ''; // allow picking the same file again later
    if (!file || libraryBlocked()) return;
    if (file.size > MAX_IMPORT_BYTES) { showToastText(t('importTooBig')); return; }
    let data;
    try {
        const text = await file.text();
        data = JSON.parse(text);
    } catch (e) {
        showToastText(t('importInvalidFile'));
        return;
    }
    if (!data || !Array.isArray(data.games)) {
        showToastText(t('importInvalidFile'));
        return;
    }

    // A game is already here when its id is, or, without that, when the same title from the same store is.
    // Games inside the file are not compared by title: a backup may hold one game bought twice.
    const cleanId = (g) => (g && typeof g.id === 'string' && /^[\w-]{1,64}$/.test(g.id)) ? g.id : '';
    const titleStore = (g) => String(g.name || '').trim().toLowerCase() + '|' + (PLATFORM_META[g.source] ? g.source : 'Steam');
    const wholeGame = (g) => [titleStore(g), g.date, g.price, g.currency].join('|');
    const fileIds = new Set(data.games.map(cleanId).filter(Boolean));
    const usedIds = new Set(games.map(g => g.id));
    const existing = new Set(games.filter(g => !fileIds.has(g.id)).map(titleStore));
    const seenNoId = new Set();
    let added = 0, skipped = 0, duplicates = 0;

    data.games.forEach(g => {
        try {
            if (!g || typeof g.name !== 'string' || !g.name.trim()) { skipped++; return; }
            const name = g.name.trim().slice(0, 150);
            // a currency the app does not know: the game comes in without a price rather than with a wrong one
            let currency = String(g.currency || 'EUR').toUpperCase();
            const unknownCurrency = !getFullCurrencyList().includes(currency);
            if (unknownCurrency) currency = 'EUR';
            const noPrice = unknownCurrency || g.price === null || g.price === undefined || g.price === '';
            const price = noPrice ? null : parseFloat(g.price);
            if (!noPrice && (isNaN(price) || price < 0 || isPriceTooHigh(price, currency))) { skipped++; return; }
            if (isSuspiciousGameName(name)) { skipped++; return; }
            const id = cleanId(g);
            if ((id && usedIds.has(id)) || existing.has(titleStore(g)) || (!id && seenNoId.has(wholeGame(g)))) { duplicates++; return; }

            const source = PLATFORM_META[g.source] ? g.source : 'Steam';
            const ownership = g.ownership === 'physical' ? 'physical' : 'digital';
            const validStatuses = ['completed', 'not_completed', 'in_progress', 'endless', 'wont_play'];
            const status = validStatuses.includes(g.status) ? g.status : null;
            const date = (typeof g.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(g.date)) ? g.date : '';
            // keep the value from the day it was bought, unless the file holds something out of proportion
            const nowChf = noPrice ? 0 : price * (rates[currency] || 1), savedChf = Number(g.priceChf);
            const priceChf = (savedChf > nowChf / 5 && savedChf < nowChf * 5) ? savedChf : nowChf;

            if (games.length >= MAX_GAMES) { skipped++; return; }
            const entry = { name, price, currency, source, date, ownership, status, priceChf, id: id || newGameId() };
            if (Number.isInteger(g.steamAppId) && g.steamAppId > 0) entry.steamAppId = g.steamAppId;
            games.push(entry);
            usedIds.add(entry.id);
            if (!id) seenNoId.add(wholeGame(g));
            added++;
        } catch (e) { skipped++; }
    });

    // savings goals are part of the backup too
    const goalKey = (g) => [String(g.name || '').trim().toLowerCase(), Number(g.targetAmount), g.currency].join('|');
    const haveGoals = new Set(wishGoals.map(goalKey));
    let goalsAdded = 0;
    (Array.isArray(data.wishGoals) ? data.wishGoals : []).slice(0, 200).forEach(g => {
        if (!g || typeof g.name !== 'string') return;
        const goal = { id: newId('w'), name: g.name.trim().slice(0, 150), targetAmount: Number(g.targetAmount), currency: String(g.currency || '').toUpperCase(), savedAmount: Math.max(0, Number(g.savedAmount) || 0) };
        if (!goal.name || !isFinite(goal.targetAmount) || goal.targetAmount <= 0 || !isFinite(goal.savedAmount) || isSuspiciousGameName(goal.name)) return;
        if (!getFullCurrencyList().includes(goal.currency)) goal.currency = 'EUR';
        if (haveGoals.has(goalKey(goal))) return;
        haveGoals.add(goalKey(goal));
        wishGoals.push(goal);
        goalsAdded++;
    });

    if (added > 0) renderTable();
    if (goalsAdded > 0) renderGoals();
    if (added > 0 || goalsAdded > 0) persistData();
    const msg = t('importResult').replace('{added}', added).replace('{skipped}', skipped).replace('{dup}', duplicates);
    showToastText(msg + (goalsAdded ? ` Savings goals restored: ${goalsAdded}.` : ''));
}

async function deleteMyAccount() {
    if (!currentUser) return;
    if (libraryBlocked()) return;      // the backup saved before deleting would be empty
    if (!confirm(t('deleteAccountConfirm'))) return;
    // Firebase only lets a recently signed-in user delete the account; check before touching any data
    const lastSignIn = currentUser.metadata && currentUser.metadata.lastSignInTime ? Date.parse(currentUser.metadata.lastSignInTime) : 0;
    if (lastSignIn && (Date.now() - lastSignIn) > 4 * 60 * 1000) { alert(t('deleteNeedsRecentLogin')); return; }
    try { exportMyData(); } catch (e) {}
    closingAccount = true;
    try {
        if (db) {
            const uid = currentUser.uid;
            try { await db.collection('leaderboard').doc(uid).delete(); } catch (e) {}
            try { await db.collection('shared').doc(uid).delete(); } catch (e) {}
            await releaseNickname((userProfile && userProfile.nickname) || currentUser.displayName, uid);
            await db.collection('users').doc(uid).delete();
        }
        const goneUid = currentUser.uid;
        pendingSave = false; clearTimeout(saveRetryTimer);
        await currentUser.delete();
        try { ['bwPending:' + goneUid, 'steamLastImport:' + goneUid, 'steamProfile'].forEach(k => localStorage.removeItem(k)); } catch (e) {}
        games = [];
        userProfile = { nickname: '', currency: '', theme: '' };
        showToastText(t('accountDeleted'));
        showView('home');
    } catch (err) {
        console.warn(err.code);
        if (err.code === 'auth/requires-recent-login') alert(t('deleteNeedsRecentLogin'));
        else alert(t('authErrGeneric'));
    } finally {
        closingAccount = false;
    }
}

function onPriceSort(v) {
    if (v === 'desc') { sortKey = 'price'; sortDir = -1; }
    else if (v === 'asc') { sortKey = 'price'; sortDir = 1; }
    else if (v === 'dateNewest') { sortKey = 'date'; sortDir = -1; }
    else if (v === 'dateOldest') { sortKey = 'date'; sortDir = 1; }
    else if (v === 'nameAsc') { sortKey = 'name'; sortDir = 1; }
    else if (v === 'nameDesc') { sortKey = 'name'; sortDir = -1; }
    renderList();
}

async function updateLeaderboardEntry() {
    if (!db || !currentUser || !syncBase) return;      // not loaded: neither the total nor the opt-in is known
    if (!rankingOptIn) {
        // not opted in: make sure no entry exists (once per session is enough)
        if (!rankingCleaned) {
            rankingCleaned = true;
            try { await db.collection('leaderboard').doc(currentUser.uid).delete(); } catch (e) {}
        }
        return;
    }
    const uid = currentUser.uid, nickname = String((userProfile && userProfile.nickname) || '').trim().slice(0, 40);
    const totalEur = rates.EUR ? (games.reduce((t, g) => t + gameChf(g, 'EUR'), 0) / rates.EUR) : 0;
    const entry = { nickname, totalEur: Math.round(totalEur * 100) / 100, gamesCount: games.length };
    const send = () => db.collection('leaderboard').doc(uid).set(Object.assign({ updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, entry));
    try {
        // refused when the nickname has no record yet: make sure it has one and try once more
        try { await send(); } catch (e) { await claimNickname(nickname, uid); await send(); }
        return true;
    } catch (e) { console.warn('ranking entry', e && e.code); return false; }
}

function initYearReview() {
    const years = Array.from(new Set(games.map(g => (g.date || '').slice(0, 4)).filter(Boolean))).sort().reverse();
    const currentYear = String(new Date().getFullYear());
    if (!years.includes(currentYear)) years.unshift(currentYear);

    const sel = $('yearReviewSelect');
    const prevMain = sel.value;
    sel.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('') + `<option value="all">${t('yrAllTime')}</option>`;
    if (years.includes(prevMain) || prevMain === 'all') sel.value = prevMain;
    // early in January there is nothing to review in the new year yet
    else if (years[1] && !games.some(g => (g.date || '').startsWith(currentYear))) sel.value = years[1];

    const cmp = $('yearCompareSelect');
    if (cmp) {
        const prevCmp = cmp.value;
        cmp.innerHTML = `<option value="">${t('yrCompareNone')}</option>` +
            years.map(y => `<option value="${y}">${y}</option>`).join('');
        if (years.includes(prevCmp)) cmp.value = prevCmp;
        else if (!prevCmp && !cmp.dataset.picked && years.length > 1) {
            // default to the year right before the selected one, when it exists
            const idx = years.indexOf(sel.value);
            if (idx > -1 && years[idx + 1]) cmp.value = years[idx + 1];
        }
    }
    renderYearReview();
}

// so the card and the comparison can never drift apart
// untilMd ("11-21") keeps only purchases up to that day of the year, for comparing a year in progress fairly
function yearStats(year, untilMd) {
    let yGames = year === 'all' ? games.slice() : games.filter(g => (g.date || '').startsWith(year));
    if (untilMd) yGames = yGames.filter(g => (g.date || '').slice(5, 10) <= untilMd);
    const totalChf = yGames.reduce((s, g) => s + gameChf(g), 0);

    const platformCounts = {};
    yGames.forEach(g => { const p = g.source || 'Steam'; platformCounts[p] = (platformCounts[p] || 0) + 1; });
    const topPlatform = Object.entries(platformCounts).sort((a, b) => b[1] - a[1])[0] || null;

    const monthCounts = {};
    yGames.forEach(g => { const m = (g.date || '').slice(0, 7); if (m) monthCounts[m] = (monthCounts[m] || 0) + 1; });
    const topMonth = Object.entries(monthCounts).sort((a, b) => b[1] - a[1])[0] || null;

    const priciest = yGames.filter(hasPrice).sort((a, b) => gameChf(b) - gameChf(a))[0] || null;
    const completed = yGames.filter(g => g.status === 'completed').length;

    return {
        year, games: yGames, count: yGames.length, totalChf,
        avgChf: yGames.filter(hasPrice).length ? totalChf / yGames.filter(hasPrice).length : 0,
        topPlatform, topMonth, priciest, completed,
        physical: yGames.filter(g => g.ownership === 'physical').length
    };
}

// "2026-11-02" -> "2 Nov 2026" for reading; forms, sorting and exports keep the ISO date
function humanDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return iso || '';
    return `${parseInt(m[3], 10)} ${monthLabel(`${m[1]}-${m[2]}`)} ${m[1]}`;
}

function monthLabel(monthKey) {
    const monthNames = {
        en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    };
    if (!monthKey) return '-';
    const mIdx = parseInt(monthKey.slice(5, 7), 10) - 1;
    const names = monthNames[currentLang] || monthNames.en;
    return names[mIdx] || monthKey;
}

// "Mar" inside one year, "Mar 2024" when all years are shown together
function topMonthText(stats) { return stats.topMonth ? monthLabel(stats.topMonth[0]) + (stats.year === 'all' ? ' ' + stats.topMonth[0].slice(0, 4) : '') : '-'; }
function gamesBought(n) { return `${n} ${n === 1 ? 'game' : 'games'} bought`; }

function renderYearReview() {
    const year = $('yearReviewSelect').value || String(new Date().getFullYear());
    const A = yearStats(year);
    const isAll = year === 'all';
    $('yrYear').textContent = isAll ? t('yrAllTime') : year;
    const cmpGroup = $('yearCompareSelect') && $('yearCompareSelect').closest('.input-group');
    if (cmpGroup) cmpGroup.style.display = isAll ? 'none' : '';
    $('yrTotalLabel').textContent = t(isAll ? 'yrTotalSpentAll' : 'yrTotalSpent');
    if ($('yrHeatmapWrap')) $('yrHeatmapWrap').style.display = isAll ? 'none' : '';

    if (A.count === 0) {
        $('yrEmptyMsg').style.display = 'block';
        $('yrTotal').innerHTML = moneyStr(0) + ` <small>${displayCurrency()}</small>`;
        $('yrGames').textContent = '0';
        $('yrTopPlatform').textContent = '-';
        $('yrTopMonth').textContent = '-';
        $('yrExpensive').innerHTML = '';
    } else {
        $('yrEmptyMsg').style.display = 'none';
        $('yrTotal').innerHTML = `${moneyStr(A.totalChf)} <small>${displayCurrency()}</small>`;
        $('yrGames').textContent = A.count;
        $('yrTopPlatform').textContent = A.topPlatform ? platformMeta(A.topPlatform[0]).label() : '-';
        $('yrTopMonth').textContent = A.topMonth ? `${topMonthText(A)} (${A.topMonth[1]})` : '-';
        $('yrExpensive').innerHTML = A.priciest
            ? `${t('yrMostExpensive')}: <strong style="color:var(--text-white);">${escapeHtml(A.priciest.name)}</strong> (${moneyStr(gameChf(A.priciest))} ${displayCurrency()})`
            : '';
    }

    renderYearComparison(A);
    if (!isAll) renderPurchaseHeatmap(A.year, A.games);
}

// Siatka jak kontrybucje na GitHubie - jedna kolumna na tydzien, jeden
// kwadracik na dzien, intensywnosc koloru wg liczby zakupow tego dnia.
function todayLocal() { return localDayKey(new Date()); }

// local calendar day as YYYY-MM-DD (toISOString() would shift the day back in time zones east of UTC)
function localDayKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function renderPurchaseHeatmap(year, yearGames) {
    const el = $('yrHeatmap');
    if (!el) return;

    const counts = {};
    yearGames.forEach(g => { if (g.date) counts[g.date] = (counts[g.date] || 0) + 1; });
    const maxCount = Math.max(1, ...Object.values(counts));

    const start = new Date(`${year}-01-01T00:00:00`);
    const end = new Date(`${year}-12-31T00:00:00`);
    // start the grid on the Sunday before 1 January so the week columns line up (like on GitHub)
    const gridStart = new Date(start);
    gridStart.setDate(gridStart.getDate() - gridStart.getDay());

    const weeks = [];
    let cur = new Date(gridStart);
    while (cur <= end) {
        const week = [];
        for (let d = 0; d < 7; d++) {
            const inYear = cur.getFullYear() === parseInt(year, 10);
            const key = localDayKey(cur);
            week.push({ date: key, count: inYear ? (counts[key] || 0) : null });
            cur.setDate(cur.getDate() + 1);
        }
        weeks.push(week);
    }

    const alphaFor = (count) => {
        if (!count) return 'var(--bg-input)';
        const ratio = count / maxCount;
        if (ratio > 0.75) return 'var(--steam-blue)';
        if (ratio > 0.5) return 'color-mix(in srgb, var(--steam-blue) 75%, var(--bg-input))';
        if (ratio > 0.25) return 'color-mix(in srgb, var(--steam-blue) 50%, var(--bg-input))';
        return 'color-mix(in srgb, var(--steam-blue) 28%, var(--bg-input))';
    };

    const monthLabels = [];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
        const firstValid = week.find(d => d.count !== null);
        if (firstValid) {
            const m = parseInt(firstValid.date.slice(5, 7), 10) - 1;
            if (m !== lastMonth) { monthLabels.push({ wi, m }); lastMonth = m; }
        }
    });

    const colStep = 'calc((var(--hm, 12px) + 3px) * '; // column + gap, the same as .heatmap-grid
    const monthRow = `<div class="heatmap-months" style="width:${colStep}${weeks.length});">` +
        monthLabels.map(({ wi, m }) =>
            `<span style="left:${colStep}${wi});">${escapeHtml(monthLabel(`${year}-${String(m + 1).padStart(2, '0')}`))}</span>`
        ).join('') +
        `</div>`;

    const grid = `<div class="heatmap-grid">` +
        weeks.map(week => `<div class="heatmap-col">` +
            week.map(d => d.count === null
                ? `<i class="heatmap-cell heatmap-cell-empty"></i>`
                : `<button type="button" class="heatmap-cell${d.count > 0 ? ' heatmap-cell-active' : ''}"${d.count > 0 ? '' : ' tabindex="-1"'} style="background:${alphaFor(d.count)}" title="${humanDate(d.date)}: ${d.count}" aria-label="${humanDate(d.date)}: ${d.count} bought" onclick="showHeatmapDay('${d.date}', ${d.count})" onmouseenter="showHeatmapDay('${d.date}', ${d.count})"></button>`
            ).join('') +
            `</div>`
        ).join('') +
        `</div>`;

    el.innerHTML = monthRow + grid;
    // on a narrow screen the year does not fit, so start the scroll at the current month instead of January
    el.scrollLeft = 0;
    if (String(year) === String(new Date().getFullYear()) && el.scrollWidth > el.clientWidth) {
        const todayWeek = weeks.findIndex(w => w.some(d => d.date === todayLocal()));
        const col = el.querySelectorAll('.heatmap-col')[todayWeek];
        if (col) el.scrollLeft = Math.max(0, col.offsetLeft - el.offsetLeft + col.offsetWidth * 4 - el.clientWidth);
    }
    const detail = $('yrHeatmapDetail');
    if (detail) detail.innerHTML = '';
}

function showHeatmapDay(date, count) {
    const detail = $('yrHeatmapDetail');
    if (!detail) return;
    detail.innerHTML = count > 0
        ? t('yrHeatmapDayCount').replace('{date}', `<strong>${escapeHtml(humanDate(date))}</strong>`).replace('{count}', count === 1 ? '1 game' : `${count} games`)
        : t('yrHeatmapDayNone').replace('{date}', `<strong>${escapeHtml(humanDate(date))}</strong>`);
}

function renderYearComparison(A) {
    const wrap = $('yrCompareWrap');
    if (!wrap) return;
    const cmpSel = $('yearCompareSelect');
    const otherYear = cmpSel ? cmpSel.value : '';

    if (!otherYear || otherYear === A.year || A.year === 'all') { wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';

    const B = yearStats(otherYear);

    // spending going up is the "bad" direction for a wallet, so the arrow colours follow that
    const rows = [
        { key: 'yrTotalSpent', a: moneyStr(A.totalChf) + ' ' + displayCurrency(), b: moneyStr(B.totalChf) + ' ' + displayCurrency(), va: A.totalChf, vb: B.totalChf, money: true },
        { key: 'yrGamesLabel', a: A.count, b: B.count, va: A.count, vb: B.count },
        { key: 'yrAvgPrice', a: moneyStr(A.avgChf) + ' ' + displayCurrency(), b: moneyStr(B.avgChf) + ' ' + displayCurrency(), va: A.avgChf, vb: B.avgChf, money: true },
        { key: 'yrCompletedLabel', a: A.completed, b: B.completed, va: A.completed, vb: B.completed, invert: true },
        { key: 'yrPlatformLabel', a: A.topPlatform ? platformMeta(A.topPlatform[0]).label() : '-', b: B.topPlatform ? platformMeta(B.topPlatform[0]).label() : '-' },
        { key: 'yrMonthLabel', a: A.topMonth ? monthLabel(A.topMonth[0]) : '-', b: B.topMonth ? monthLabel(B.topMonth[0]) : '-' }
    ];

    const col = (stats, side) => `
        <h4>${stats.year}</h4>
        ${rows.map(r => `
            <div class="yr-cmp-line">
                <span>${escapeHtml(t(r.key))}</span>
                <span>${escapeHtml(String(side === 'a' ? r.a : r.b))}</span>
            </div>`).join('')}`;

    $('yrCmpColA').innerHTML = col(A, 'a');
    $('yrCmpColB').innerHTML = col(B, 'b');

    // verdict block: the handful of deltas that actually mean something
    // the year in progress is compared with the same part of the other year (1 Jan to today's date)
    const now = new Date();
    const partial = A.year === String(now.getFullYear()) && Number(otherYear) < now.getFullYear();
    const todayMd = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const Bv = partial ? yearStats(otherYear, todayMd) : B;
    const periodNote = partial ? ` <span class="yr-verdict-note">1 Jan to ${now.getDate()} ${monthLabel(`${A.year}-${todayMd.slice(0, 2)}`)}</span>` : '';

    // colour only where a direction is good or bad: spending (less is good) and finished games (more is good)
    const deltaHtml = (labelKey, va, vb, suffix, invert, money, neutral) => {
        if (vb === 0 && va === 0) return '';
        const diff = va - vb;
        const pct = vb === 0 ? null : (diff / vb) * 100;
        let cls = 'flat';
        if (Math.abs(diff) > 0.005 && !neutral) cls = (diff > 0) ? (invert ? 'down' : 'up') : (invert ? 'up' : 'down');
        const arrow = Math.abs(diff) <= 0.005 ? '=' : (diff > 0 ? '▲' : '▼');
        const pctTxt = pct === null ? '' : ` (${pct > 0 ? '+' : ''}${pct.toFixed(0)}%)`;
        return `<div class="yr-cmp-line">
            <span>${escapeHtml(t(labelKey))}</span>
            <span class="yr-delta ${cls}">${arrow} ${money ? amt(Math.abs(diff).toLocaleString(currentLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })) : Math.abs(diff).toFixed(0)}${suffix}${pctTxt}</span>
        </div>`;
    };

    $('yrVerdict').innerHTML =
        `<div class="yr-verdict-title">${escapeHtml(t('yrVsTitle').replace('{a}', A.year).replace('{b}', B.year))}${periodNote}</div>` +
        deltaHtml('yrTotalSpent', chfToDisplay(A.totalChf), chfToDisplay(Bv.totalChf), ' ' + displayCurrency(), false, true) +
        deltaHtml('yrGamesLabel', A.count, Bv.count, '', false, false, true) +
        deltaHtml('yrAvgPrice', chfToDisplay(A.avgChf), chfToDisplay(Bv.avgChf), ' ' + displayCurrency(), false, true, true) +
        deltaHtml('yrCompletedLabel', A.completed, Bv.completed, '', true);
}

let yearsChartInstance = null;
function showAllYearsChart() {
    if (typeof Chart === 'undefined') { whenChartReady(showAllYearsChart); return; }
    const wrap = $('yrAllYearsWrap');
    if (!wrap) return;
    const open = wrap.style.display !== 'block';
    wrap.style.display = open ? 'block' : 'none';
    if (!open) return;

    const known = games.filter(hasDate).map(g => +g.date.slice(0, 4));
    if (!known.length) { wrap.style.display = 'none'; showToastText('Add a purchase date to your games first.'); return; }
    // years without a purchase keep their place, so a gap looks like a gap
    const firstY = Math.max(Math.min(...known), Math.max(...known) - 60);
    const years = Array.from({ length: Math.max(...known) - firstY + 1 }, (_, i) => String(firstY + i));
    const totals = years.map(y => Math.round(chfToDisplay(games.filter(g => (g.date || '').startsWith(y))
        .reduce((s, g) => s + gameChf(g), 0)) * 100) / 100);
    const counts = years.map(y => games.filter(g => (g.date || '').startsWith(y)).length);

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue('--steam-blue').trim() || '#7084ff';
    const dim = css.getPropertyValue('--text-dim').trim() || '#78829a';
    const border = css.getPropertyValue('--border').trim() || '#232a38';

    if (yearsChartInstance) yearsChartInstance.destroy();
    const ctx = $('yearsChart').getContext('2d');
    yearsChartInstance = new Chart(ctx, {
        data: {
            labels: years,
            datasets: [
                { type: 'bar', label: t('yrTotalSpent') + ` (${displayCurrency()})`, data: totals, backgroundColor: dim, borderRadius: 0, yAxisID: 'y', order: 1 },
                { type: 'line', label: t('yrGamesLabel'), data: counts, borderColor: accent, backgroundColor: accent, borderWidth: 2, pointRadius: 2, tension: 0, yAxisID: 'y1', order: 0 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { labels: { color: dim } }, tooltip: moneyTooltip((c) => c.dataset.yAxisID === 'y') },
            scales: {
                x: { ticks: { color: dim }, grid: { color: border } },
                y: { position: 'left', ticks: moneyTicks({ color: dim }), grid: { color: border } },
                y1: { position: 'right', ticks: { color: dim, precision: 0 }, grid: { drawOnChartArea: false } }
            }
        }
    });
}

// ---------------------------------------------------------------------------
// "Wrapped": the year as full-screen coloured slides that play by themselves.
// Every slide is drawn on one canvas that is 1080 units wide, from t = seconds since the slide opened.
// The saved picture is the same drawing in its end state, so it always matches the screen.
// ---------------------------------------------------------------------------
const WRAP_W = 1080, WRAP_X = 72, WRAP_IN = WRAP_W - WRAP_X * 2;
const WRAP_SECONDS = 5.5;     // how long a slide stays
const WRAP_END = 30;          // a moment when every entrance is over
let wrappedSlides = [];
let wrappedIndex = 0;
let wrapRun = null;           // the show in progress
const wrapFits = new Map();   // text sizes and line breaks already worked out

const wrapEase = (p) => 1 - Math.pow(1 - p, 4);
const wrapBack = (p) => 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2);
const wrapBounce = (p) => p < .36 ? 7.6 * p * p : p < .73 ? 7.6 * (p - .545) * (p - .545) + .74 : p < .91 ? 7.6 * (p - .82) * (p - .82) + .94 : 7.6 * (p - .955) * (p - .955) + .985;
const wrapAt = (t, start, length, ease = wrapEase) => ease(Math.min(1, Math.max(0, (t - start) / length)));
const wrapRnd = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

function wrapBox(c, x, y, w, h, r, fill) {
    if (w <= 0 || h <= 0) return;
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath();
    c.fillStyle = fill; c.fill();
}

// the largest size (up to `size`) at which the text fits the width in so many lines
function wrapFit(c, text, weight, size, max, lines) {
    const key = [text, weight, size, max, lines].join('|');
    if (wrapFits.has(key)) return wrapFits.get(key);
    const words = String(text).split(/\s+/), min = Math.min(size, 44);
    let s = size, rows, fits;
    for (;;) {
        c.font = `${weight} ${s}px ${CANVAS_SANS}`;
        rows = []; let row = '';
        words.forEach(w => {
            const next = row ? row + ' ' + w : w;
            if (row && c.measureText(next).width > max) { rows.push(row); row = w; } else row = next;
        });
        rows.push(row);
        fits = rows.length <= lines && rows.every(r => c.measureText(r).width <= max);
        if (fits || s <= min) break;
        s = Math.max(min, s * .94);
    }
    if (!fits) {
        const more = rows.length > lines;
        rows = rows.slice(0, lines).map((r, i, all) => {
            const cut = more && i === all.length - 1;
            if (!cut && c.measureText(r).width <= max) return r;
            let chars = Array.from(r);
            while (chars.length > 1 && c.measureText(chars.join('').trimEnd() + '…').width > max) chars.pop();
            return chars.join('').trimEnd() + '…';
        });
    }
    c.font = `${weight} ${s}px ${CANVAS_SANS}`;
    const f = { s, rows, lead: rows.map(r => c.measureText(r).actualBoundingBoxLeft || 0), w: Math.max(...rows.map(r => c.measureText(r).width)) };     // lead: big letters start exactly at the margin
    wrapFits.set(key, f);
    return f;
}

// a title takes fewer lines when that costs little size, so no single word is left on the last one
function wrapTitle(c, text, weight, size, max, lines) {
    const f = wrapFit(c, text, weight, size, max, lines);
    if (f.rows.length < 2) return f;
    const less = wrapFit(c, text, weight, size, max, f.rows.length - 1);
    return less.s > f.s * .72 && !less.rows.some(r => r.endsWith('…')) ? less : f;
}

// text that rises into place line by line; returns the y below it
function wrapType(c, text, x, y, o) {
    const { size, weight = 700, color, max = WRAP_IN, lines = 1, t = WRAP_END, at = 0, align = 'left', gap = 1.04 } = o;
    const f = wrapTitle(c, o.fit || text, weight, size, max, lines);
    const rows = o.fit ? [text] : f.rows, lh = f.s * gap;
    c.font = `${weight} ${f.s}px ${CANVAS_SANS}`;
    c.textAlign = align;
    c.fillStyle = color;
    rows.forEach((r, i) => {
        const p = wrapAt(t, at + i * .09, .7);
        if (p <= 0) return;
        const top = y + i * lh, left = align === 'left' ? x + f.lead[i] : x;
        if (p >= 1) { c.fillText(r, left, top + f.s * .84); return; }
        c.save();
        c.beginPath(); c.rect(0, top - f.s * .06, WRAP_W, f.s * 1.18); c.clip();
        c.fillText(r, left, top + f.s * .84 + (1 - p) * f.s * 1.2);
        c.restore();
    });
    c.textAlign = 'left';
    return y + (o.fit ? 1 : rows.length) * lh;
}

function wrapConfetti(c, t, H, colors) {
    const span = H * 1.4;
    for (let i = 0; i < 64; i++) {
        let y = (t - .5) * (300 + wrapRnd(i) * 300) - wrapRnd(i + 90) * span * .8;
        if (y < -40) continue;
        y = y % span - 40;
        c.save();
        c.translate(wrapRnd(i + 40) * WRAP_W + Math.sin(t * 1.6 + i) * 34, y);
        c.rotate(t * (wrapRnd(i + 7) * 4 - 2) + i);
        c.scale(1, Math.cos(t * 4 + i * 2));
        c.fillStyle = colors[i % colors.length];
        c.fillRect(-13, -20, 26, 40);
        c.restore();
    }
}

// v: t = seconds, H = height, top and bottom = the space free of buttons, s = the slide
const WRAP_DRAW = {
    intro(c, { t, H, bottom, s }) {
        const rowH = 330;
        c.font = `900 350px ${CANVAS_SANS}`;
        c.textAlign = 'left';
        if (!s.rowW) s.rowW = c.measureText(s.year).width + 80;
        c.fillStyle = '#4a65ff';
        for (let i = 0; i * rowH < H + rowH; i++) {
            const dir = i % 2 ? 1 : -1;
            const off = ((t * 60 * dir + i * 190) % s.rowW + s.rowW) % s.rowW - s.rowW;
            const enter = (1 - wrapAt(t, i * .06, 1.1)) * WRAP_W * 1.3 * -dir;
            for (let x = off; x < WRAP_W; x += s.rowW) c.fillText(s.year, x + enter, i * rowH + 250);
        }
        const f = wrapFit(c, s.year, 900, 420, WRAP_IN, 1), base = H * .53;
        c.font = `900 ${f.s}px ${CANVAS_SANS}`;
        c.fillStyle = '#d9ff43';
        Array.from(s.year).forEach((ch, i) => {
            const p = wrapAt(t, .45 + i * .11, .75, wrapBack);
            if (p > 0) c.fillText(ch, WRAP_X + f.lead[0] + c.measureText(s.year.slice(0, i)).width, base - (1 - p) * H * .7);
        });
        wrapType(c, s.sub, WRAP_X, base + 50, { size: 84, weight: 800, color: '#fff', t, at: 1.1 });
        if (!s.saved) wrapType(c, 'Backlog Wallet', WRAP_X, bottom - 60, { size: 44, color: '#fff', t, at: 1.3 });
    },

    spent(c, { t, top, bottom, s }) {
        const p = wrapAt(t, .2, 1.7);
        let y = wrapType(c, 'You spent', WRAP_X, top, { size: 76, color: s.ink, t });
        y = wrapType(c, p < 1 && !s.hidden ? s.fmt(s.n * p) : s.value, WRAP_X, y + 6, { size: 250, weight: 900, color: s.ink, t, at: .1, fit: s.value });
        y = wrapType(c, s.unit, WRAP_X, y, { size: 110, weight: 900, color: '#3350ff', t, at: .25 });
        if (s.sub) y = wrapType(c, s.sub, WRAP_X, y + 18, { size: 48, weight: 600, color: s.ink, t, at: .5 });
        const n = s.bars.length, gap = n > 6 ? 16 : 28, base = bottom - 62, room = Math.min(base - y - 80, 1050);
        const bw = Math.min(260, (WRAP_IN - gap * (n - 1)) / n), max = Math.max(...s.bars.map(b => b[1])) || 1;
        s.bars.forEach(([label, sum], i) => {
            const h = Math.max(10, sum / max * room) * wrapAt(t, .5 + i * .06, .8, wrapBack), x = WRAP_X + i * (bw + gap);
            wrapBox(c, x, base - h, bw, h, 14, sum === max ? '#3350ff' : s.ink);
            wrapType(c, label, x + bw / 2, base + 12, { size: 38, color: s.ink, align: 'center', max: bw + gap, t, at: .5 + i * .06 });
        });
    },

    games(c, { t, top, bottom, s }) {
        const p = wrapAt(t, .1, 1.5);
        let y = wrapType(c, 'You bought', WRAP_X, top, { size: 76, color: s.ink, t });
        y = wrapType(c, String(Math.round(s.n * p)), WRAP_X, y - 20, { size: 470, weight: 900, color: s.ink, t, fit: s.value, gap: .94 });
        y = wrapType(c, s.unit, WRAP_X, y + 10, { size: 110, weight: 900, color: '#fff', t, at: .2 });
        const rowH = 98, n = Math.min(s.names.length, Math.floor((bottom - y - 40) / rowH));
        const paint = [['#fff4e6', s.ink], ['#3350ff', '#fff'], ['#ffd02e', s.ink], [s.ink, '#fff'], ['#d9ff43', s.ink], ['#ff9ad5', s.ink]];
        for (let i = 0; i < n; i++) {
            const q = wrapAt(t, .5 + i * .14, .8, wrapBounce);
            if (t < .5 + i * .14) continue;
            const w = Math.min(WRAP_IN, Math.max(690 + wrapRnd(i + 3) * 246, wrapFit(c, s.names[i], 800, 46, 1e4, 1).w + 110)), x = WRAP_X + wrapRnd(i + 21) * (WRAP_IN - w), [fill, ink] = paint[i % paint.length];
            c.save();
            c.translate(x + w / 2, bottom - rowH * (i + .5) - (1 - q) * (bottom + 200));
            c.rotate((1 - q) * (i % 2 ? .3 : -.3));
            wrapBox(c, -w / 2, -45, w, 90, 12, fill);
            c.fillStyle = ink;
            c.fillRect(-w / 2 + 26, -45, 6, 90);
            wrapType(c, s.names[i], -w / 2 + 62, -28, { size: 46, weight: 800, color: ink, max: w - 100 });
            c.restore();
        }
    },

    source(c, { t, top, bottom, s }) {
        let y = wrapType(c, 'Most games came from', WRAP_X, top, { size: 76, color: '#fff', t });
        y = wrapType(c, s.value, WRAP_X, y + 6, { size: 270, weight: 900, color: '#ff9ad5', t, at: .1 });
        y = wrapType(c, s.sub, WRAP_X, y + 14, { size: 56, color: '#fff', t, at: .3 });
        const paint = ['#ff9ad5', '#d9ff43', '#ff6a3d', '#7fe0ff', '#ffd02e', '#1fc985', '#fff'];
        const n = s.list.length, gap = 24, room = bottom - y - 70, h = Math.min(250, (room - gap * (n - 1)) / n);
        const size = Math.min(72, h * .46);
        s.list.forEach(([name, count], i) => {
            const w = (WRAP_X + WRAP_IN * count / s.list[0][1]) * wrapAt(t, .5 + i * .12, 1), yy = bottom - n * (h + gap) + gap + i * (h + gap);
            wrapBox(c, -60, yy, w + 60, h, 28, paint[i % paint.length]);
            // the label goes on the bar, or next to it when the bar is too short
            const full = `${name}  ${count}`, end = WRAP_X + WRAP_IN * count / s.list[0][1];
            const inside = end - WRAP_X - 40 > WRAP_W - 40 - end || wrapFit(c, full, 800, size, 1e4, 1).w < end - WRAP_X - 40;
            const f = wrapFit(c, full, 800, size, 1e4, 1), fs = f.s * Math.min(1, (inside ? end - WRAP_X - 40 : WRAP_W - 68 - end) / f.w);
            c.font = `800 ${fs}px ${CANVAS_SANS}`;
            c.globalAlpha = wrapAt(t, .7 + i * .12, .4);
            c.fillStyle = inside ? s.bg : '#fff';
            c.fillText(`${name}  ${Math.round(count * wrapAt(t, .5 + i * .12, 1))}`, inside ? WRAP_X : w + 28, yy + h / 2 + fs * .35);
            c.globalAlpha = 1;
        });
    },

    priciest(c, { t, bottom, s }) {
        const f = wrapTitle(c, s.value, 900, 170, WRAP_IN, 3);
        const y0 = bottom - (76 * 1.04 + 10 + f.rows.length * f.s * 1.04 + (s.sub ? 18 + 52 * 1.04 : 0));
        // a price tag swinging on a string
        const h = Math.min(760, y0 * .6), w = h * .8, len = Math.max(150, y0 - h - 110);
        c.save();
        c.translate(WRAP_W * .54, (1 - wrapAt(t, 0, .7, wrapBack)) * -y0);
        c.rotate(.5 * Math.exp(-t * .9) * Math.cos(t * 3.4) + .05 * Math.sin(t * 1.5));
        c.strokeStyle = s.ink; c.lineWidth = 9;
        c.beginPath(); c.moveTo(0, -200); c.lineTo(0, len + 74); c.stroke();
        c.translate(0, len);
        c.fillStyle = '#ff3d24'; c.strokeStyle = '#ff3d24'; c.lineWidth = 36; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(-w * .2, 18); c.lineTo(w * .2, 18); c.lineTo(w / 2 - 18, h * .26); c.lineTo(w / 2 - 18, h - 18); c.lineTo(18 - w / 2, h - 18); c.lineTo(18 - w / 2, h * .26);
        c.closePath(); c.fill(); c.stroke();
        c.fillStyle = s.bg; c.beginPath(); c.arc(0, 74, 28, 0, 7); c.fill();
        c.strokeStyle = s.ink; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 74); c.stroke();
        const under = wrapType(c, s.price, 0, h * .4, { size: 190, weight: 900, color: '#fff', align: 'center', max: w - 70 });
        wrapType(c, s.unit, 0, Math.max(under, h * .62), { size: 80, weight: 800, color: '#fff', align: 'center', max: w - 70 });
        c.restore();
        let y = wrapType(c, 'Priciest purchase', WRAP_X, y0, { size: 76, color: s.ink, t, at: .4 });
        y = wrapType(c, s.value, WRAP_X, y + 10, { size: 170, weight: 900, color: s.ink, lines: 3, t, at: .5 });
        if (s.sub) wrapType(c, s.sub, WRAP_X, y + 18, { size: 52, color: s.ink, t, at: .8 });
    },

    first(c, { t, top, bottom, s }) {
        let y = wrapType(c, 'It all started with', WRAP_X, top, { size: 76, color: s.ink, t });
        y = wrapType(c, s.value, WRAP_X, y + 10, { size: 180, weight: 900, color: '#fff', lines: 3, t, at: .1 });
        // a tear-off calendar; the days before fly away
        const h = Math.min(780, bottom - y - 90), w = Math.min(WRAP_IN * .86, h * .94), cy = y + 60 + (bottom - y - 60) / 2;
        const leaf = (day, dx, dy, turn) => {
            c.save();
            c.translate(WRAP_W / 2 + dx, cy + dy); c.rotate(turn);
            wrapBox(c, -w / 2, -h / 2, w, h, 44, '#fff');
            wrapBox(c, -w / 2, -h / 2, w, h * .25, 44, '#ff3d24');
            c.fillStyle = '#ff3d24'; c.fillRect(-w / 2, -h / 2 + h * .15, w, h * .1);
            wrapType(c, s.month, 0, -h / 2 + h * .125 - 44, { size: 80, weight: 800, color: '#fff', align: 'center', max: w - 80 });
            wrapType(c, String(day), 0, -h / 2 + h * .29, { size: h * .62, weight: 900, color: s.ink, align: 'center', max: w - 60 });
            c.restore();
        };
        const rise = (1 - wrapAt(t, .2, .8, wrapBack)) * (bottom - y + 300);
        leaf(s.day, 0, rise, .035 * Math.sin(t * 1.4) - .04);
        for (let k = 2; k >= 0; k--) {
            const p = wrapAt(t, .95 + k * .3, .75, (q) => q * q);
            if (p < 1) leaf(s.day - 3 + k > 0 ? s.day - 3 + k : s.day + 28 + k, p * 1300 * (k % 2 ? -1 : 1), rise - p * 700, p * 1.5 * (k % 2 ? -1 : 1) - .04);
        }
    },

    month(c, { t, top, bottom, s }) {
        let y = wrapType(c, 'Your busiest month', WRAP_X, top, { size: 76, color: s.ink, t });
        y = wrapType(c, s.value, WRAP_X, y + 6, { size: 270, weight: 900, color: '#c9005f', t, at: .1 });
        y = wrapType(c, s.sub, WRAP_X, y + 14, { size: 60, weight: 800, color: s.ink, t, at: .3 });
        // one dot for every game
        const room = bottom - y - 60, n = Math.min(s.n, 400);
        let cols = 1;
        while (Math.ceil(n / cols) * Math.min(300, WRAP_IN / cols) > room) cols++;
        const cell = Math.min(300, WRAP_IN / cols), y1 = bottom - Math.ceil(n / cols) * cell, paint = ['#c9005f', s.ink, '#fff', '#ff4d2e', '#c9005f'];
        for (let i = 0; i < n; i++) {
            const col = i % cols, row = Math.floor(i / cols);
            const p = wrapAt(t, .5 + i / n * 1.3, .55, wrapBack);
            if (p <= 0) continue;
            c.fillStyle = paint[Math.floor(wrapRnd(i + 5) * paint.length)];
            c.beginPath();
            c.arc(WRAP_X + (col + .5) * cell, y1 + (row + .5) * cell, Math.max(0, cell * .41 * p * (1 + .09 * Math.sin(t * 2.6 - (col + row) * .6))), 0, 7);
            c.fill();
        }
    },

    done(c, { t, H, top, bottom, s }) {
        if (s.n) wrapConfetti(c, t, H, ['#ff5a1f', '#3350ff', '#fff', '#ffd02e', '#ff9ad5']);
        const y = wrapType(c, 'You finished', WRAP_X, top, { size: 76, color: s.ink, t });
        const y1 = bottom - 80 * 1.04 * 2, r = Math.min(WRAP_IN / 2, (y1 - y - 90) / 2) - 60, cx = WRAP_W / 2, cy = (y + y1) / 2;
        c.lineWidth = 116; c.lineCap = 'round';
        c.strokeStyle = '#fff'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
        const p = wrapAt(t, .3, 1.8);
        if (s.n) { c.strokeStyle = '#ff5a1f'; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s.n / s.of * p); c.stroke(); }
        const f = wrapFit(c, s.value, 900, 400, r * 1.5, 1);
        wrapType(c, String(Math.round(s.n * p)), cx, cy - f.s * .5, { size: 400, weight: 900, color: s.ink, align: 'center', max: r * 1.5, fit: s.value, t, at: .1 });
        wrapType(c, s.sub, WRAP_X, y1, { size: 80, weight: 800, color: s.ink, lines: 2, t, at: .6 });
    },

    outro(c, { t, top, bottom, s }) {
        if (!s.rows.length) { wrapType(c, s.sub, WRAP_X, top + 200, { size: 130, weight: 900, color: '#d9ff43', lines: 5, t }); return; }
        let y = wrapType(c, s.year, WRAP_X, top - 20, { size: 250, weight: 900, color: '#fff', t, gap: .98 });
        const gap = 22, h = Math.min(350, (bottom - y - 30 - gap * (s.rows.length - 1)) / s.rows.length);
        y += 30;
        let i = 0;
        s.rows.forEach((row, k) => row.forEach((tile, j) => {
            const w = (WRAP_IN - gap * (row.length - 1)) / row.length, p = wrapAt(t, .25 + i++ * .13, .7, wrapBack);
            if (p <= 0) return;
            c.save();
            c.translate(WRAP_X + j * (w + gap) + w / 2, y + k * (h + gap) + h / 2);
            c.scale(p, p);
            wrapBox(c, -w / 2, -h / 2, w, h, 40, tile.bg);
            wrapType(c, tile.label, 36 - w / 2, 28 - h / 2, { size: 42, color: tile.ink, max: w - 72 });
            let size = Math.min(150, h * .5), lines = 1;
            if (h > 250 && wrapFit(c, tile.value, 900, size, w - 72, 1).s < 92) { size = Math.min(100, (h - 112) / 2.1); lines = 2; }
            const f = wrapTitle(c, tile.value, 900, size, w - 72, lines);
            wrapType(c, tile.value, 36 - w / 2, h / 2 - 20 - f.rows.length * f.s * 1.04, { size, weight: 900, color: tile.ink, max: w - 72, lines });
            c.restore();
        }));
    }
};

const WRAP_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function buildWrappedSlides(year) {
    const A = yearStats(year);
    const all = year === 'all', yl = all ? t('yrAllTime') : year, cur = displayCurrency();
    const slides = [];
    // say: the same slide in words, for screen readers
    const add = (kind, bg, ink, say, data) => slides.push(Object.assign({ kind, bg, ink, say }, data));
    const when = (iso) => WRAP_MONTHS[+iso.slice(5, 7) - 1] + (all ? ' ' + iso.slice(0, 4) : '');

    const hello = t(all ? 'yrWrappedIntroAll' : 'yrWrappedIntro');
    add('intro', '#3350ff', '#ffffff', `${yl}. ${hello}`, { year: yl, sub: hello });
    if (A.count > 0) {
        const money = moneyStr(A.totalChf);
        let bars;
        if (all) {
            const years = Array.from(new Set(A.games.filter(hasDate).map(g => g.date.slice(0, 4)))).sort().slice(-10);
            bars = years.map(y => [years.length > 6 ? '’' + y.slice(2) : y, yearStats(y).totalChf]);
        } else {
            bars = WRAP_MONTHS.map((m, i) => [m[0], A.games.reduce((s, g) => s + (+(g.date || '').slice(5, 7) === i + 1 ? gameChf(g) : 0), 0)]);
        }
        const perGame = !amountsHidden && A.avgChf > 0 ? `${moneyStr(A.avgChf)} ${cur} a game on average` : '';
        add('spent', '#d9ff43', '#12140a', `You spent ${money} ${cur}. ${perGame}`, {
            value: money, unit: cur, n: A.totalChf, hidden: amountsHidden, fmt: moneyStr, sub: perGame, bars,
            tile: { label: 'Spent', value: `${money} ${cur}`, wide: true }
        });
        add('games', '#ff5a26', '#210b02', `You ${gamesBought(A.count).replace(/^(.*) bought$/, 'bought $1')}`, {
            value: String(A.count), n: A.count, unit: A.count === 1 ? 'game' : 'games',
            names: A.games.slice().sort((a, b) => gameChf(b) - gameChf(a)).slice(0, 12).map(g => g.name || ''),
            tile: { label: 'Games bought', value: String(A.count) }
        });
        // with a single game there is no favourite store, first game or busiest month to speak of
        const several = A.count > 1;
        const counts = {};
        A.games.forEach(g => { const name = platformMeta(g.source || 'Steam').label(); counts[name] = (counts[name] || 0) + 1; });
        const list = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
        const share = `${list[0][1]} of ${A.count} games`;
        if (several) add('source', '#17123d', '#ffffff', `Most games came from ${list[0][0]}, ${share}`, {
            value: list[0][0], sub: share, list, tile: { label: 'Most games from', value: list[0][0], bg: '#ff9ad5', ink: '#2b0920' }
        });
        if (A.priciest && gameChf(A.priciest) > 0) {
            const price = moneyStr(gameChf(A.priciest));
            const note = [platformMeta(A.priciest.source || 'Steam').label(), humanDate(A.priciest.date)].filter(Boolean).join(' · ');
            add('priciest', '#ffd02e', '#1f1600', `Priciest purchase: ${A.priciest.name}, ${price} ${cur}`, {
                value: A.priciest.name || '', price, unit: cur, sub: note, tile: { label: 'Priciest purchase', value: A.priciest.name || '', wide: true }
            });
        }
        const first = A.games.filter(hasDate).sort((a, b) => a.date.localeCompare(b.date))[0];
        if (several && first) add('first', '#0a9d61', '#03150d', `It all started with ${first.name}, ${humanDate(first.date)}`, {
            value: first.name || '', day: +first.date.slice(8, 10), month: when(first.date)
        });
        if (A.topMonth && A.topMonth[1] > 1) add('month', '#ff9ad5', '#2b0920', `Your busiest month: ${when(A.topMonth[0])}, ${gamesBought(A.topMonth[1])}`, {
            value: when(A.topMonth[0]), sub: gamesBought(A.topMonth[1]), n: A.topMonth[1],
            tile: { label: 'Busiest month', value: when(A.topMonth[0]), bg: '#3350ff', ink: '#ffffff' }
        });
        const pct = Math.round(A.completed / A.count * 100);
        const part = !A.completed ? 'Nothing marked as completed yet.'
            : `${pct < 1 ? 'Under 1' : pct}% of the games you bought${all ? '' : ' in ' + year}`;
        add('done', '#7fe0ff', '#03202b', `You finished ${A.completed} of ${A.count}. ${part}`, {
            value: String(A.completed), n: A.completed, of: A.count, sub: part, tile: { label: 'Finished', value: String(A.completed) }
        });
    }
    // the last slide puts everything on one picture
    const rows = [], tile = (kind) => { const s = slides.find(x => x.kind === kind); return s && Object.assign({ bg: s.bg, ink: s.ink }, s.tile); };
    [['spent'], ['games', 'done'], ['priciest'], ['source', 'month']].forEach(r => { const have = r.map(tile).filter(Boolean); if (have.length) rows.push(have); });
    const bye = t(all ? 'yrWrappedOutroAll' : 'yrWrappedOutro').replace('{year}', yl);
    add('outro', '#0b0c10', '#ffffff', bye, { year: yl, sub: bye, rows });
    return slides;
}

function wrapPaint(c, slide, seconds, H, top, bottom) {
    c.fillStyle = slide.bg;
    c.fillRect(0, 0, WRAP_W, H);
    c.lineCap = 'butt';
    WRAP_DRAW[slide.kind](c, { t: seconds, H, top, bottom, s: slide });
}

// one slide as a picture for stories: 1080 x 1920
async function wrapPicture(slide) {
    if (!canvasFontsReady) await ensureCanvasFonts();
    const canvas = document.createElement('canvas');
    canvas.width = WRAP_W; canvas.height = 1920;
    const c = canvas.getContext('2d');
    wrapFits.clear();      // sizes measured on the screen canvas can differ
    wrapPaint(c, Object.assign({}, slide, { saved: true }), WRAP_END, 1920, 130, 1750);
    wrapType(c, 'backlogwallet.com', WRAP_X, 1816, { size: 44, color: slide.ink });
    wrapFits.clear();
    return canvas;
}

function openWrapped() {
    closeWrapped();
    wrappedSlides = buildWrappedSlides($('yearReviewSelect').value || String(new Date().getFullYear()));
    wrappedIndex = 0;
    if (String(yearInReviewSeason()) === $('yearReviewSelect').value) finishYearCard();
    const still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const run = wrapRun = {
        t: 0, still, paused: still, held: false, last: 0, raf: 0, from: null, x: WRAP_W / 2, y: 2000, size: '',
        themes: Array.from(document.querySelectorAll('meta[name="theme-color"]')).map(m => [m, m.content])
    };
    $('wrappedDots').innerHTML = wrappedSlides.map(() => '<i><b></b></i>').join('');
    $('wrappedOverlay').style.display = 'flex';
    showWrappedSlide();
    const start = () => { if (wrapRun !== run) return; wrapFits.clear(); run.t = 0; run.raf = requestAnimationFrame(wrapFrame); };
    if (canvasFontsReady) start(); else ensureCanvasFonts().then(start);
}

function closeWrapped() {
    $('wrappedOverlay').style.display = 'none';
    if (!wrapRun) return;
    cancelAnimationFrame(wrapRun.raf);
    wrapRun.themes.forEach(([m, was]) => { m.content = was; });
    wrapRun = null;
}

function wrappedNext() { goWrapped(1); }
function wrappedPrev() { goWrapped(-1); }
function goWrapped(step) {
    const i = wrappedIndex + step;
    if (!wrapRun || i < 0 || i >= wrappedSlides.length) return;
    const canvas = $('wrappedCanvas');
    if (!wrapRun.still && canvas.width) {      // the old slide stays underneath while the new one opens over it
        const from = wrapRun.from || (wrapRun.from = document.createElement('canvas'));
        from.width = canvas.width; from.height = canvas.height;
        from.getContext('2d').drawImage(canvas, 0, 0);
    }
    wrappedIndex = i;
    wrapRun.t = 0;
    showWrappedSlide();
}

function toggleWrappedPause() {
    if (!wrapRun || wrapRun.still) return;
    wrapRun.paused = !wrapRun.paused;
    showWrappedSlide();
}

function showWrappedSlide() {
    const s = wrappedSlides[wrappedIndex], overlay = $('wrappedOverlay');
    overlay.style.setProperty('--wrap-bg', s.bg);
    overlay.style.setProperty('--wrap-ink', s.ink);
    wrapRun.themes.forEach(([m]) => { m.content = s.bg; });
    $('wrappedSay').textContent = s.say;
    overlay.querySelector('.wrapped-nav-prev').disabled = wrappedIndex === 0;
    overlay.querySelector('.wrapped-nav-next').disabled = wrappedIndex === wrappedSlides.length - 1;
    const pause = $('wrappedPause');
    pause.hidden = wrapRun.still;
    pause.setAttribute('aria-label', wrapRun.paused ? 'Play' : 'Pause');
    pause.classList.toggle('is-paused', wrapRun.paused);
}

function wrapFrame(now) {
    const run = wrapRun;
    if (!run) return;
    const dt = run.last ? Math.min(.05, (now - run.last) / 1000) : 0;
    run.last = now;
    // paused: the slide still finishes coming in, it just does not move on
    if (run.still) run.t = WRAP_END;
    else if (!run.held && (!run.paused || run.t < 3)) run.t += dt;

    const canvas = $('wrappedCanvas'), cw = canvas.clientWidth, ch = canvas.clientHeight;
    const size = `${cw}x${ch}`;
    if (size !== run.size && cw) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
        run.size = size;
        run.unit = WRAP_W / cw;
        run.top = document.querySelector('.wrapped-top').offsetHeight * run.unit + 40;
        run.foot = (ch - $('wrappedSave').offsetTop) * run.unit + 44;
        run.from = null;
        run.drawn = '';
    }
    const at = wrappedIndex + ':' + run.t;
    if (cw && run.drawn !== at) {
        run.drawn = at;
        const c = canvas.getContext('2d'), k = canvas.width / WRAP_W, H = canvas.height / k;
        const open = run.from ? wrapAt(run.t, 0, .6, (p) => p * p * (3 - 2 * p)) : 1;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.save();
        if (open < 1) c.drawImage(run.from, 0, 0);
        c.setTransform(k, 0, 0, k, 0, 0);
        if (open < 1) { c.beginPath(); c.arc(run.x, Math.min(run.y, H), open * Math.hypot(WRAP_W, H), 0, 7); c.clip(); }
        wrapPaint(c, wrappedSlides[wrappedIndex], run.t, H, run.top, H - run.foot);
        c.restore();
        document.querySelectorAll('#wrappedDots b').forEach((b, i) => {
            b.style.transform = `scaleX(${i < wrappedIndex ? 1 : i > wrappedIndex ? 0 : Math.min(1, run.t / WRAP_SECONDS)})`;
        });
    }
    if (!run.paused && !run.held && run.t >= WRAP_SECONDS && wrappedIndex < wrappedSlides.length - 1) {
        run.x = WRAP_W / 2; run.y = 1e5;
        wrappedNext();
    }
    run.raf = requestAnimationFrame(wrapFrame);
}

// tap the right or left side, hold to stop, swipe sideways to move, swipe down to close
(function () {
    const modal = document.querySelector('.wrapped-modal');
    let from = null, eatClickUntil = 0;
    modal.addEventListener('pointerdown', (e) => {
        if (!wrapRun || !e.isPrimary || !e.target.closest('.wrapped-nav-btn, canvas')) return;
        const box = $('wrappedCanvas').getBoundingClientRect();
        wrapRun.x = (e.clientX - box.left) * WRAP_W / box.width;
        wrapRun.y = (e.clientY - box.top) * WRAP_W / box.width;
        from = { x: e.clientX, y: e.clientY, at: performance.now() };
        wrapRun.held = true;
    });
    const release = (e) => {
        if (!from) return;
        const dx = e.clientX - from.x, dy = e.clientY - from.y, long = performance.now() - from.at > 350;
        from = null;
        if (!wrapRun) return;
        wrapRun.held = false;
        if (e.type === 'pointercancel') return;
        const swipe = Math.max(Math.abs(dx), Math.abs(dy)) > 50;
        if (long || swipe) eatClickUntil = performance.now() + 300;
        if (!swipe) return;
        if (dy > 90 && dy > Math.abs(dx)) closeWrapped();
        else if (Math.abs(dx) > Math.abs(dy)) goWrapped(dx < 0 ? 1 : -1);
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    modal.addEventListener('click', (e) => {
        if (performance.now() < eatClickUntil) { e.stopPropagation(); e.preventDefault(); eatClickUntil = 0; }
    }, true);
    modal.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('keydown', (e) => {
        if (!wrapRun || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            wrapRun.x = e.key === 'ArrowRight' ? WRAP_W : 0; wrapRun.y = 960;
            goWrapped(e.key === 'ArrowRight' ? 1 : -1);
        } else if (e.key === ' ' && !(document.activeElement && document.activeElement.closest('.wrapped-modal button'))) {
            e.preventDefault();
            toggleWrappedPause();
        }
    });
})();

async function downloadWrappedSlide() {
    const name = String(wrappedSlides[0].year).toLowerCase().replace(/\s+/g, '-'), i = wrappedIndex;
    if (wrapRun && !wrapRun.still && !wrapRun.paused) toggleWrappedPause();
    savePng(await wrapPicture(wrappedSlides[i]), `backlog-wallet-wrapped-${name}-${i + 1}.png`);
}

// the whole year on one picture: the last slide of Wrapped
async function downloadYearReviewImage() {
    const year = $('yearReviewSelect').value;
    savePng(await wrapPicture(buildWrappedSlides(year).pop()), `backlog-wallet-${year === 'all' ? 'all-time' : year}.png`);
}


// ---- feedback form: delivered by email through Web3Forms (key is public by design) ----
const FEEDBACK_ACCESS_KEY = '57e77a17-973a-4bea-b128-b23d7d90d2a4';
const FEEDBACK_COOLDOWN_MS = 60000;
const feedbackOpenedAt = Date.now();
let feedbackSentAt = 0;

function setFeedbackMsg(key, ok) {
    const el = $('feedbackMsg');
    el.textContent = key ? t(key) : '';
    el.className = 'auth-msg' + (key ? (' show ' + (ok ? 'ok' : 'error')) : '');
}

$('feedbackForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    if ($('feedbackBot').checked) return;
    if (Date.now() - feedbackOpenedAt < 4000) return;   // nobody fills in a form this fast
    const subject = $('feedbackSubject').value.trim();
    const message = $('feedbackMessage').value.trim();
    if (!subject || !message) return;

    let last = 0;
    try { last = parseInt(localStorage.getItem('feedbackLastSent') || '0', 10) || 0; } catch (err) {}
    if (Date.now() - Math.max(last, feedbackSentAt) < FEEDBACK_COOLDOWN_MS) { setFeedbackMsg('feedbackWait', false); return; }

    const btn = $('feedbackSubmit');
    btn.disabled = true;
    setFeedbackMsg('feedbackSending', true);
    try {
        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                access_key: FEEDBACK_ACCESS_KEY,
                subject: '[Backlog Wallet] ' + subject,
                from_name: 'Backlog Wallet feedback',
                message: message,
                botcheck: false
            })
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error('send failed');
        feedbackSentAt = Date.now();
        try { localStorage.setItem('feedbackLastSent', String(Date.now())); } catch (err) {}
        $('feedbackForm').reset();
        setFeedbackMsg('feedbackOk', true);
    } catch (err) {
        setFeedbackMsg('feedbackFail', false);
    } finally {
        btn.disabled = false;
    }
});

// what sits under (or instead of) the ranking table: an empty ranking, an error, or an invitation to join
function setRankingCta(kind) {
    const box = $('rankingEmptyMsg');
    if (!box) return;
    const texts = {
        empty: ['Nobody is in the ranking yet', 'Join it and your library value is the first entry. Only your nickname, the total and the number of games are shown.'],
        alone: ['Nobody else has joined yet', 'You are in the ranking. Other players appear here once they join.'],
        join: ['', 'You are not in the ranking. Only your nickname, your library value and the number of games would be shown.'],
        error: ['Could not load the ranking', 'Check your connection and open this page again.']
    };
    if (!kind) { box.hidden = true; return; }
    box.hidden = false;
    $('rankingCtaTitle').textContent = texts[kind][0];
    $('rankingCtaTitle').hidden = !texts[kind][0];
    $('rankingCtaText').textContent = texts[kind][1];
    $('rankingJoinBtn').hidden = !(currentUser && !rankingOptIn && kind !== 'error');
}
async function joinRankingFromView() {
    await toggleRanking(true);
    updateRankingUI();
    renderRanking();
}
let rankingToken = 0;
async function renderRanking() {
    const tbody = $('rankingTbody');
    const wrap = $('rankingTableWrap');
    if (!tbody) return;
    const token = ++rankingToken;      // only the newest of two overlapping loads may draw
    const showTable = (on) => { if (wrap) wrap.hidden = !on; };
    if (!db) { showTable(false); setRankingCta('error'); return; }
    try {
        const snap = await db.collection('leaderboard').orderBy('totalEur', 'desc').limit(100).get();
        if (token !== rankingToken) return;
        tbody.innerHTML = '';
        const others = snap.docs ? snap.docs.filter(d => !currentUser || d.id !== currentUser.uid).length : snap.size;
        if (snap.empty) { showTable(false); setRankingCta(rankingOptIn ? 'alone' : 'empty'); return; }
        showTable(true);
        setRankingCta(!rankingOptIn ? 'join' : (others === 0 ? 'alone' : null));
        let rank = 0;
        snap.forEach(doc => {
            rank++;
            const d = doc.data();
            const isYou = currentUser && doc.id === currentUser.uid;
            const name = escapeHtml(String(d.nickname || t('anonNickname')).slice(0, 40));
            const tr = document.createElement('tr');
            if (isYou) tr.style.color = 'var(--steam-blue)';
            tr.innerHTML = `<td>${rank}</td><td>${name}${isYou ? ' <em>(' + t('rankingYou') + ')</em>' : ''}</td><td>${amt((Number(d.totalEur) || 0).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))}</td><td>${Number(d.gamesCount) || 0}</td>`;
            tbody.appendChild(tr);
        });
    } catch (e) {
        if (token !== rankingToken) return;
        console.error(e);
        showTable(false);
        setRankingCta('error');
    }
}

let publicShareEnabled = false;
let rankingOptIn = false;
let userMeta = {};
let rankingCleaned = false;

function updateRankingUI() {
    if ($('rankingToggle')) $('rankingToggle').checked = rankingOptIn;
    renderStoredSummary();
}

function renderStoredSummary() {
    const el = $('storedSummary');
    if (!el || !currentUser) return;
    const fmt = (iso) => { const d = iso ? new Date(iso) : null; return (d && !isNaN(d)) ? d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'; };
    const registered = userMeta.registeredAt || (currentUser.metadata && currentUser.metadata.creationTime) || null;
    const rows = [
        ['stEmail', currentUser.email || '-'],
        ['stNick', (userProfile && userProfile.nickname) || '-'],
        ['stRegistered', fmt(registered)],
        ['stGames', String((games || []).length)],
        ['stGoals', String((wishGoals || []).length)],
        ['stRanking', rankingOptIn ? t('stOn') : t('stOff')],
        ['stShare', publicShareEnabled ? t('stOn') : t('stOff')],
        ['stTerms', userMeta.termsAcceptedAt ? fmt(userMeta.termsAcceptedAt) : t('stEarlier')]
    ];
    el.innerHTML = rows.map(r => '<tr><th>' + escapeHtml(t(r[0])) + '</th><td>' + escapeHtml(r[1]) + '</td></tr>').join('');
}

async function toggleRanking(enabled) {
    if (!db || !currentUser) return;
    if (libraryBlocked()) { updateRankingUI(); return; }
    try {
        switchRev++;
        await db.collection('users').doc(currentUser.uid).set({ rankingOptIn: enabled }, { merge: true });
        rankingOptIn = enabled;
        rankingCleaned = !enabled;
        switchRev++;
        // leaving: if the entry cannot be removed, say so instead of "no longer listed"
        if (enabled) { if (await updateLeaderboardEntry() === false) throw { code: 'ranking-entry' }; }
        else await db.collection('leaderboard').doc(currentUser.uid).delete();
        updateRankingUI();
        showToastText(enabled ? t('rankOnMsg') : t('rankOffMsg'));
    } catch (e) {
        showToastText(enabled ? 'Could not join the ranking. Try again.' : 'You may still be listed. Check your connection and turn it off again.');
        if (!enabled) rankingOptIn = true;
        else if (rankingOptIn) {       // the choice was saved, but there is no entry: take the choice back too
            rankingOptIn = false;
            db.collection('users').doc(currentUser.uid).set({ rankingOptIn: false }, { merge: true }).catch(() => {});
        }
        updateRankingUI();
    }
}

function updatePublicShareUI() {
    if ($('publicShareToggle')) $('publicShareToggle').checked = publicShareEnabled;
    if ($('publicShareLinkBox')) {
        $('publicShareLinkBox').style.display = publicShareEnabled ? 'flex' : 'none';
        if (publicShareEnabled && currentUser) {
            const url = window.location.origin + window.location.pathname + '#share=' + currentUser.uid;
            $('publicShareLink').value = url;
        }
    }
}

// A shared library lives in its own small document (nickname + game list), so the public link
// never exposes the rest of the account.
let lastSharedSig = '';
// What was paid is private: prices never go into the public document.
function sharedPayloadFrom(nickname, list) {
    return {
        nickname: String(nickname || 'Player').slice(0, 40),
        games: (Array.isArray(list) ? list : []).map(g => ({
            name: String((g && g.name) || '').slice(0, 200),
            source: (g && g.source) || 'Steam',
            date: (g && g.date) || '',
            status: (g && g.status) || null
        }))
    };
}
async function syncSharedLibrary(force) {
    if (!db || !currentUser || !syncBase || !publicShareEnabled) return;
    const payload = sharedPayloadFrom(userProfile && userProfile.nickname, games);
    const sig = JSON.stringify(payload);
    if (!force && sig === lastSharedSig) return;
    try {
        payload.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
        const ref = db.collection('shared').doc(currentUser.uid);
        await ref.set(payload);
        lastSharedSig = sig;
        if (!publicShareEnabled) { lastSharedSig = ''; await ref.delete(); }      // switched off while this was being sent
    } catch (e) { console.warn('shared sync', e && e.code); return false; }
}

async function togglePublicShare(enabled) {
    if (!db || !currentUser) return;
    if (libraryBlocked()) { updatePublicShareUI(); return; }
    try {
        switchRev++;
        await db.collection('users').doc(currentUser.uid).set({ publicShare: enabled }, { merge: true });
        publicShareEnabled = enabled;
        switchRev++;
        if (enabled) { if (await syncSharedLibrary(true) === false) throw { code: 'shared-copy' }; }
        // if the public copy cannot be removed, say so instead of "sharing disabled"
        else { lastSharedSig = ''; await db.collection('shared').doc(currentUser.uid).delete(); }
        updatePublicShareUI();
        showToastText(enabled ? t('shareEnabledMsg') : t('shareDisabledMsg'));
    } catch (e) {
        showToastText(enabled ? 'Could not turn on the public link. Try again.' : 'The public link may still work. Check your connection and turn it off again.');
        if (!enabled) publicShareEnabled = true;      // still on until the public copy is really gone
        else if (publicShareEnabled) {                 // the choice was saved, but there is nothing to show: take the choice back too
            publicShareEnabled = false;
            db.collection('users').doc(currentUser.uid).set({ publicShare: false }, { merge: true }).catch(() => {});
        }
        updatePublicShareUI();
    }
}

function copyPublicShareLink() {
    const input = $('publicShareLink');
    input.select();
    input.setSelectionRange(0, 99999);
    const old = () => { let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} showToastText(ok ? t('linkCopiedMsg') : 'Could not copy. Select the link and copy it by hand.'); };
    if (navigator.clipboard) navigator.clipboard.writeText(input.value).then(() => showToastText(t('linkCopiedMsg')), old); else old();
}

async function initPublicShareIfNeeded() {
    if (!location.hash.startsWith('#share=')) return false;
    const uid = location.hash.slice(7).split('&')[0];
    // a Firebase account id is letters and digits only; anything else (a path, a quote) is not a share link
    const validShareId = /^[A-Za-z0-9]{10,128}$/.test(uid);
    document.body.querySelectorAll(':scope > header, :scope > .drawer-overlay, :scope > .drawer, :scope > main').forEach(el => el.style.display = 'none');
    const view = $('publicShareView');
    view.style.display = 'block';
    if (!validShareId) { $('publicShareBody').innerHTML = '<div class="empty-state">This link is invalid or the library is no longer shared.</div>'; return true; }
    if (!db) { $('publicShareBody').innerHTML = '<div class="empty-state">Could not connect to the database.</div>'; return true; }
    try {
        const doc = await db.collection('shared').doc(uid).get();
        if (!doc.exists) {
            $('publicShareBody').innerHTML = '<div class="empty-state">This link is invalid or the library is no longer shared.</div>';
            return true;
        }
        const d = doc.data();
        const nick = d.nickname || 'Player';
        const pubGames = Array.isArray(d.games) ? d.games : [];
        const completed = pubGames.filter(g => g.status === 'completed').length;
        $('publicShareTitle').textContent = `Library: ${nick}`;
        const rows = pubGames.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
            .map(g => {
                const meta = platformMeta(g.source || 'Steam');
                const st = STATUS_BUTTON[g.status];
                const statusIcon = g.status && st ? `<span class="pill pill-static pill-${escapeHtml(g.status)}">${escapeHtml(t(st.key))}</span>` : '';
                return `<tr><td>${escapeHtml(g.name)}${statusIcon}</td><td><span class="source-txt ${meta.cls}">${meta.label()}</span></td><td>${escapeHtml(humanDate(g.date) || '-')}</td></tr>`;
            }).join('');
        $('publicShareBody').innerHTML = `
            <div class="stats-row" style="margin-bottom:20px;">
                <div class="stat-tile"><div class="stat-label"><i class="fa-solid fa-gamepad"></i> Games</div><div class="stat-value">${pubGames.length}</div></div>
                <div class="stat-tile"><div class="stat-label"><i class="fa-solid fa-check"></i> Completed</div><div class="stat-value">${completed}</div></div>
            </div>
            <div class="table-container" style="max-height:500px; padding:0;">
                <table><thead><tr><th>Title</th><th>Platform</th><th>Date</th></tr></thead><tbody>${rows || '<tr><td colspan="3" style="text-align:center; color:var(--text-dim);">No games.</td></tr>'}</tbody></table>
            </div>
        `;
    } catch (e) {
        $('publicShareBody').innerHTML = '<div class="empty-state">Could not load the library.</div>';
    }
    return true;
}

let adminUsersCache = {};
async function loadAdminPanel() {
    if (!db || !isAdmin()) return;
    try {
        const usersSnap = await db.collection('users').get();
        let totalGames = 0, steamCount = 0, priceSumEur = 0, priceCount = 0;
        const gameCounts = {};
        const usersTbody = $('adminUsersTbody');
        usersTbody.innerHTML = '';
        adminUsersCache = {};

        const rows = [];

        usersSnap.forEach(doc => {
            const d = doc.data();
            const uGames = Array.isArray(d.games) ? d.games : [];
            totalGames += uGames.length;
            let userChf = 0;
            uGames.forEach(g => {
                if ((g.source || 'Steam') === 'Steam') steamCount++;
                if (hasPrice(g) && rates.EUR) { priceSumEur += gameChf(g, 'EUR') / rates.EUR; priceCount++; }      // a game without a price is not a free game
                const key = String((g && g.name) || '').trim().toLowerCase();
                if (key) gameCounts[key] = (gameCounts[key] || 0) + 1;
                userChf += Number(g.priceChf) || 0;
            });

            const nick = (d.profile && d.profile.nickname) || doc.id.slice(0, 8) + '…';
            const banned = d.banned === true;
            const registeredAt = d.registeredAt ? new Date(d.registeredAt) : null;
            const registeredLabel = registeredAt && !isNaN(registeredAt) ? registeredAt.toLocaleDateString('en-GB') : '-';

            adminUsersCache[doc.id] = d;
            rows.push({ uid: doc.id, nick, uGamesLen: uGames.length, userChf, banned, registeredLabel });
        });

        rows.sort((a, b) => b.userChf - a.userChf);

        rows.forEach(r => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${escapeHtml(r.nick)}</td><td style="white-space:nowrap;">${r.registeredLabel}</td><td>${r.uGamesLen}</td><td>${r.userChf.toFixed(2)}</td><td>${r.banned ? 'Banned' : 'Active'}</td>
                <td style="display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-end;">
                    <button type="button" class="btn-tool" style="width:auto; padding:4px 12px;" data-uid="${escapeHtml(r.uid)}" onclick="showAdminUserDetail(this.dataset.uid)"><i class="fa-solid fa-eye"></i></button>
                    <button type="button" class="btn-tool" style="width:auto; padding:4px 12px;" data-uid="${escapeHtml(r.uid)}" onclick="${r.banned ? 'unbanUser(this.dataset.uid)' : 'openBanModal(this.dataset.uid)'}">${r.banned ? 'Unban' : 'Ban'}</button>
                    <button type="button" class="btn-danger-ghost" style="width:auto; padding:4px 12px;" data-uid="${escapeHtml(r.uid)}" onclick="deleteUserRecords(this.dataset.uid)"><i class="fa-solid fa-trash"></i></button>
                </td>`;
            usersTbody.appendChild(tr);
        });

        $('adminStatTotalGames').textContent = totalGames;
        $('adminStatUsers').textContent = usersSnap.size;
        $('adminStatAvgPrice').textContent = priceCount ? (priceSumEur / priceCount).toFixed(2) : '-';
        const steamPct = totalGames ? Math.round(steamCount / totalGames * 100) : 0;
        $('adminStatSourceSplit').textContent = totalGames ? `Steam ${steamPct}% / other ${100 - steamPct}%` : '-';

        const topGamesTbody = $('adminTopGamesTbody');
        topGamesTbody.innerHTML = '';
        Object.entries(gameCounts).sort((a, b) => b[1] - a[1]).slice(0, 20).forEach(([name, count]) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${escapeHtml(name)}</td><td>${count}</td>`;
            topGamesTbody.appendChild(tr);
        });

        const now = new Date();
        const todayId = now.toISOString().slice(0, 10);
        const monthPrefix = todayId.slice(0, 7);
        const yearPrefix = todayId.slice(0, 4);
        const visitsSnap = await db.collection('visits')
            .orderBy(firebase.firestore.FieldPath.documentId())
            .startAt(yearPrefix + '-01-01').endAt(yearPrefix + '-12-31').get();
        let dayCount = 0, monthCount = 0, yearCount = 0;
        visitsSnap.forEach(doc => {
            const c = doc.data().count || 0;
            yearCount += c;
            if (doc.id.startsWith(monthPrefix)) monthCount += c;
            if (doc.id === todayId) dayCount = c;
        });
        $('adminVisitsDay').textContent = dayCount;
        $('adminVisitsMonth').textContent = monthCount;
        $('adminVisitsYear').textContent = yearCount;
    } catch (e) {
        console.error(e);
        showToastText('Failed to load the admin panel (check the Firestore rules).');
    }
}

function showAdminUserDetail(uid) {
    const d = adminUsersCache[uid];
    if (!d) return;
    const nick = (d.profile && d.profile.nickname) || '(no nickname)';
    const banned = d.banned === true;
    const theme = (d.profile && d.profile.theme) || '-';
    const uGames = Array.isArray(d.games) ? d.games : [];
    const totalChf = uGames.reduce((s, g) => s + (Number(g.priceChf) || 0), 0);
    const registeredAt = d.registeredAt ? new Date(d.registeredAt) : null;
    const registeredLabel = registeredAt && !isNaN(registeredAt) ? registeredAt.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '-';

    const platformCounts = {};
    uGames.forEach(g => {
        const src = g.source || 'Steam';
        platformCounts[src] = (platformCounts[src] || 0) + 1;
    });
    const platformChips = Object.entries(platformCounts).sort((a, b) => b[1] - a[1])
        .map(([src, count]) => `<span class="source-txt ${platformMeta(src).cls}" style="margin-right:8px; display:inline-block; margin-bottom:8px;">${escapeHtml(src)}: ${count}</span>`)
        .join('') || '<span style="color:var(--text-dim);">No games</span>';

    let banInfoHtml = '';
    if (banned) {
        const until = d.banUntil ? new Date(d.banUntil) : null;
        const untilLabel = until ? until.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'Permanent';
        banInfoHtml = `<div style="margin-bottom:16px; padding:12px 16px; background:var(--bg-input); border:1px solid var(--err); border-radius:8px;">
            <strong style="color:var(--err);"><i class="fa-solid fa-ban"></i> Account banned</strong><br>
            <span style="font-size:var(--t-sm);">Reason: ${escapeHtml(d.banReason || '(no reason given)')}</span><br>
            <span style="font-size:var(--t-sm); color:var(--text-dim);">Until: ${untilLabel}</span>
        </div>`;
    }

    let rows = uGames.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
        .map(g => `<tr><td>${escapeHtml(g.name)}</td><td>${escapeHtml(g.source || 'Steam')}</td><td>${escapeHtml(g.date || '-')}</td><td>${hasPrice(g) ? `${Number(g.price).toFixed(2)} ${escapeHtml(g.currency || '')}` : 'No price'}</td></tr>`)
        .join('');
    if (!rows) rows = `<tr><td colspan="4" style="text-align:center; color:var(--text-dim);">No games on this account.</td></tr>`;

    $('adminModalTitle').textContent = 'Account details: ' + nick;
    $('adminModalBody').innerHTML = `
        ${banInfoHtml}
        <div class="stats-row" style="margin-bottom:16px;">
            <div class="stat-tile"><div class="stat-label">UID</div><div class="stat-value" style="font-size:var(--t-xs); word-break:break-all;">${escapeHtml(uid)}</div></div>
            <div class="stat-tile"><div class="stat-label">Registered</div><div class="stat-value" style="font-size:var(--t-sm);">${registeredLabel}</div></div>
            <div class="stat-tile"><div class="stat-label">Theme</div><div class="stat-value" style="font-size:var(--t-md);">${escapeHtml(String(theme))}</div></div>
            <div class="stat-tile"><div class="stat-label">Status</div><div class="stat-value" style="font-size:var(--t-md);">${banned ? 'Banned' : 'Active'}</div></div>
            <div class="stat-tile stat-hero"><div class="stat-label">Library value</div><div class="stat-value">${totalChf.toFixed(2)} <small>CHF</small></div></div>
        </div>
        <h4 class="acc-h">Platforms</h4>
        <div style="margin-bottom:16px;">${platformChips}</div>
        <h4 class="acc-h">Games on this account (${uGames.length})</h4>
        <div class="table-container" style="max-height:300px;">
            <table><thead><tr><th>Title</th><th>Platform</th><th>Date</th><th>Price</th></tr></thead><tbody>${rows}</tbody></table>
        </div>
        <div style="margin-top:16px; display:flex; gap:12px; flex-wrap:wrap;">
            ${banned
                ? `<button type="button" class="btn-tool" data-uid="${escapeHtml(uid)}" onclick="unbanUser(this.dataset.uid); closeAdminUserModal();">Unban account</button>`
                : `<button type="button" class="btn-danger-ghost" data-uid="${escapeHtml(uid)}" onclick="closeAdminUserModal(); openBanModal(this.dataset.uid);">Ban account</button>`}
            <button type="button" class="btn-danger-ghost" data-uid="${escapeHtml(uid)}" onclick="deleteUserRecords(this.dataset.uid)"><i class="fa-solid fa-trash"></i> Delete all account data</button>
        </div>
    `;
    $('adminUserModal').style.display = 'block';
    $('adminModalOverlay').style.display = 'block';
}

function closeAdminUserModal() {
    $('adminUserModal').style.display = 'none';
    $('adminModalOverlay').style.display = 'none';
}

async function deleteUserRecords(uid) {
    if (!db || !isAdmin()) return;
    const d = adminUsersCache[uid] || {};
    const nick = (d.profile && d.profile.nickname) || uid;
    if (!confirm(`Really delete ALL data of the account "${nick}"?\n\nThis removes the game library, profile, leaderboard entry and nickname record from the database. The sign-in account (e-mail/password) stays active in Firebase Authentication - it has to be deleted separately from the Firebase console.\n\nThis cannot be undone.`)) return;
    try {
        await db.collection('users').doc(uid).delete();
        try { await db.collection('leaderboard').doc(uid).delete(); } catch (e) {}
        try { await db.collection('shared').doc(uid).delete(); } catch (e) {}
        await releaseNickname(d.profile && d.profile.nickname, uid);
        closeAdminUserModal();
        showToastText('Account data has been deleted.');
        loadAdminPanel();
    } catch (e) {
        showToastText('Could not delete the account data (check the Firestore rules).');
    }
}

let banTargetUid = null;

function openBanModal(uid) {
    if (!isAdmin()) return;
    banTargetUid = uid;
    const d = adminUsersCache[uid] || {};
    const nick = (d.profile && d.profile.nickname) || uid.slice(0, 8) + '…';
    $('banModalTitle').textContent = 'Ban user: ' + nick;
    $('banReasonInput').value = '';
    $('banDurationSelect').value = 'permanent';
    $('banModal').style.display = 'block';
    $('banModalOverlay').style.display = 'block';
}

function closeBanModal() {
    $('banModal').style.display = 'none';
    $('banModalOverlay').style.display = 'none';
    banTargetUid = null;
}

async function confirmBanUser() {
    if (!banTargetUid || !db || !isAdmin()) return;
    const reason = $('banReasonInput').value.trim();
    if (!reason) { showToastText('Enter a ban reason - the user will see it.'); return; }
    const duration = $('banDurationSelect').value;
    let banUntil = null;
    let banUntilTs = null; // real timestamp, so the rules can let the user clear an expired ban
    if (duration !== 'permanent') {
        const days = parseInt(duration, 10);
        const until = new Date();
        until.setDate(until.getDate() + days);
        banUntil = until.toISOString();
        banUntilTs = firebase.firestore.Timestamp.fromDate(until);
    }
    const uid = banTargetUid;
    try {
        await db.collection('users').doc(uid).set({
            banned: true,
            banReason: reason,
            banUntil: banUntil,
            banUntilTs: banUntilTs,
            bannedAt: new Date().toISOString()
        }, { merge: true });
        try { await db.collection('leaderboard').doc(uid).delete(); } catch (e) {} // remove from the leaderboard
        try { await db.collection('shared').doc(uid).delete(); } catch (e) {} // and take the public link down
        closeBanModal();
        closeAdminUserModal();
        showToastText('User banned.');
        loadAdminPanel();
    } catch (e) {
        showToastText('Could not ban the user (check the Firestore rules).');
    }
}

async function unbanUser(uid) {
    if (!db || !isAdmin()) return;
    if (!confirm('Unban this user?')) return;
    try {
        await db.collection('users').doc(uid).set({
            banned: false,
            banReason: firebase.firestore.FieldValue.delete(),
            banUntil: firebase.firestore.FieldValue.delete(),
            banUntilTs: firebase.firestore.FieldValue.delete()
        }, { merge: true });
        closeAdminUserModal();
        showToastText('User unbanned.');
        loadAdminPanel();
    } catch (e) {
        showToastText('Could not unban the user (check the Firestore rules).');
    }
}

async function purgeNicknameEmails() {
    if (!db || !isAdmin()) return;
    try {
        const snap = await db.collection('nicknames').get();
        let cleaned = 0, failed = 0;
        for (const doc of snap.docs) {
            if (!('email' in doc.data())) continue;
            try { await doc.ref.update({ email: firebase.firestore.FieldValue.delete() }); cleaned++; } catch (e) { failed++; }
        }
        showToastText(`Nickname records cleaned: ${cleaned}${failed ? ', errors: ' + failed : ''}.`);
    } catch (e) {
        console.warn(e);
        showToastText('Could not read the nickname records.');
    }
}

async function migrateSharedLibraries() {
    if (!db || !isAdmin()) return;
    try {
        const usersSnap = await db.collection('users').get();
        let done = 0, failed = 0;
        for (const doc of usersSnap.docs) {
            const d = doc.data();
            if (d.publicShare !== true || d.banned === true) continue;
            const p = sharedPayloadFrom(d.profile && d.profile.nickname, d.games);
            p.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
            try { await db.collection('shared').doc(doc.id).set(p); done++; } catch (e) { failed++; }
        }
        showToastText(`Shared libraries created: ${done}${failed ? ', errors: ' + failed : ''}.`);
    } catch (e) {
        console.warn(e);
        showToastText('Could not read the accounts.');
    }
}

// Admin: one JSON file with every collection (Spark has no automatic Firestore backups)
async function backupAllData() {
    if (!db || !isAdmin()) return;
    const out = { app: 'Backlog Wallet', type: 'admin-backup', exportedAt: new Date().toISOString(), collections: {} };
    const failed = [];
    let total = 0;
    for (const name of ['users', 'nicknames', 'leaderboard', 'shared', 'visits']) {
        try {
            const snap = await db.collection(name).get();
            out.collections[name] = {};
            snap.forEach(d => { out.collections[name][d.id] = d.data(); total++; });
        } catch (e) { failed.push(name); }
    }
    const json = JSON.stringify(out, (k, v) => (v && typeof v.toDate === 'function') ? v.toDate().toISOString() : v, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'backlog-wallet-full-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);      // Safari can drop the download if this happens too soon
    showToastText(`Backup saved: ${total} documents${failed.length ? ', not readable: ' + failed.join(', ') : ''}.`);
}

async function forceSyncLeaderboard() {
    if (!db || !isAdmin()) return;
    try {
        const usersSnap = await db.collection('users').get();
        let done = 0, failed = 0;
        for (const doc of usersSnap.docs) {
            const d = doc.data();
            if (d.banned === true || d.rankingOptIn !== true) continue;
            const uGames = Array.isArray(d.games) ? d.games : [];
            const totalChf = uGames.reduce((s, g) => s + (Number(g.priceChf) || 0), 0);
            const totalEur = rates.EUR ? (totalChf / rates.EUR) : 0;
            try {
                await db.collection('leaderboard').doc(doc.id).set({
                    nickname: (d.profile && d.profile.nickname) ? String(d.profile.nickname).slice(0, 40) : '',
                    totalEur: Math.round(totalEur * 100) / 100,
                    gamesCount: uGames.length,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                done++;
            } catch (e) { failed++; }
        }
        showToastText(`Leaderboard synced: ${done} accounts${failed ? ', errors: ' + failed : ''}.`);
        renderRanking();
    } catch (e) {
        console.error(e);
        showToastText('Could not sync the leaderboard.');
    }
}

// a link to a shared library opened while the app is already open changes only the part after #, which loads nothing by itself
window.addEventListener('hashchange', (e) => { if (/#share=/.test(e.newURL + ' ' + e.oldURL)) location.reload(); });
initPublicShareIfNeeded().then(isPublicShare => {
    if (isPublicShare) return;
    initTheme();
    changeLanguage(currentLang);
    if (!firebaseReady) { clearSessionData(); updateUserChip(); }
    loadCachedRates();
    updateAmountsUI();
    fillDefaultSelects();
    applyGameFormDefaults();
    fetchExchangeRates();
    initCurrencyPreference();
    initCookieConsent();
});



// ---------------------------------------------------------------------------
// Accessibility layer: keyboard use and screen readers
// ---------------------------------------------------------------------------
(function () {
    // sortable column headers work with the keyboard too
    document.addEventListener('keydown', (e) => {
        const th = e.target && e.target.closest && e.target.closest('th[data-sort]');
        if (th && e.target === th && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); th.click(); }
    });

    // dialogs: focus moves in when they open, Tab stays inside, Escape closes, focus returns where it was
    const dialogs = [
        { id: 'adminUserModal', close: () => typeof closeAdminUserModal === 'function' && closeAdminUserModal() },
        { id: 'banModal', close: () => typeof closeBanModal === 'function' && closeBanModal() },
        { id: 'wrappedOverlay', inner: '.wrapped-modal', close: () => typeof closeWrapped === 'function' && closeWrapped() },
        { id: 'receiptOverlay', inner: '.receipt-modal', close: () => typeof closeReceipt === 'function' && closeReceipt() }
    ];
    const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const open = [];   // stack of {el, root, close, returnTo}
    const isShown = (el) => el.style.display && el.style.display !== 'none';
    const focusables = (root) => Array.from(root.querySelectorAll(FOCUSABLE)).filter(n => n.offsetParent !== null || n === document.activeElement);

    function onShow(d) {
        if (open.some(o => o.el === d.el)) return;
        const root = d.inner ? d.el.querySelector(d.inner) : d.el;
        open.push({ el: d.el, root, close: d.close, returnTo: document.activeElement });
        setTimeout(() => {
            const f = focusables(root);
            (f[0] || root).focus && (f[0] || root).focus();
        }, 30);
    }
    function onHide(d) {
        const i = open.findIndex(o => o.el === d.el);
        if (i < 0) return;
        const entry = open.splice(i, 1)[0];
        if (entry.returnTo && document.body.contains(entry.returnTo) && entry.returnTo.focus) entry.returnTo.focus();
    }
    dialogs.forEach(d => {
        d.el = document.getElementById(d.id);
        if (!d.el) return;
        if (d.inner) { const r = d.el.querySelector(d.inner); if (r && !r.hasAttribute('tabindex')) r.setAttribute('tabindex', '-1'); }
        else if (!d.el.hasAttribute('tabindex')) d.el.setAttribute('tabindex', '-1');
        new MutationObserver(() => { isShown(d.el) ? onShow(d) : onHide(d); })
            .observe(d.el, { attributes: true, attributeFilter: ['style'] });
    });
    document.addEventListener('keydown', (e) => {
        const top = open[open.length - 1];
        if (!top) return;
        if (e.key === 'Escape') { e.preventDefault(); top.close(); return; }
        if (e.key !== 'Tab') return;
        const f = focusables(top.root);
        if (!f.length) { e.preventDefault(); top.root.focus(); return; }
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || !top.root.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !top.root.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    });

    // moving to another view: screen readers start at the new view's heading
    const origShowView = showView;
    showView = function (view) {
        origShowView(view);
        const heading = document.querySelector('#view-' + view + ' h2, #view-' + view + ' .card-head');
        if (heading && !heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
        if (heading) heading.focus({ preventScroll: true });
    };
    updateAriaSort();
})();

// ---------------------------------------------------------------------------
// Landing page scroll story (signed-out home page).
// Every .story-scene is a tall track with a sticky stage. On scroll we work out how far
// through each scene the reader is (0..1) and set transforms, opacity and counters from it.
// Only transform/opacity/clip-path change, in one requestAnimationFrame per scroll.
// With "reduce motion" the scenes are not pinned and show their finished state.
// ---------------------------------------------------------------------------
(function initLandingStory() {
    const root = $('landingStory');
    if (!root) return;
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const fmt2 = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

    // example library (the same games as the landing receipt used before)
    const receipt = [
        ['Hollow Knight', 14.99, '2 Mar 2024 · Steam'], ['Hades', 18.74, '19 Jun 2024 · GOG'],
        ["Baldur's Gate 3", 54.19, '27 Nov 2024 · Steam'], ['Celeste', 22.07, '30 Mar 2025 · Key store'],
        ['Stardew Valley', 9.71, '14 Feb 2025 · Nintendo'], ['Disco Elysium', 7.49, '8 May 2025 · GOG'],
        ['Persona 5 Royal', 28.13, '30 Jul 2025 · PlayStation'], ['Metroid Dread', 49.99, '31 Oct 2025 · Nintendo']
    ];
    const STORE = { Steam: '#3d5468', GOG: '#6a577c', PS: '#3f557a', Nintendo: '#8a3a2f', Epic: '#3d3a36', Xbox: '#3d5c38', Keys: '#56697c' };
    const shelf = [['Alan Wake 2', 'Epic'], ['Animal Well', 'Steam'], ['Balatro', 'Steam'], ["Baldur's Gate 3", 'Steam'], ['Celeste', 'Keys'],
        ['Control', 'Epic'], ['Cyberpunk 2077', 'GOG'], ['Death Stranding', 'PS'], ['Disco Elysium', 'GOG'], ['Dredge', 'Steam'],
        ['Elden Ring', 'Xbox'], ['Hades', 'GOG'], ['Hollow Knight', 'Steam'], ['Inscryption', 'Nintendo'], ['Lies of P', 'PS'],
        ['Metroid Dread', 'Nintendo'], ['Outer Wilds', 'Xbox'], ['Pentiment', 'Xbox'], ['Persona 5 Royal', 'PS'], ['Pizza Tower', 'GOG'],
        ['Red Dead Redemption 2', 'Steam'], ['Return of the Obra Dinn', 'Steam'], ['Sea of Stars', 'Xbox'], ['Sekiro', 'GOG'],
        ['Slay the Spire', 'Epic'], ['Stardew Valley', 'Nintendo'], ['Tunic', 'Epic'], ['The Witcher 3', 'Steam'], ['Zelda: Tears of the Kingdom', 'Nintendo']];
    const tiles = [['Hollow Knight', 'done'], ['Hades', 'done'], ["Baldur's Gate 3", 'not'], ['Celeste', 'done'], ['Elden Ring', 'not'], ['Stardew Valley', 'none'],
        ['Persona 5 Royal', 'prog'], ['Sekiro', 'not'], ['Outer Wilds', 'done'], ['Disco Elysium', 'none'], ['Tunic', 'not'], ['Balatro', 'done'],
        ['Cyberpunk 2077', 'not'], ['Pentiment', 'none'], ['Pizza Tower', 'done'], ['Animal Well', 'not'], ['Dredge', 'none'], ['Inscryption', 'not'],
        ['Slay the Spire', 'done'], ['Lies of P', 'none'], ['Sea of Stars', 'not'], ['Metroid Dread', 'not'], ['Alan Wake 2', 'done'], ['Control', 'done']];
    const ST = { done: 'Completed', not: 'Will play', none: 'No status', prog: 'In progress' };

    // build the scenes
    const rBox = $('storyReceiptItems');
    const rRows = receipt.map(([n, p, s]) => { const r = el('div', 'sr-item', `<span></span><span>${fmt2(p)}</span><small></small>`); r.children[0].textContent = n; r.children[2].textContent = s; rBox.appendChild(r); return r; });
    const shelfTrack = $('storyShelfTrack');
    const spines = shelf.map(([n, s]) => { const b = el('div', 'story-spine', `<div class="st">${s}</div><div class="tt"></div><div class="dt"></div>`); b.style.background = STORE[s]; b.querySelector('.tt').textContent = n; shelfTrack.appendChild(b); return b; });
    const tileEls = tiles.map(([n, st]) => { const t = el('div', 'story-tile ' + st, `<span></span><small>${ST[st]}</small>`); t.querySelector('span').textContent = n; $('storyTiles').appendChild(t); return t; });
    const deadTiles = tileEls.filter((t, i) => ['not', 'none'].includes(tiles[i][1]));
    const doneTiles = tileEls.filter((t, i) => tiles[i][1] === 'done');

    const hero = $('storyHero');

    // write helpers: touch the DOM only when a value really changes
    const setText = (node, v) => { if (node._t !== v) { node._t = v; node.textContent = v; } };
    const setStyle = (node, prop, v) => { const k = '_s' + prop; if (node[k] !== v) { node[k] = v; node.style[prop] = v; } };
    const setOn = (node, cls, on) => { const k = '_c' + cls; if (node[k] !== on) { node[k] = on; node.classList.toggle(cls, on); } };
    const q = (v, step) => Math.round(v / step) * step;   // fewer distinct values = fewer repaints

    const rTotalEl = $('storyReceiptTotal'), receiptEl = $('storyReceipt'), stepEls = [...$('storySteps').children];
    const pctEl = $('storyPct'), deadEl = $('storyDead');

    // The shelf slides with a native scroll-driven CSS animation where the browser has one
    // (Safari 26+, Chrome 115+): it runs with the scroll itself, no script per frame. The script
    // only tells it how far to slide. Older browsers get the same slide from the script below.
    const cssShelf = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()') && CSS.supports('view-timeline-name: --a'));
    if (cssShelf) root.classList.add('story-css-shelf');
    let shelfMax = 0, rShown = rRows.length;
    function measureShelf(stage) {
        shelfMax = Math.max(0, shelfTrack.scrollWidth - stage.clientWidth);
        shelfTrack.style.setProperty('--shelf-max', shelfMax + 'px');
    }

    const R = {
        receipt(p) {
            // phones leave out the last rows, so the total counts only what is printed
            const n = rShown, printed = clamp(p * 1.15);
            let total = 0;
            rRows.slice(0, n).forEach((r, i) => {
                const o = i === 0 ? 1 : q(clamp(printed * n - i + 0.6), 0.05);
                setStyle(r, 'opacity', String(o));
                setStyle(r, 'transform', o < 1 ? `translateY(${((1 - o) * 6).toFixed(1)}px)` : '');
                total += receipt[i][1] * o;
            });
            setStyle(receiptEl, 'clipPath', `inset(0 0 ${q((1 - ease(printed)) * 58, 1)}% 0)`);
            setText(rTotalEl, fmt2(total));
            const step = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            stepEls.forEach((st, i) => setOn(st, 'on', i === step));
        },
        shelf(p) {
            if (cssShelf) return;
            setStyle(shelfTrack, 'transform', `translate3d(${(-ease(p) * shelfMax).toFixed(1)}px, 0, 0)`);
        },
        backlog(p) {
            const e = ease(clamp(p * 1.1));
            deadTiles.forEach((t, i) => {
                const d = q(clamp((e - i / deadTiles.length * 0.75) / 0.25), 0.05);
                setStyle(t, 'opacity', (1 - d * 0.7).toFixed(2));
                setOn(t, 'dim', d > 0.5);
            });
            setText(pctEl, Math.round(45 * e) + '%');
            setText(deadEl, fmt2(393.16 * e) + ' EUR');
        }
    };
    const scenes = [...root.querySelectorAll('[data-scene]')].map(s => ({ s, stage: s.querySelector('.story-stage'), fn: R[s.dataset.scene], top: 0, run: 1, p: -1 }));

    // the stage sticks right under the top bar (and the phone menu strip, when there is one)
    let topPx = 0, active = false;
    function measure() {
        const bar = document.querySelector('.topbar');
        const strip = document.querySelector('.drawer');
        let top = bar ? bar.getBoundingClientRect().bottom : 0;
        if (strip && getComputedStyle(strip).position === 'fixed' && strip.getBoundingClientRect().top <= top + 1 && strip.getBoundingClientRect().height < 80) top = Math.max(top, strip.getBoundingClientRect().bottom);
        topPx = Math.max(0, Math.round(top));
        root.style.setProperty('--story-top', topPx + 'px');
        active = root.offsetParent !== null;
        if (!active) return;
        rShown = rRows.filter(r => getComputedStyle(r).display !== 'none').length || rRows.length;
        scenes.forEach(sc => {
            const r = sc.s.getBoundingClientRect();
            sc.top = r.top + scrollY;
            sc.run = Math.max(1, r.height - sc.stage.offsetHeight);
            sc.p = -1;
        });
        const shelfScene = scenes.find(sc => sc.s.dataset.scene === 'shelf');
        if (shelfScene) measureShelf(shelfScene.stage);
        // a hero taller than the screen (phones) starts to fade once its end is in view
        heroFrom = hero ? Math.max(0, hero.getBoundingClientRect().bottom + scrollY - innerHeight) : 0;
    }

    let heroFrom = 0;
    function frame() {
        if (!active) return;
        const y = scrollY, vh = innerHeight;
        scenes.forEach(sc => {
            // 0 when the stage first sticks under the top bar, 1 when it is about to scroll away
            const p = q(clamp((y + topPx - sc.top) / sc.run), 0.0005);
            const near = y + vh * 2 > sc.top && y < sc.top + sc.run + vh * 2;
            if (!near || p === sc.p) return;
            sc.p = p;
            sc.fn(p);
        });
        // the hero drifts up and fades as the first scene comes in
        if (hero) {
            const h = q(clamp((y - heroFrom) / (vh * 0.9)), 0.002);
            if (hero._h !== h) {
                hero._h = h;
                hero.style.transform = h ? `translate3d(0, ${(-h * 60).toFixed(1)}px, 0)` : '';
                hero.style.opacity = h ? (1 - h * 0.6).toFixed(3) : '';
            }
        }
    }

    if (reduced) { measure(); scenes.forEach(sc => sc.fn(1)); return; }
    let queued = false;
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); }); } };
    addEventListener('scroll', request, { passive: true });
    let resizeTimer = null;
    addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { measure(); frame(); }, 120); });
    // the landing appears once the login check is done (and fonts change sizes): measure again then
    new MutationObserver(() => { measure(); frame(); }).observe($('homeLanding'), { attributes: true, attributeFilter: ['style'] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); frame(); });
    addEventListener('load', () => { measure(); frame(); });
    measure();
    frame();
})();
