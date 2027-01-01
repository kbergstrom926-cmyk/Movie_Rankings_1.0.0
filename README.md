# My Movie Rankings 4.4.1: release guide

No Firebase changes are needed for this version if the 1.6 rules are already published.

## What's new in 4.4.1
- Sign out is now in Settings

## What's new in 4.4.0
- Films you haven't seen: invite friends to a premiere. Films you've ranked: pick them for a friend, and they show up under From your friends
- Monthly cups: a film ranked just before closing the app now counts. The count goes by the day each film was ranked, and January starts from 30 December for everyone
- The level badge is smaller and sits in the card at the top of Me. Tap it to see it big
- The What's new card covers everything since 3.7

## What's new in 4.3.0
- Invite friends to watch any film, from the film itself
- Your level badge is big on the Me page. Drag it to spin it. Your username is on the back. Tap a friend's badge to spin theirs
- Pop-ups wait their turn, so each one plays to the end
- Tickets show as a small +1 in the corner. XP fills a bar along the top. Going up a level gets its own display
- Fairer XP: film 25, season or series 50, daily puzzle 10 each, live win 5, weekly challenge 40. Limits: 10 films and 3 live wins a day. Extra films count the next day
- Everyone's level is worked out again once, from what they've already done

## What's new in 4.2.0

- The level badge no longer uses genres. It has one design that develops with the level: a star that grows, new colours, studs, leaves, wings and a crown.
- XP now follows the time things take, at roughly one a minute: film 100, season or whole series 300, weekly challenge 50, daily puzzle or live win 3. Badges give 100, 250, 600 and 1,500, and games and friends badges a quarter of that.
- Premiere invitations now arrive as a sealed VIP envelope that opens into an invitation card.
- Levels are further apart to match, and everyone's level is worked out again once when they update.

## What's new in 4.1.0

- The level badge is now 3D and made from the genres each person ranks, each with its own share of the face. It adds to itself as the level goes up, and changes completely at levels 5, 10, 15, 20, 30, 40, 50, 75 and 100.
- Every rare emblem someone has earned shows beside their level (up to three in lists, all of them on their profile). They can choose which comes first, or hide them.
- XP can't be farmed. Live wins count 5 times a day, rankings pay for 30 a day with the rest carried over, and removing and re-adding a film pays nothing.

## What's new in 4.0.0

- Levels. Ranking (+5), daily puzzles and live wins (+5), the weekly challenge (+25) and every badge step (bronze 25, silver 75, gold 200, platinum 500) give XP. There is no top level.
- The level sits next to your name, and its badge changes design at levels 5, 10, 15, 20, 30, 40, 50, 75 and 100.
- Rare emblems (gold in a whole section, and so on) are unchanged, and now sit beside the level instead of replacing it.
- XP is worked out from what people have already done, so everyone starts at the level they've earned, and a level never goes down.

## What's new in 3.9.0

- Reminders: 8pm if a daily challenge isn't finished, and 10am on Sunday if fewer than 2 of the weekly actor's films have been watched. Each has its own switch in Settings, and times are each person's own local time.
- They stay hidden until the reminder sender is set up, so this version is safe to upload first.

### Setting up reminders (once)
1. Cloudflare > Workers KV: create one called `reminders`.
2. Workers & Pages > Create application > Hello World. Name it `movie-reminders` and deploy. Then Edit code, delete everything, paste `Reminders code to paste.txt`, deploy.
3. In that Worker, Bindings > Add binding > KV namespace. Variable name `KV`, namespace `reminders`.
4. Settings > Triggers > Cron Triggers: add `0-7,30-37 * * * *`.
5. Open the Worker's link. It shows a tick for each part that works.
6. In GitHub, next to index.html, create `reminders.txt` holding only that link. Uploading new versions won't touch it.

The free plan covers about 64 phones with reminders on. For more, raise the minutes in the cron trigger.

## What's new in 3.8.0

