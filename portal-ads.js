// Ad hook for web game portals. The game calls these; by default they do nothing and no ads are shown.
// At submission, wire ONE portal's SDK in here (load its <script> first in index.html if it needs one):
//   loaded()         the game finished loading (menu on screen)          CrazyGames: SDK.game.loadingStop()
//   gameplayStart()  a match starts / gameplayStop() it ends or pauses   CrazyGames: SDK.game.gameplayStart() / gameplayStop()
//   midgame()        between matches (Play again / Menu). Return a Promise that resolves when the ad is over.
//                    CrazyGames: SDK.ad.requestAd('midgame', { adFinished, adError })   GameDistribution: gdsdk.showAd()
//   rewarded()       the player chose "watch an ad" for a reward. Resolve true only if the ad was watched to the end.
//                    CrazyGames: SDK.ad.requestAd('rewarded', ...)        GameDistribution: gdsdk.showAd('rewarded')
// The game mutes itself during midgame() and rewarded(). If rewarded is missing, the game never offers ad rewards.
window.GullyAds = {};
