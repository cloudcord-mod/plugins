<img src="docs/cloudcord-header.svg" width="100%" alt="CloudCord">

# CloudCord Plugins

In CloudCord Mobile, open **Plugins → Install CloudCord plugins**. Choose **Install and enable**, then use the wrench to configure the plugin. The installed card takes the place of its built-in shortcut.

The [packages](builds/) use Bunny spec 3. The 15 editor packages need the CloudCord Mobile plugin API from hub 9b2df5395 or newer. They share settings with the client. CloudSync provides settings for nexpid’s sync plugin. FakeOrbs is a separate wallet plugin.

Repository URL

```text
https://raw.githubusercontent.com/cloudcord-mod/plugins/main/
```

## FakeOrbs

Set a local Orbs balance for the signed-in account. It changes the compatible wallet display on this device. It does not grant currency or make purchases. Turn off any built-in Orbs preview before enabling this plugin.

Open Plugins, add the repository URL where custom repositories are supported, install FakeOrbs, and open its wrench menu to set the preview balance.
 
## Browse plugins

[Desktop](desktop/) · [Mobile](mobile/) · [Credits and licenses](credits/)

Choose a category, then an author and format. [FakeProfile and other mobile profile tools](mobile/larp/cloudcord/regular/) are grouped under Larp.

- **CX** folders contain the actual source files for the CloudCord CX loader. Some desktop plugins require Linux.
- **Regular** folders link to local packages where available and client source elsewhere. Built-in tools need the host app. Only standalone builds in the repository manifest can be installed through the repository URL.

Credits follow the original source and port notices. Unknown indicates missing author metadata.