- Rank a series as a whole or season by season. Everyone is asked once after updating, and there is a switch in Settings. Season rankings are kept when you swap.
- The cross on the Friends page only clears the notification. Films a friend picked for you stay on the Games page.
- Searches forgive spelling mistakes, everywhere you can search, including the live games.
- Autocorrect and predictive text are off in the live games and every search box.

## What's new in 3.7.0
- The weekly challenge has a button for every film that actor's been in.
- Coming back to the app within half an hour keeps your place instead of reloading.
- The app opens within a few seconds on a weak signal, using the copy saved on the phone.
- The "Bring the house down" secret can be found again.
- Code for the characters and the picture house has been taken out of the upload, so the file is smaller. What people bought is still saved to their accounts.

## What's new in 3.6.0
- The banner on your list is small again. Each of your top three has a little object from the film on its poster.
- The trophy room is now six monthly cups that you win from your friends.
- The picture house is parked. Everything people bought for it is kept.

## What's new in 3.5.0
- The banner on your list shows a scene from each of your top three films.
- Awards have their own room in the picture house, and winners can be changed.
- The weekly challenge and your four Me stats now sit in the banner.
- Premieres have a live countdown.
- Small i buttons explain how things work.

## What's new in 3.4.0
- The characters have been taken out of the whole app. Photos are used instead.
- Tickets spent on characters are given back automatically.

## What's new in 3.3.0
- Frame by frame is harder. It opens on scenery, then smaller parts, with the lead last.
- Mystery film has new clues for all 402 films, vague at first, with no character names.

## What's new in 3.2.1
- What's new brings you back after each thing you try and ticks it off. It's also in Settings.
- Your year in film is switched off for 2026 and starts in December 2027.

## What's new in 3.2.0
- Guess the score: before a premiere's envelopes are opened, guess what everyone else will give it. Also when you send a friend a pick. Close guesses win tickets.
- Trophy room: a second room in the picture house with twelve trophies, bronze to platinum. Friends can see it, and one trophy can have pride of place. Trophies already earned when you update appear without tickets; new ones pay 2, 3, 5 or 10.
- Guest book: friends who visit can leave a stamp, once a day.
- Box office takings: one to three tickets a day from your picture house, more as you furnish it.
- Characters have more to say, the usher reacts to what's going on, and you can throw popcorn at people in the premiere seats.
- First run: secrets no longer go off while a new person sorts their first films. Shorter, up to date tips. One card at a time on the list page, and a What's new page for people who already use the app.
- Privacy page brought up to date. It no longer has a placeholder email address. If you plan to put the app on Google Play, add a contact address there.

## What's new in 3.1.0
- Your character: a cartoon you, made from skin, hair, eyes, mouth, beard, glasses, hats, clothes and extras. It can be your picture, and it turns up in picture houses, battles, premieres and your year in film. Most parts are free, some cost tickets.
- Premiere night: host a film at a set time for up to seven friends. Everyone seals a score and the envelopes are opened together. Guests don't need to be friends with each other. There's a button to add it to a calendar; the app itself can't send a reminder while it's closed.
- Presents: buy a friend something for their picture house. If they already have it, they get the tickets instead.
- Sounds, off until turned on. Made on the phone, so there are no files to download.
- Fixed a style clash from 3.0.0 that could upset the 2v2 screen and hot takes.

## What's new in 3.0.0
- Your picture house: a foyer to furnish with tickets, with walls, floors, machines, lights and signs (22 pieces to buy). Your cast walks about in it, everything does something when tapped, and friends can visit from your profile.
- New number one: the curtains close on the old one and open on the new.
- Your year in film: a story you can share, open from 20 December to 31 January.
- Bring films from Letterboxd (the zip) or IMDb (the csv) in Settings. It only adds films, and can be undone straight after.
- Casts appear at the end of battles, and in friends' picture houses. Tomatoes for last place. Snow and scarves in December and January, other touches for New Year, Valentine's and Halloween.
- Four more secrets, 70 in all.
- A friend's look is now fetched fresh each time you open their profile.

