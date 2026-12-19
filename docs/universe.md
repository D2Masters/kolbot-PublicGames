# The D2Masters universe

D2Masters is a Diablo II operation. Bots play the game, a public site shows the games they host, and a shop sells items those bots can drop. The aim is that a person can see a game, buy an item, and meet a bot in a game the buyer creates.

Games are shown on d2masters.com and in the in-game channel named op D2Masters. That channel is inside the game. A buyer creates the drop game. The purchase comment is written in this order: buy / core / id / game / password. A future modified LimeDrop, hosted on the server, drops that one specific item into the buyer's game.

## Missions

**d2masters** is the public website. People come here to see games and the shop.

**d2-instant-shop-sentinel** receives game names and shop images. It is the server-side inbox for what the bots and the shop send in.

**d2-public-games-reader** sends new game names from the bot PC to the server. It carries a game name from the machine that plays to the site.

**kolbot-PublicGames** is the Kolbot script that records public games and joins the in-game channel op D2Masters. It is how a bot takes part in that channel.

**d2-shop-manager** makes shop images and watches d2jsp purchases. It turns a listed item and a purchase into something the rest of the shop can act on.

**MulePool** finds which mule holds an item. It is not the shop dropper. Dropping a sold item is a separate job, planned as the modified LimeDrop above.

**D2Masters-Ops** is the tooling that sets up Kolbot profiles. It also holds the long system docs: how the operation works, and what to build next.

**D2Masters-Ops-wiki** is a published stub of the ops wiki. The live wiki pages live in D2Masters-Ops. This repo is not that live site.

**d2masters-windows-provisioner** installs Diablo II on a Windows bot PC. It prepares the machine the bots play on.

**PC-Remote-Desktop-Installer** puts Tailscale and RustDesk on that PC. It is how someone reaches the bot machine without sitting at it.

**server-config** runs Nginx and the process manager for d2masters.com. It is how the public site stays up on the server.
