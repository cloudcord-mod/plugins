<div align="center">

<img src="docs/cloudcord-header.svg" width="100%" alt="CloudCord wordmark over a blue sky">

# CloudCord Plugins

**Installable mobile packages, CX files, and add-on source.**

[**Plugin library**](https://getcloudcord.com/plugins) · [**Install CloudCord**](https://getcloudcord.com/download) · [**CX documentation**](https://getcloudcord.com/cx/) · [**Release Hub**](https://github.com/cloudcord-mod/hub)

</div>

<div align="center">

<img src="https://raw.githubusercontent.com/cloudcord-mod/hub/main/assets/readme/mobile/plugins.png" width="48%" alt="CloudCord Mobile plugin browser on Android">
<img src="https://raw.githubusercontent.com/cloudcord-mod/hub/main/assets/readme/mobile/fakefriends-by-id.png" width="48%" alt="FakeFriends settings on Android with the Discord user ID field">

</div>

## Install a CloudCord plugin

1. In **CloudCord Mobile → Plugins**, open **Install CloudCord plugins**.
2. Choose **Install and enable** for the plugin you want.
3. Open the installed card’s **wrench** to configure it. The installed card replaces the built-in shortcut where available.

If your client supports adding custom Bunny repositories, use this repository URL.

```text
https://raw.githubusercontent.com/cloudcord-mod/plugins/main/
```

Update the CloudCord runtime before enabling a plugin that needs newer host APIs, including **FakeFriends 1.1.0**. Use the [website’s platform filters](https://getcloudcord.com/plugins) to find desktop and browser add-ons.

## Installable mobile packages

| Plugin | Category | What it does |
| --- | --- | --- |
| [FakeProfile](builds/cloudcord.fakeprofile/) | Profiles and cosmetics | Edit your profile, preview name styles, and browse archived decorations. |
| [BioStudio](builds/cloudcord.biostudio/) | Profiles and cosmetics | Format a profile bio and check its length before copying. |
| [ProfilePalette](builds/cloudcord.profilepalette/) | Profiles and cosmetics | Preview a two-color profile gradient and copy the hex codes. |
| [FakeNitro](builds/cloudcord.fakenitro/) | Profiles and cosmetics | Configure local Nitro appearance. |
| [FakeOrbs](builds/cloudcord.fakeorbs/) | Profiles and cosmetics | Set a cosmetic Orbs balance on this device. Disable another Orbs preview before enabling it. |
| [FakeGift](builds/cloudcord.fakegift/) | Profiles and cosmetics | Create a device-only gift preview. |
| [FakeFriends](builds/cloudcord.fakefriends/) | Friends, chat, and servers | Add a device-only friend preview by Discord user ID. |
| [FakeFriendRequests](builds/cloudcord.fakefriendrequests/) | Friends, chat, and servers | Manage device-only request previews. |
| [FakeMessages](builds/cloudcord.fakemessages/) | Friends, chat, and servers | Configure local message previews. |
| [FakeConversations](builds/cloudcord.fakeconversations/) | Friends, chat, and servers | Manage local conversation previews. |
| [FakeRoles](builds/cloudcord.fakeroles/) | Friends, chat, and servers | Configure local roles and role appearance. |
| [FakeBoosts](builds/cloudcord.fakeboosts/) | Friends, chat, and servers | Preview server boosts and boost messages. |
| [FakeServer](builds/cloudcord.fakeserver/) | Friends, chat, and servers | Preview server badges, counts, and ownership. |
| [ServerClone](builds/cloudcord.serverclone/) | Friends, chat, and servers | Copy a server you have permission to clone. |
| [CloudSync](builds/cloudcord.cloudsync/) | Sync and bots | Open the sync settings offered by your mobile build. |
| [BotCord](builds/cloudcord.botcord/) | Sync and bots | Use a separate workspace for Discord bots you manage. |

## Browse the source

[Desktop collection](desktop/) · [Mobile collection](mobile/) · [Build packages](builds/) · [Repository manifest](repo.json)

- **Regular** folders contain packages where available and link to client source for built-in tools.
- **CX** folders contain `.cx` plugin source. Check platform requirements before importing a file. [CX documentation](https://getcloudcord.com/cx/)
- Mobile packages use **Bunny spec 3**. CloudCord’s editor packages use the host API and share settings with their built-in tools. FakeOrbs uses a separate wallet preview.

Discord manages official account purchases, friendships, and permissions. Local previews stay on the device. [Feature details](https://getcloudcord.com/features/)

## Credits and license notices

Keep original contributor credits and license notices with the files they apply to. CloudSync includes settings for nexpid’s sync plugin. [Per-plugin credit and licenses](credits/)