## What's new in 2.10.2
- Movie Magic is only for people with 20 movie secrets, including anyone who unlocked it earlier. Secrets already found still count.
- Emblems no longer show the date you got them.

## What's new in 2.10.1
- Tap any emblem to see how to get it, the badges you still need and how close you are. Emblems you own say how you got them.
- Movie Magic now takes 20 movie secrets instead of 4.

## What's new in 2.10.0
- Casts: 13 sets of three original characters, one for each type of film. Hire a set in the ticket office for 30 tickets and they sit on your top three, move gently and put on a show after you rank something. Friends see them on your profile.
- Rematch keeps the same ticket stake and turn length, whoever presses it.

## What's new in 2.9.1
- A second golden ticket is announced and sits underneath as a gold card. Its film stays sealed until the one on top is ranked.
- If you've already ranked a pick by the time you reach it, the card says so, and the friend is told your score straight away.

## What's new in 2.9.0
- Play live games for tickets if you want to: 1, 3, 5, 10 or 25 each, in 1 v 1 and 2 v 2. If anyone hasn't got enough, it's just for fun.
- 2 v 2: teammates share their lined-up films. If you run out of time, your teammate's is played for you. If either of you runs out with nothing lined up, the team loses.
- Hot takes show who gave what, have a Back button and a clear way to start one.
- Short guides the first time you open hot takes, 2 v 2 and playing for tickets, and from "How it works" after that.
- Daily game streak bonuses: 3 tickets at 5 days, 5 at 10, 10 at 20, 15 at 30, 25 at 50, 35 at 75, 50 at 100 and every 50 after. Each game has its own streak.
- One golden ticket per friend at a time, oldest on top.
- Film night genres sit on one line. Ticket office and invites are only on Me.

## What's new in 2.8.0
- Hot takes: put the film you and a friend disagree on most to a vote. Friends of both can vote for three days. The winner gets 3 tickets.
- 2 v 2 live games: pick a teammate and two opponents. Teammates can suggest films. Whoever sends the challenge has to be friends with the other three.
- Watched with: tag friends after ranking and they're asked to rank it too, with a "That wasn't me" option.
- Reviews: optional, up to 400 characters, shown with your score to friends.
- Film night has genres.
- Golden tickets sit on top of the pile and lock the rest until ranked.
- Six new still frames replace the old ones. Frames already bought carry over by price.
- Secrets give 1 ticket each, including ones already found, and 100 for the full set.
- New notices with a button to see what a friend sent. Smoother changes between popups.

## What's new in 2.7.0
- Tickets: earned by ranking (3 a day), daily games (1 each), live wins (5 a day), picks a friend scores 70 or more (3) and the weekly challenge (5, 5 more for the star, 5 for finishing first). Everyone starts with 10.
- Ticket office under Me and Games: six frames for the top three, golden tickets and one more guess in a daily game.
- Golden tickets pin a pick to the top of a friend's Games page until it's ranked, for up to 30 days.
- New accounts on a phone are shown how to add the app to the home screen, with steps for their browser. Browsers inside other apps ask them to open Safari or Chrome.
- Nothing can be pressed while a secret plays. The pile of friends' picks moves smoothly.

## What's new in 2.6.0
- 42 more film secrets, 66 in total. No hints, and no Secrets button on Me: the collection is hidden in the app.
- Finding a secret rolls a golden egg across the top with how many are left. Finding all of them unlocks the Developer emblem and name colour.
- Games page: today's games are at the top and move to the bottom once they're finished.
- Picks from friends stack in one swipeable pile.
- New live challenge popup with a countdown.
- Slower, smoother page and slider changes.

## What's new in 2.5.0
- This or that: rank by choosing between two films. New accounts start with it. Existing accounts are offered it once and can switch in Settings.
- Every ranking ends with a ticket showing the score, place, date and how friends rated it. Tickets are kept under Me > Ticket stubs, take a memory, and can be shared as a picture.
- Friend's pick: choose one film for a friend. They only see your score after they rank it, and you hear what they gave it. New Matchmaker badge.
- Film night: "What shall we watch?" on the Watchlist finds something nobody in the room has ranked, or an old favourite you share.
- Invite links under Me and Friends. The simple version has bigger text and leaves out games and badges. It can be switched on or off in Settings.
- New accounts start by tapping posters of films they've seen, then get a top five countdown.
- Six new secrets. Badge popups wait until you've finished ranking.

## What's new in 2.4.0
- Weekly challenge: a different actor every Monday. Rank two of their films that aren't on your list yet, or three for the star. One film a day counts.
- After ranking a film, see how your friends rated it. It also shows whenever you open that film from your list.
- Secrets are split into app secrets and movie secrets, each with an emblem. Opening an already ranked film sets its secret off.
- Marathon and Need for speed badges replaced by The regular and Open mind.

## What's new in 2.3.3
- Forgot your password? on the log in screen emails a reset link, by email or username. The email comes from Firebase and its wording can be changed under Authentication > Templates.

## What's new in 2.3.2
- Frame by frame stills are clear from the first one again, with no blur.
- New icons for Name their films and the Omnivore badge.
- The film for 27 December changed again, with a fresh go for everyone.

## What's new in 2.3.1
- Frame by frame picks six scenes that look different from each other, and the first three start out of focus.
- Whoever opens it first settles the scenes, so friends all get the same ones.
- The film for 27 December changed, and anyone who had played it gets a fresh go.

## What's new in 2.3.0
- Frame by frame shows the whole still, spots poster artwork and keeps it out of the early rounds.
- Suggestions always fit above the keyboard in the daily games.
- Streaks are safe when you haven't ranked the film. Streak savers are earned by winning three live games.
- Awards Night is full screen with fixed nominees, chosen using themes, budget and public votes.
- Casting Call is full screen with a budget, settings, box office results and an illustrated poster.
- Swipe across the sliders, a new opening animation, sharper top three posters and steadier redraws.
- Popups no longer freeze the page by moving it, which caused the bar at the bottom on iPhone.
- Live games take turns over who starts.

## What's new in 2.2.0
- An event every 50 films: Awards Night at 50, 150, 250 and so on, Casting Call at 100, 200, 300 and so on.
- Casting Call: pick a director, lead, co-star and villain from your own films, choose a style and title, and get a poster to save, share or send to a friend.
- Your latest dream film shows on your page for friends who can see your lists.

## What's new in 2.1.0
- Filters and sorting slide out from one button on List and Watchlist. Speed runs moved to the + button.
- Scores stay out of 100, with one decimal place when needed, until 1,000 titles are ranked.
- Live games: line up your next film while you wait and it plays itself. If it was just guessed, no time is lost.
- Games record against each friend, emblems on the leaderboard, and no more fun facts.
- 18 secrets, each with its own animation.
- Full tour for new accounts, short tour for people who already use the app.

## What's new in 2.0.0
- Live games keep the timer on screen when the keyboard is open, and the page behind a popup no longer moves.
- New menu: List, Watchlist (with For you), a + button, Games (with Friends) and Me.
- Frame by frame: a second daily game using stills from a film, with its own streak and leaderboard.
- Drawn badges with a platinum level, ranks, section emblems and name colours.
- New look, a top 3 podium and some hidden extras.
- Awards Night is in the code but switched off (`const AWARDS=false`).

## What's new in 1.6.0
- Games page inside Friends: a daily mystery film with a leaderboard, streaks and totals, plus two live games (Name their films, Film chain battle).
- Live games show posters and actor photos, and a wrong answer costs 3 seconds.
- Green and grey online dots, with a switch in Settings to hide yours.
- Profile pictures (tap your picture in Me). Stored as a small image in your Firestore profile, so no paid Firebase plan is needed.
- Three game badges.

## What's new in 1.5.0
- 30 badges in Me, most with bronze, silver and gold levels. Earned badges are kept. Friends can see each other's.
- Films and Series are now one List tab with a slider to switch.
- The ranking popup never changes size. Long titles stay on one line and scroll across.
- Percentages use the right colours when your scale is above 100.

## What's new in 1.4.0
- Ranking: tap where a title belongs in your list instead of typing a score. Scores come from the order, are spread evenly, and are never repeated.
- The scale is out of 100 up to 100 titles, 1,000 up to 1,000 titles, then 10,000.
- Speed run: swipe through popular films or series and mark them watched, not seen, or watchlist. "Rank them one after another" then places the films.
- For you: better picks based on your favourites and least favourites, a Refresh that changes every pick, and boxes that always refill.
- Search actors and directors, with a bio and everything they have been in. Cast photos in film info are tappable.
- Smoother switching between titles in the ranking popup.
- Old scores are kept in each title's data (field "o") from the first launch of this version.

## What's new in 1.3.0
- Smoother popups: they glide in, and switching from one popup to another swaps the card without the background flashing.
- The close and share buttons stay at the top of long popups while you scroll.
- The highlight in the menu bar slides between tabs. Tapping the tab you're on scrolls back to the top, and each tab remembers where you were scrolled.
- Posters fade in as they load. Notifications slide in, and only one shows at a time.
- Rows and buttons respond when pressed, double-tap zoom on buttons is off, and theme changes fade.
- Settings shows the right version number.

## What's new in 1.2.0
- Friends' lists: + button adds to your watchlist without closing the list; tapping a title lets you rank it, then takes you back.
- Ranking popup: tap the film above or below to adjust that one.
- Buttons grey out when a title is already in Watched, rank later.
- Spread scores gives every title its own score, splitting ties in ranking order, and clears the suggestion afterwards.
- Series posters fall back to the show poster if a season poster fails, and missing posters are fetched again.
- The app icon is built into the page, so the loading screen never shows a broken image.

## What's new in 1.1.0
- Film and series posters in the popups you open from search and the watchlist.
- Scores between two neighbours use whole numbers first, then halves, then quarters, then single decimals.
- For you shows each pick in one genre only (its main genre). Series get proper TV genres.
- "View my list" while scoring has a floating "Close and rank" button and marks where your film would land. Your typed score is kept.
- Extra iPhone icon files so the home-screen icon shows on every iPhone.
- Shared films show the sender's score and rank.
- Only one title can hold the top score. A new one pushes the old one to second.
- "Hide documentaries, specials and shorts" checkbox. Numbers stay in order with no gaps.
- "Spread scores" button with a before and after preview and Undo, plus a gentle suggestion when scores bunch up.
- First-time tips on every page, with Skip and Next. Settings has "Show the tips again".

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The app itself, with your TMDB key and Firebase details already filled in |
| `privacy.html` | Privacy policy and account deletion page (needed for the Play Store) |
| `manifest.webmanifest` | Lets phones install it as an app with its name and icon |
| `sw.js` | Makes it open fast and show a friendly screen when offline |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `apple-touch-icon-precomposed.png`, `apple-touch-icon-152.png`, `apple-touch-icon-167.png` | App icons (the extra apple ones make the icon show on older iPhones) |
| `_headers` | Tells Netlify how to serve the files |
| `firestore.rules` | Security rules to paste into Firebase |

## 1. Before you upload: two quick edits
1. In `privacy.html`, replace both `YOUR-EMAIL@example.com` with a real email address people can contact you on.
2. Firebase console > **Firestore Database** > **Rules**: delete what's there, paste everything from `firestore.rules`, click **Publish**. (This version adds one line so "Delete my account" can free up your username.)

## 2. Upload to your site
Your site now needs **all** the files, not just `index.html`.
1. Open your GitHub repository and click **Add file > Upload files**.
2. Drag in every file from this folder, including `_headers` (on a Mac, press Cmd+Shift+. in Finder if you can't see it). Replace the old `index.html` when asked.
3. Click **Commit changes**. Netlify publishes the update in about a minute.

## 3. Reinstall on your phone
- **iPhone:** delete the old home-screen icon, open your site in **Safari**, tap Share > **Add to Home Screen**. You'll now get the crown icon and the name "Rankings".
- **Android:** open your site in **Chrome**, tap the menu > **Install app** (or Add to Home screen).

Your account and rankings are stored in Firebase, so nothing is lost when you reinstall.

## Releasing future updates
1. Upload the new `index.html` to GitHub as above.
2. In `sw.js`, change `mr-1.6.1` to the next number (for example `mr-1.6.2`) and upload that too. This makes phones pick up the new version straight away.

---

## Publishing on the Google Play Store

The app is a web app, so it goes on Google Play wrapped in a "Trusted Web Activity": an Android app that opens your site full screen with no browser bar. Your site stays the single version, so updates you upload to GitHub reach Play Store users too, without resubmitting.

### Costs and timeline
- **$25 one-off** Google Play developer registration, plus ID verification.
- New personal developer accounts (created after 13 November 2023) must run a **closed test with at least 12 testers, opted in continuously for 14 days**, before applying for production. Plan on roughly **3 weeks** from first upload to public launch.
- Internal testing and open testing **don't count** toward the 14 days; it has to be the closed testing track.
- Don't pay for testers: that breaks Play policy. Friends and family with Android phones work fine.

### Step by step
1. **Create the developer account** at play.google.com/console (choose Personal, pay $25, verify your identity).
2. **Package the app:** go to **pwabuilder.com**, enter your site's address, then choose **Package for stores > Android**. Set the package ID (for example `com.yourname.movierankings`), app name "My Movie Rankings", and keep signing on "New". Download the zip. **Keep the signing key file and its passwords somewhere safe**: you need them for every future update.
3. **Prove you own the site:** the zip contains `assetlinks.json`. Create a folder called `.well-known` in your GitHub repo and upload it there, so it's live at `https://your-site/.well-known/assetlinks.json`. Without this, the app shows a browser address bar.
4. **Create the app in Play Console** and fill in **App content**:
   - Privacy policy: `https://your-site/privacy.html`
   - Data safety: you collect email address, user IDs (username) and app activity (rankings and lists); data is encrypted in transit; users can request deletion. Account deletion URL: `https://your-site/privacy.html#delete-account`
   - Content rating questionnaire (Entertainment; no violence or user chat beyond usernames)
   - Target audience: 13+
   - Ads: none
5. **Store listing:** short description, full description, the 512px icon (`icon-512.png`), a 1024×500 feature graphic, and at least 2 phone screenshots (screenshots of the app on your phone work well).
6. **Closed test:** upload the `.aab` file from PWABuilder to **Testing > Closed testing**, add your 12+ testers' Google emails, and send them the opt-in link. Keep them opted in for 14 days.
7. **Apply for production** from the Dashboard once the 14 days are up, answering Google's questions about the test. After approval, roll out to production. Review usually takes a few days.

### Things to know
- **TMDB:** its free API is for non-commercial use. Keep the app free with no ads, and keep the TMDB credit line. If you ever want to charge or show ads, you'll need TMDB's commercial terms first.
- **Apple App Store:** much harder for a web app. It needs a Mac, a $99/year developer account and a native wrapper, and Apple often rejects apps that are mainly a website. The Add to Home Screen version works well on iPhone in the meantime.

### Before publishing: profile pictures
Profile pictures are content made by users, so Google Play expects a way to report and block people. The app doesn't have that yet; add it before you submit. Also declare photos (optional profile picture) in the Data safety form.

## Privacy notes
- Friends can only see your lists if you're friends AND "Friends can see my lists" is on in Settings.
- Logging in with a username works by looking up the email stored for it, so someone who knows an exact username could find the email behind it.
- The Firebase web details in `index.html` are meant to be public; the rules are what protect people's data.

## Credits
This product uses the TMDB API but is not endorsed or certified by TMDB. Streaming data by JustWatch.
